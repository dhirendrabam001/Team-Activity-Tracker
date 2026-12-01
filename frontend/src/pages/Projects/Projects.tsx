import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  FolderKanban,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import CreateProjectForm from "../../ui/CreateProjectForm";
import "./Projects.css";

interface Project {
  id: string;
  name: string;
  description: string;
  status: "Active" | "In Review";
  progress: number;
  todo: number;
  active: number;
  done: number;
  updated: string;
}

const projectList: Project[] = [
  {
    id: "1",
    name: "Website Redesign",
    description:
      "Landing page updates, responsive layout fixes, and dark theme polish.",
    status: "Active",
    progress: 60,
    todo: 2,
    active: 2,
    done: 6,
    updated: "2h ago",
  },
  {
    id: "2",
    name: "Backend API Setup",
    description:
      "JWT authentication, PostgreSQL schema, and Redis caching endpoints.",
    status: "Active",
    progress: 40,
    todo: 4,
    active: 2,
    done: 4,
    updated: "Yesterday",
  },
  {
    id: "3",
    name: "Client Portal",
    description:
      "Task filters, pagination, and activity timeline for team members.",
    status: "In Review",
    progress: 67,
    todo: 2,
    active: 1,
    done: 4,
    updated: "3d ago",
  },
];

const Projects = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showCreateForm, setShowCreateForm] = useState(false);

  const filtered = projectList.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <section className="proj-page">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h2 className="m-0">Projects</h2>
          <p className="mt-1">Manage team projects and open task boards.</p>
        </div>

        <button
          type="button"
          className="proj-btn-primary"
          onClick={() => setShowCreateForm(true)}
        >
          <Plus size={16} />
          <span>New Project</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="row g-2 mb-4">
        <div className="col-12 col-md-6 col-lg-5">
          <div className="proj-search-wrap">
            <Search size={16} className="proj-search-icon" />
            <input
              type="text"
              className="form-control proj-input"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="col-12 col-md-auto">
          <div className="d-flex flex-wrap gap-2">
            {["All", "Active", "In Review"].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`proj-filter-btn${filter === tab ? " is-active" : ""}`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="row g-3">
        {filtered.map((project) => (
          <div key={project.id} className="col-12 col-md-6 col-xl-4">
            <article className="proj-card h-100 d-flex flex-column justify-content-between gap-3">
              <div>
                <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                  <Link
                    to={`/projects/${project.id}`}
                    className="proj-card-link"
                  >
                    <FolderKanban size={17} />
                    <h3 className="m-0 text-truncate">{project.name}</h3>
                    <ArrowUpRight size={15} />
                  </Link>

                  <div className="d-flex align-items-center gap-1">
                    <button
                      type="button"
                      className="proj-icon-btn"
                      aria-label={`Edit ${project.name}`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="proj-icon-btn is-del"
                      aria-label={`Delete ${project.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <p className="proj-card-desc">{project.description}</p>
              </div>

              <div>
                <div className="d-flex justify-content-between small mb-1">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="proj-progress mb-3">
                  <div
                    className="proj-progress-bar"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>

                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                  <div className="d-flex flex-wrap gap-2">
                    <span className="proj-pill is-todo">
                      {project.todo} To Do
                    </span>
                    <span className="proj-pill is-active">
                      {project.active} Active
                    </span>
                    <span className="proj-pill is-done">
                      {project.done} Done
                    </span>
                  </div>

                  <span className="proj-updated">{project.updated}</span>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>

      {showCreateForm && (
        <CreateProjectForm onClose={() => setShowCreateForm(false)} />
      )}
    </section>
  );
};

export default Projects;
