import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Folder,
  ListTodo,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import useGetAllProjects from "@/hooks/useGetAllProjects";
import useGetAllTasks from "@/hooks/useGetAllTasks";
import "./Dashboard.css";

const projectTones = ["blue", "purple", "green"];

const formatDate = (date) => {
  if (!date) return "No date";

  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime())
    ? "No date"
    : parsedDate.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
};

const getTaskStatus = (status) => {
  if (status === "DONE") {
    return { label: "Done", tone: "green" };
  }
  if (status === "IN_PROGRESS") {
    return { label: "In Progress", tone: "orange" };
  }
  return { label: "To Do", tone: "blue" };
};

const Dashboard = () => {
  const projectsLoading = useGetAllProjects();
  const tasksLoading = useGetAllTasks();
  const projects = useSelector((store) => store.projects.projects);
  const tasks = useSelector((store) => store.tasks.tasks);
  const user = useSelector((store) => store.auth.user);
  const loading = projectsLoading || tasksLoading;

  const projectsWithStats = projects.slice(0, 3).map((project, index) => {
    const projectTasks = tasks.filter(
      (task) =>
        String(task.project?._id || task.project || "") ===
        String(project._id),
    );
    const todo = projectTasks.filter((task) => task.status === "TODO").length;
    const active = projectTasks.filter(
      (task) => task.status === "IN_PROGRESS",
    ).length;
    const done = projectTasks.filter((task) => task.status === "DONE").length;
    const progress =
      projectTasks.length > 0
        ? Math.round((done / projectTasks.length) * 100)
        : 0;

    return {
      ...project,
      tone: projectTones[index % projectTones.length],
      todo,
      active,
      done,
      progress,
    };
  });

  const recentTasks = [...tasks]
    .sort((first, second) => {
      const firstDate = new Date(first.updatedAt || first.createdAt).getTime();
      const secondDate = new Date(second.updatedAt || second.createdAt).getTime();
      return secondDate - firstDate;
    })
    .slice(0, 5);

  const completedTasks = tasks.filter((task) => task.status === "DONE").length;
  const openTasks = tasks.length - completedTasks;
  const stats = [
    { label: "Projects", value: projects.length, icon: Folder, tone: "blue" },
    {
      label: "Total Tasks",
      value: tasks.length,
      icon: ListTodo,
      tone: "purple",
    },
    {
      label: "Completed",
      value: completedTasks,
      icon: CheckCircle2,
      tone: "green",
    },
    {
      label: "Open Tasks",
      value: openTasks,
      icon: Clock,
      tone: "orange",
    },
  ];

  return (
    <section className="dash-page">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h2 className="dash-title m-0">
            Welcome back, {user?.name?.split(" ")[0] || "there"}
          </h2>
          <p className="dash-subtitle mt-1 mb-0">
            Here is your workspace at a glance.
          </p>
        </div>
      </div>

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
                  <div className="dash-stat-num">
                    {loading ? "—" : stat.value}
                  </div>
                  <div className="dash-stat-label">{stat.label}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <div className="dash-panel h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h3 className="dash-panel-title m-0">My Projects</h3>
              <Link to="/projects" className="dash-view-all">
                <span>View All</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {loading ? (
              <p className="dash-empty" role="status">
                Loading projects...
              </p>
            ) : projectsWithStats.length === 0 ? (
              <p className="dash-empty">
                No projects yet. <Link to="/projects">Create a project</Link> to
                get started.
              </p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {projectsWithStats.map((project) => (
                  <article
                    key={project._id}
                    className={`dash-project-row is-${project.tone}`}
                  >
                    <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap flex-sm-nowrap">
                      <div className="d-flex align-items-start gap-3 min-w-0 flex-grow-1">
                        <div
                          className={`dash-project-badge is-${project.tone}`}
                          aria-hidden="true"
                        >
                          <Folder size={20} fill="currentColor" />
                        </div>

                        <div className="min-w-0 flex-grow-1">
                          <Link
                            to={`/projects/${encodeURIComponent(project._id)}`}
                            className="dash-project-link text-truncate"
                          >
                            <span>{project.name}</span>
                            <ArrowUpRight
                              size={14}
                              className="dash-arrow"
                              aria-hidden="true"
                            />
                          </Link>
                          <p className="dash-project-desc text-truncate">
                            {project.description || "No description provided."}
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

                      <div className="dash-project-right d-flex align-items-center gap-3 ms-auto">
                        <div className="dash-progress-wrap">
                          <div
                            className="dash-progress"
                            role="progressbar"
                            aria-label={`${project.name} completed tasks`}
                            aria-valuenow={project.progress}
                            aria-valuemin={0}
                            aria-valuemax={100}
                          >
                            <div
                              className={`dash-progress-bar is-${project.tone}`}
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                          <span className="dash-progress-pct">
                            {project.progress}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <div className="dash-panel h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h3 className="dash-panel-title m-0">Recent Tasks</h3>
              <Link to="/tasks" className="dash-view-all">
                <span>View All</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {loading ? (
              <p className="dash-empty" role="status">
                Loading tasks...
              </p>
            ) : recentTasks.length === 0 ? (
              <p className="dash-empty">
                No tasks yet. <Link to="/tasks">Create a task</Link> to get
                started.
              </p>
            ) : (
              <div className="d-flex flex-column gap-1">
                {recentTasks.map((task) => {
                  const taskStatus = getTaskStatus(task.status);
                  return (
                    <div key={task._id} className="dash-task-row">
                      <div className="d-flex align-items-center gap-2 min-w-0 flex-grow-1">
                        <span
                          className={`dash-dot is-${taskStatus.tone}`}
                          aria-hidden="true"
                        />
                        <span className="dash-task-title text-truncate">
                          {task.title}
                        </span>
                      </div>

                      <div className="d-flex align-items-center gap-3 flex-shrink-0">
                        <span
                          className={`dash-status-pill is-${taskStatus.tone}`}
                        >
                          {taskStatus.label}
                        </span>
                        <span className="dash-task-date">
                          {formatDate(task.dueDate)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
