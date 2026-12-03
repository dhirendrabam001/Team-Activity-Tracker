import { useState } from "react";
import { useDispatch } from "react-redux";
import { ClipboardCheck, X } from "lucide-react";
import axios from "axios";

import { TASK_API_END_POINT } from "@/apis/apis";
import { showPromise } from "@/utils/toast";
import { addTask, updateTask } from "@/redux/taskSlice";

import "./CreateProjectForm.css";
import "./CreateTaskForm.css";

const formatDateForInput = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime())
    ? ""
    : parsedDate.toISOString().slice(0, 10);
};

const CreateTaskForm = ({
  projects = [],
  currentUser,
  task = null,
  onClose,
}) => {
  const dispatch = useDispatch();
  const isEditing = Boolean(task);
  const currentUserId = currentUser?._id || currentUser?.id;
  const taskAssigneeId =
    task?.assignee?._id || task?.assignee?.id || task?.assignee || "";
  const assigneeOptions = [];

  if (currentUserId) {
    assigneeOptions.push({
      id: currentUserId,
      name: currentUser.name || "Me",
    });
  }

  if (taskAssigneeId && taskAssigneeId !== currentUserId) {
    assigneeOptions.push({
      id: taskAssigneeId,
      name: task?.assignee?.name || "Current assignee",
    });
  }

  const [input, setInput] = useState({
    title: task?.title || "",
    description: task?.description || "",
    status: task?.status || "TODO",
    priority: task?.priority || "MEDIUM",
    dueDate: formatDateForInput(task?.dueDate),
    projectId: task?.project?._id || task?.project?.id || "",
    assigneeId: taskAssigneeId,
  });
  const [loading, setLoading] = useState(false);

  const changeHandler = (event) => {
    setInput({
      ...input,
      [event.target.name]: event.target.value,
    });
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);

    const taskData = {
      title: input.title.trim(),
      description: input.description.trim(),
      status: input.status,
      priority: input.priority,
      dueDate: input.dueDate || null,
      assigneeId: input.assigneeId || null,
    };

    try {
      const request = isEditing
        ? axios.patch(`${TASK_API_END_POINT}/${task._id}`, taskData, {
            withCredentials: true,
          })
        : axios.post(
            TASK_API_END_POINT,
            { ...taskData, projectId: input.projectId },
            { withCredentials: true },
          );

      const response = await showPromise(request, {
        pending: isEditing ? "Saving task changes..." : "Creating task...",
        success: isEditing
          ? "Task updated successfully!"
          : "Task created successfully!",
        error: isEditing ? "Failed to update task" : "Failed to create task",
      });

      if (response?.data?.success) {
        dispatch(
          isEditing
            ? updateTask(response.data.data)
            : addTask(response.data.data),
        );
        onClose();
      }
    } catch (error) {
      console.error("Failed to save task:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className="cp-backdrop"
        onClick={loading ? undefined : onClose}
        aria-label="Close task form"
      />

      <div
        className="cp-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
      >
        <div className="cp-card ctf-card">
          <div className="cp-header">
            <div className="d-flex align-items-center gap-3">
              <div className="cp-icon" aria-hidden="true">
                <ClipboardCheck size={20} />
              </div>
              <div>
                <h2 className="m-0" id="task-form-title">
                  {isEditing ? "Edit Task" : "New Task"}
                </h2>
                <p className="m-0">
                  {isEditing
                    ? "Update the task details."
                    : "Add the details and assign the work."}
                </p>
              </div>
            </div>

            <button
              type="button"
              className="cp-close"
              onClick={onClose}
              disabled={loading}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={submitHandler}>
            <div className="cp-body ctf-body">
              <div className="row g-3">
                <div className="col-12">
                  <label className="cp-label" htmlFor="task-title">
                    Task title <span>*</span>
                  </label>
                  <input
                    autoFocus
                    id="task-title"
                    name="title"
                    type="text"
                    className="form-control cp-input"
                    placeholder="e.g. Review the project brief"
                    value={input.title}
                    onChange={changeHandler}
                    minLength={2}
                    maxLength={150}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="col-12">
                  <label className="cp-label" htmlFor="task-description">
                    Description <small>(optional)</small>
                  </label>
                  <textarea
                    id="task-description"
                    name="description"
                    className="form-control cp-input ctf-description"
                    rows={3}
                    maxLength={2000}
                    placeholder="Add context or details for the assignee..."
                    value={input.description}
                    onChange={changeHandler}
                    disabled={loading}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="cp-label" htmlFor="task-status">
                    Status
                  </label>
                  <select
                    id="task-status"
                    name="status"
                    className="form-select cp-input ctf-select"
                    value={input.status}
                    onChange={changeHandler}
                    disabled={loading}
                  >
                    <option value="TODO">To do</option>
                    <option value="IN_PROGRESS">In progress</option>
                    <option value="DONE">Done</option>
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label className="cp-label" htmlFor="task-priority">
                    Priority
                  </label>
                  <select
                    id="task-priority"
                    name="priority"
                    className="form-select cp-input ctf-select"
                    value={input.priority}
                    onChange={changeHandler}
                    disabled={loading}
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label className="cp-label" htmlFor="task-due-date">
                    Due date <small>(optional)</small>
                  </label>
                  <input
                    id="task-due-date"
                    name="dueDate"
                    type="date"
                    className="form-control cp-input"
                    value={input.dueDate}
                    onChange={changeHandler}
                    disabled={loading}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  {isEditing ? (
                    <>
                      <span className="cp-label">Project</span>
                      <p className="ctf-project-readonly">
                        {task.project?.name || "Project"}
                      </p>
                    </>
                  ) : (
                    <>
                      <label className="cp-label" htmlFor="task-project">
                        Project <span>*</span>
                      </label>
                      <select
                        id="task-project"
                        name="projectId"
                        className="form-select cp-input ctf-select"
                        value={input.projectId}
                        onChange={changeHandler}
                        required
                        disabled={loading || projects.length === 0}
                      >
                        <option value="" disabled>
                          {projects.length === 0
                            ? "Create a project first"
                            : "Choose a project"}
                        </option>
                        {projects.map((project) => (
                          <option key={project._id} value={project._id}>
                            {project.name}
                          </option>
                        ))}
                      </select>
                    </>
                  )}
                </div>

                <div className="col-12">
                  <label className="cp-label" htmlFor="task-assignee">
                    Assignee <small>(optional)</small>
                  </label>
                  <select
                    id="task-assignee"
                    name="assigneeId"
                    className="form-select cp-input ctf-select"
                    value={input.assigneeId}
                    onChange={changeHandler}
                    disabled={loading}
                  >
                    <option value="">Unassigned</option>
                    {assigneeOptions.map((assignee) => (
                      <option key={assignee.id} value={assignee.id}>
                        {assignee.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="cp-footer">
              <button
                type="button"
                className="cp-btn-cancel"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button type="submit" className="cp-btn-submit" disabled={loading}>
                {loading
                  ? isEditing
                    ? "Saving..."
                    : "Creating..."
                  : isEditing
                    ? "Save Changes"
                    : "Create Task"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateTaskForm;
