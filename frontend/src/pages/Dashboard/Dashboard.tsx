import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Folder,
  ListTodo,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const stats = [
    {
      label: "Projects",
      value: 3,
      icon: Folder,
      tone: "blue",
    },
    {
      label: "Total Tasks",
      value: 27,
      icon: ListTodo,
      tone: "purple",
    },
    {
      label: "Completed",
      value: 14,
      icon: CheckCircle2,
      tone: "green",
    },
    {
      label: "Pending",
      value: 13,
      icon: Clock,
      tone: "orange",
    },
  ];

  const projects = [
    {
      id: 1,
      name: "Website Redesign",
      desc: "Landing page updates, responsive layout fixes, and dark theme polish.",
      progress: 60,
      tone: "blue",
      todo: 2,
      active: 2,
      done: 6,
    },
    {
      id: 2,
      name: "Backend API Setup",
      desc: "JWT authentication, PostgreSQL schema, and Redis caching endpoints.",
      progress: 40,
      tone: "purple",
      todo: 4,
      active: 2,
      done: 4,
    },
    {
      id: 3,
      name: "Client Portal",
      desc: "Task filters, pagination, and activity timeline for team members.",
      progress: 67,
      tone: "green",
      todo: 2,
      active: 1,
      done: 4,
    },
  ];

  const recentTasks = [
    {
      id: 101,
      title: "Design login page",
      status: "Todo",
      tone: "blue",
      date: "Dec 1",
    },
    {
      id: 102,
      title: "Fix API bug",
      status: "Done",
      tone: "green",
      date: "Nov 30",
    },
    {
      id: 103,
      title: "Add new feature",
      status: "In Progress",
      tone: "orange",
      date: "Nov 29",
    },
    {
      id: 104,
      title: "Configure Redis cache",
      status: "In Progress",
      tone: "orange",
      date: "Nov 28",
    },
    {
      id: 105,
      title: "Update dark mode tokens",
      status: "Done",
      tone: "green",
      date: "Nov 27",
    },
  ];

  return (
    <section className="dash-page">
      {/* Header */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h2 className="dash-title m-0">Welcome back, Dhiren</h2>
          <p className="dash-subtitle mt-1 mb-0">
            Here is your workspace at a glance.
          </p>
        </div>
      </div>

      {/* Top KPI Summary Cards */}
      <div className="row g-3 mb-4">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <div key={stat.label} className="col-6 col-lg-3">
              <div className={`dash-stat-card is-${stat.tone} h-100`}>
                <div className={`dash-stat-icon is-${stat.tone}`}>
                  <IconComponent size={20} strokeWidth={2.2} />
                </div>
                <div>
                  <div className="dash-stat-num">{stat.value}</div>
                  <div className="dash-stat-label">{stat.label}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Split Panels: My Projects & Recent Tasks */}
      <div className="row g-4">
        {/* Left Panel: My Projects */}
        <div className="col-12 col-lg-7">
          <div className="dash-panel h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h3 className="dash-panel-title m-0">My Projects</h3>
              <Link to="/projects" className="dash-view-all">
                <span>View All</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="d-flex flex-column gap-2">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className={`dash-project-row is-${project.tone}`}
                >
                  <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap flex-sm-nowrap">
                    {/* Left: Icon + Title & Description */}
                    <div className="d-flex align-items-start gap-3 min-w-0 flex-grow-1">
                      <div className={`dash-project-badge is-${project.tone}`}>
                        <Folder size={20} fill="currentColor" />
                      </div>

                      <div className="min-w-0 flex-grow-1">
                        <div className="d-flex align-items-center gap-2">
                          <Link
                            to={`/projects/${project.id}`}
                            className="dash-project-link text-truncate"
                          >
                            <span>{project.name}</span>
                            <ArrowUpRight size={14} className="dash-arrow" />
                          </Link>
                        </div>
                        <p className="dash-project-desc text-truncate">
                          {project.desc}
                        </p>

                        <div className="d-flex flex-wrap gap-1 mt-2">
                          <span className="dash-mini-pill">
                            {project.todo} To Do
                          </span>
                          <span className="dash-mini-pill">
                            {project.active} Active
                          </span>
                          <span className="dash-mini-pill">
                            {project.done} Done
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Progress + Actions */}
                    <div className="dash-project-right d-flex align-items-center gap-3 ms-auto">
                      <div className="dash-progress-wrap">
                        <div className="dash-progress">
                          <div
                            className={`dash-progress-bar is-${project.tone}`}
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="dash-progress-pct">
                          {project.progress}%
                        </span>
                      </div>

                      <div className="dash-row-actions d-flex align-items-center gap-1">
                        <button
                          type="button"
                          className="dash-icon-btn"
                          aria-label={`Edit ${project.name}`}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          className="dash-icon-btn is-del"
                          aria-label={`Delete ${project.name}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: Recent Tasks */}
        <div className="col-12 col-lg-5">
          <div className="dash-panel h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h3 className="dash-panel-title m-0">Recent Tasks</h3>
              <Link to="/tasks" className="dash-view-all">
                <span>View All</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="d-flex flex-column gap-1">
              {recentTasks.map((task) => (
                <div key={task.id} className="dash-task-row">
                  <div className="d-flex align-items-center gap-2 min-w-0 flex-grow-1">
                    <span className={`dash-dot is-${task.tone}`} />
                    <span className="dash-task-title text-truncate">
                      {task.title}
                    </span>
                  </div>

                  <div className="d-flex align-items-center gap-3 flex-shrink-0">
                    <span className={`dash-status-pill is-${task.tone}`}>
                      {task.status}
                    </span>
                    <span className="dash-task-date">{task.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
