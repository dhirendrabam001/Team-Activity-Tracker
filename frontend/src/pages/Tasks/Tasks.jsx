import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Calendar, Pencil, Plus, Search, Trash2 } from "lucide-react";
import axios from "axios";

import { TASK_API_END_POINT } from "@/apis/apis";
import { removeTask } from "@/redux/taskSlice";
import { showPromise } from "@/utils/toast";
import useGetAllProjects from "@/hooks/useGetAllProjects";
import useGetAllTasks from "@/hooks/useGetAllTasks";
import CreateTaskForm from "../../ui/CreateTaskForm";
import "./Tasks.css";

const formatDueDate = (dueDate) => {
  if (!dueDate) return "No due date";

  const parsedDate = new Date(dueDate);
  return Number.isNaN(parsedDate.getTime())
    ? "No due date"
    : parsedDate.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
};

const Tasks = () => {
  const dispatch = useDispatch();
  const tasksLoading = useGetAllTasks();
  const projectsLoading = useGetAllProjects();
  const tasks = useSelector((store) => store.tasks.tasks);
  const projects = useSelector((store) => store.projects.projects);
  const currentUser = useSelector((store) => store.auth.user);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [priority, setPriority] = useState("ALL");
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [deletingTaskId, setDeletingTaskId] = useState(null);
  const searchTerm = search.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    const projectName = task.project?.name || "";
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm) ||
      projectName.toLowerCase().includes(searchTerm) ||
      (task.description || "").toLowerCase().includes(searchTerm);
    const matchesStatus = status === "ALL" || task.status === status;
    const matchesPriority = priority === "ALL" || task.priority === priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusClass = (value) => {
    if (value === "IN_PROGRESS") return "is-active";
    if (value === "DONE") return "is-done";
    return "is-todo";
  };

  const getStatusLabel = (value) => {
    if (value === "IN_PROGRESS") return "In Progress";
    if (value === "DONE") return "Done";
    return "To Do";
  };

  const getPriorityClass = (value) => {
    if (value === "HIGH") return "is-high";
    if (value === "MEDIUM") return "is-med";
    return "is-low";
  };

  const closeTaskForm = () => {
    setShowTaskForm(false);
    setTaskToEdit(null);
  };

  const handleDeleteTask = async (task) => {
    const confirmed = window.confirm(
      `Delete "${task.title}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    setDeletingTaskId(task._id);

    try {
      const response = await showPromise(
        axios.delete(`${TASK_API_END_POINT}/${task._id}`, {
          withCredentials: true,
        }),
        {
          pending: "Deleting task...",
          success: "Task deleted successfully!",
          error: "Failed to delete task",
        },
      );

      if (response?.data?.success) {
        dispatch(removeTask(task._id));
      }
    } catch (error) {
      console.error("Failed to delete task:", error);
    } finally {
      setDeletingTaskId(null);
    }
  };

  return (
    <section className="tasks-page">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h2 className="m-0">Tasks</h2>
          <p className="mt-1">Track task status, priority, and due dates.</p>
        </div>

        <button
          type="button"
          className="tasks-btn-primary"
          onClick={() => {
            setTaskToEdit(null);
            setShowTaskForm(true);
          }}
          disabled={projectsLoading || projects.length === 0}
          title={
            projects.length === 0
              ? "Create a project before adding a task"
              : "Create a new task"
          }
        >
          <Plus size={16} />
          <span>New Task</span>
        </button>
      </div>

      {!projectsLoading && projects.length === 0 && (
        <p className="tasks-empty tasks-project-prompt">
          Create a project before adding tasks.{" "}
          <Link to="/projects">Go to Projects</Link>
        </p>
      )}

      <div className="row g-2 mb-4">
        <div className="col-12 col-md-6 col-lg-5">
          <div className="tasks-search-wrap">
            <Search size={16} className="tasks-search-icon" />
            <input
              type="search"
              className="form-control tasks-input"
              placeholder="Search tasks or projects..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search tasks or projects"
            />
          </div>
        </div>

        <div className="col-6 col-md-3 col-lg-2">
          <select
            className="form-select tasks-select"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label="Filter by status"
          >
            <option value="ALL">All Status</option>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>
        </div>

        <div className="col-6 col-md-3 col-lg-2">
          <select
            className="form-select tasks-select"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            aria-label="Filter by priority"
          >
            <option value="ALL">All Priority</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
      </div>

      {tasksLoading ? (
        <p className="tasks-empty" role="status">
          Loading tasks...
        </p>
      ) : filteredTasks.length === 0 ? (
        <p className="tasks-empty">
          {searchTerm || status !== "ALL" || priority !== "ALL"
            ? "No tasks match the selected search and filters."
            : "No tasks yet. Create a task to get started."}
        </p>
      ) : (
        <div className="row g-3">
          {filteredTasks.map((task) => (
            <div key={task._id} className="col-12">
              <article className="tasks-row">
                <div className="row g-3 align-items-center">
                  <div className="col-12 col-lg-4">
                    <h3 className="m-0 tasks-title">{task.title}</h3>
                    <span className="tasks-project">
                      {task.project?.name || "Project unavailable"}
                      {" · "}
                      {task.assignee?.name || "Unassigned"}
                    </span>
                    {task.description && (
                      <p className="tasks-description">{task.description}</p>
                    )}
                  </div>

                  <div className="col-6 col-sm-4 col-lg-2">
                    <span
                      className={`tasks-badge ${getStatusClass(task.status)}`}
                    >
                      {getStatusLabel(task.status)}
                    </span>
                  </div>

                  <div className="col-6 col-sm-4 col-lg-2">
                    <span
                      className={`tasks-prio ${getPriorityClass(task.priority)}`}
                    >
                      {task.priority}
                    </span>
                  </div>

                  <div className="col-6 col-sm-4 col-lg-2">
                    <span className="tasks-due">
                      <Calendar size={14} aria-hidden="true" />
                      <span>{formatDueDate(task.dueDate)}</span>
                    </span>
                  </div>

                  <div className="col-6 col-lg-2 d-flex justify-content-end gap-1">
                    <button
                      type="button"
                      className="tasks-icon-btn"
                      aria-label={`Edit ${task.title}`}
                      title="Edit task"
                      disabled={deletingTaskId === task._id}
                      onClick={() => {
                        setTaskToEdit(task);
                        setShowTaskForm(true);
                      }}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="tasks-icon-btn is-del"
                      aria-label={`Delete ${task.title}`}
                      title="Delete task"
                      disabled={deletingTaskId === task._id}
                      onClick={() => handleDeleteTask(task)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}

      {showTaskForm && (
        <CreateTaskForm
          key={taskToEdit?._id || "new-task"}
          projects={projects}
          currentUser={currentUser}
          task={taskToEdit}
          onClose={closeTaskForm}
        />
      )}
    </section>
  );
};

export default Tasks;
