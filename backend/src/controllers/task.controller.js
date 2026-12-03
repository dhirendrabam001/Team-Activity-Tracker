
const mongoose = require("mongoose");
const Task = require("../models/task.model");
const Project = require("../models/project.model");
const { User } = require("../models/user.model");
const recordActivity = require("../utils/activity");

const statusLabels = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

// Create a task inside a project
const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      status,
      priority,
      dueDate,
      projectId,
      assigneeId,
    } = req.body;

    if (!title || typeof title !== "string" || title.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Task title must be at least 2 characters",
      });
    }

    if (!projectId || !mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({
        success: false,
        message: "A valid project ID is required",
      });
    }

    // Only the project owner can create tasks in that project.
    const project = await Project.findOne({
      _id: projectId,
      owner: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    // Check optional status value.
    if (
      status &&
      !["TODO", "IN_PROGRESS", "DONE"].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid task status",
      });
    }

    // Check optional priority value.
    if (
      priority &&
      !["LOW", "MEDIUM", "HIGH"].includes(priority)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid task priority",
      });
    }

    // Check the optional assignee.
    let assignee = null;

    if (assigneeId) {
      if (!mongoose.Types.ObjectId.isValid(assigneeId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid assignee ID",
        });
      }

      assignee = await User.findById(assigneeId);

      if (!assignee) {
        return res.status(404).json({
          success: false,
          message: "Assignee not found",
        });
      }
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      status,
      priority,
      dueDate,
      project: project._id,
      assignee: assignee ? assignee._id : null,
    });

    const createdTask = await Task.findById(task._id)
      .populate("project", "name")
      .populate("assignee", "name email");

    await recordActivity({
      actor: req.user._id,
      type: "CREATED",
      action: "created task",
      target: createdTask.title,
      projectName: project.name,
      projectId: project._id,
      entityType: "TASK",
      entityId: createdTask._id,
    });

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: createdTask,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create task",
      error: error.message,
    });
  }
};

// Get tasks with pagination, filters and search
const getTasks = async (req, res) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(
      Math.max(Number(req.query.limit) || 10, 1),
      100
    );

    const skip = (page - 1) * limit;

    const { status, priority, search, projectId } = req.query;

    // Start with tasks in projects owned by the logged-in user
    const projects = await Project.find({
      owner: req.user._id,
    }).select("_id");

    const projectIds = projects.map((project) => project._id);

    const filter = {
      project: { $in: projectIds },
    };

    if (projectId) {
      if (!mongoose.Types.ObjectId.isValid(projectId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid project ID",
        });
      }

      filter.project = {
        $in: projectIds.filter(
          (id) => id.toString() === projectId
        ),
      };
    }

    if (status) {
      if (!["TODO", "IN_PROGRESS", "DONE"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid task status",
        });
      }

      filter.status = status;
    }

    if (priority) {
      if (!["LOW", "MEDIUM", "HIGH"].includes(priority)) {
        return res.status(400).json({
          success: false,
          message: "Invalid task priority",
        });
      }

      filter.priority = priority;
    }

    if (search && search.trim()) {
      filter.title = {
        $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i",
      };
    }

    const [tasks, totalTasks] = await Promise.all([
      Task.find(filter)
        .populate("project", "name")
        .populate("assignee", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Task.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      message: "Tasks retrieved successfully",
      data: tasks,
      pagination: {
        currentPage: page,
        limit,
        totalTasks,
        totalPages: Math.ceil(totalTasks / limit),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve tasks",
      error: error.message,
    });
  }
};

// Get one task
const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    const task = await Task.findById(id)
      .populate("project", "name owner")
      .populate("assignee", "name email");

    if (!task || task.project.owner.toString() !== req.user._id.toString()) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve task",
      error: error.message,
    });
  }
};

// Update task details or status
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "status",
      "priority",
      "dueDate",
      "assigneeId",
    ];

    const updateData = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        const databaseField =
          field === "assigneeId" ? "assignee" : field;

        updateData[databaseField] = req.body[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update",
      });
    }

    if (
      updateData.title !== undefined &&
      (typeof updateData.title !== "string" ||
        updateData.title.trim().length < 2)
    ) {
      return res.status(400).json({
        success: false,
        message: "Task title must be at least 2 characters",
      });
    }

    if (
      updateData.status &&
      !["TODO", "IN_PROGRESS", "DONE"].includes(updateData.status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid task status",
      });
    }

    if (
      updateData.priority &&
      !["LOW", "MEDIUM", "HIGH"].includes(updateData.priority)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid task priority",
      });
    }

    if (updateData.title !== undefined) {
      updateData.title = updateData.title.trim();
    }

    if (updateData.assignee !== undefined && updateData.assignee !== null) {
      if (!mongoose.Types.ObjectId.isValid(updateData.assignee)) {
        return res.status(400).json({
          success: false,
          message: "Invalid assignee ID",
        });
      }

      const userExists = await User.exists({
        _id: updateData.assignee,
      });

      if (!userExists) {
        return res.status(404).json({
          success: false,
          message: "Assignee not found",
        });
      }
    }

    const task = await Task.findById(id).populate("project", "owner name");

    if (!task || task.project.owner.toString() !== req.user._id.toString()) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    )
      .populate("project", "name")
      .populate("assignee", "name email");

    const statusChanged = task.status !== updatedTask.status;
    const changedFields = [];

    if (task.title !== updatedTask.title) changedFields.push("title");
    if (task.description !== updatedTask.description) {
      changedFields.push("description");
    }
    if (task.priority !== updatedTask.priority) changedFields.push("priority");
    if (
      String(task.assignee || "") !==
      String(updatedTask.assignee?._id || "")
    ) {
      changedFields.push("assignee");
    }
    if (
      String(task.dueDate || "") !==
      String(updatedTask.dueDate || "")
    ) {
      changedFields.push("due date");
    }

    await recordActivity({
      actor: req.user._id,
      type: statusChanged
        ? updatedTask.status === "DONE"
          ? "DONE"
          : "STATUS"
        : "UPDATED",
      action: statusChanged
        ? updatedTask.status === "DONE"
          ? "completed task"
          : `moved task to ${statusLabels[updatedTask.status]}`
        : "updated task",
      target: updatedTask.title,
      projectName: updatedTask.project?.name || task.project.name,
      projectId: updatedTask.project?._id || task.project._id,
      entityType: "TASK",
      entityId: updatedTask._id,
      details: statusChanged
        ? `Status changed from ${statusLabels[task.status]} to ${statusLabels[updatedTask.status]}.`
        : `Changed ${changedFields.join(", ") || "task details"}.`,
    });

    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: updatedTask,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update task",
      error: error.message,
    });
  }
};

// Delete task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    const task = await Task.findById(id).populate("project", "owner name");

    if (!task || task.project.owner.toString() !== req.user._id.toString()) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await Task.findByIdAndDelete(id);

    await recordActivity({
      actor: req.user._id,
      type: "DELETED",
      action: "deleted task",
      target: task.title,
      projectName: task.project.name,
      projectId: task.project._id,
      entityType: "TASK",
      entityId: task._id,
    });

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete task",
      error: error.message,
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
