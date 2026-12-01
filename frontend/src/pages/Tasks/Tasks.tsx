import { useState } from "react";
import { Calendar, Pencil, Plus, Search, Trash2 } from "lucide-react";
import CreateTaskForm from "../../ui/CreateTaskForm";
import "./Tasks.css";

const taskList = [
  {
    id: "1",
    title: "Fix mobile sidebar drawer spacing",
    project: "Website Redesign",
    status: "TODO",
    priority: "HIGH",
    dueDate: "Dec 04",
  },
  {
    id: "2",
    title: "Set up JWT auth middleware",
    project: "Backend API Setup",
    status: "IN_PROGRESS",
    priority: "HIGH",
    dueDate: "Dec 03",
  },
  {
    id: "3",
    title: "Add Redis cache key invalidation",
    project: "Backend API Setup",
    status: "TODO",
    priority: "MEDIUM",
    dueDate: "Dec 06",
  },
  {
    id: "4",
    title: "Build task filter and search bar",
    project: "Client Portal",
    status: "IN_PROGRESS",
    priority: "MEDIUM",
    dueDate: "Dec 05",
  },
  {
    id: "5",
    title: "Seed sample projects and users",
    project: "Backend API Setup",
    status: "DONE",
    priority: "LOW",
    dueDate: "Nov 29",
  },
];

const Tasks = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [priority, setPriority] = useState("ALL");
  const [showCreateForm, setShowCreateForm] = useState(false);

  const filteredTasks = taskList.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.project.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === "ALL" || task.status === status;
    const matchesPriority = priority === "ALL" || task.priority === priority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusClass = (value: string) => {
    if (value === "IN_PROGRESS") return "is-active";
    if (value === "DONE") return "is-done";
    return "is-todo";
  };

  const getStatusLabel = (value: string) => {
    if (value === "IN_PROGRESS") return "In Progress";
    if (value === "DONE") return "Done";
    return "To Do";
  };

  const getPriorityClass = (value: string) => {
    if (value === "HIGH") return "is-high";
    if (value === "MEDIUM") return "is-med";
    return "is-low";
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
          onClick={() => setShowCreateForm(true)}
        >
          <Plus size={16} />
          <span>New Task</span>
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="row g-2 mb-4">
        <div className="col-12 col-md-6 col-lg-5">
          <div className="tasks-search-wrap">
            <Search size={16} className="tasks-search-icon" />
            <input
              type="text"
              className="form-control tasks-input"
              placeholder="Search tasks or projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="col-6 col-md-3 col-lg-2">
          <select
            className="form-select tasks-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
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
            onChange={(e) => setPriority(e.target.value)}
            aria-label="Filter by priority"
          >
            <option value="ALL">All Priority</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
      </div>

      {/* Task Cards */}
      <div className="row g-3">
        {filteredTasks.map((task) => (
          <div key={task.id} className="col-12">
            <article className="tasks-row">
              <div className="row g-2 align-items-center">
                <div className="col-12 col-lg-5">
                  <h3 className="m-0 tasks-title">{task.title}</h3>
                  <span className="tasks-project">{task.project}</span>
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

                <div className="col-6 col-sm-2 col-lg-2">
                  <span className="tasks-due">
                    <Calendar size={14} />
                    <span>{task.dueDate}</span>
                  </span>
                </div>

                <div className="col-6 col-sm-2 col-lg-1 d-flex justify-content-end gap-1">
                  <button
                    type="button"
                    className="tasks-icon-btn"
                    aria-label={`Edit ${task.title}`}
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    className="tasks-icon-btn is-del"
                    aria-label={`Delete ${task.title}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>

      {showCreateForm && (
        <CreateTaskForm onClose={() => setShowCreateForm(false)} />
      )}
    </section>
  );
};

export default Tasks;
