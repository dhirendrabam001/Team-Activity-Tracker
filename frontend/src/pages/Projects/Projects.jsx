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
import { useDispatch, useSelector } from "react-redux";
import useGetAllProjects from "@/hooks/useGetAllProjects";
import axios from "axios";
import { PROJECT_API_END_POINT } from "@/apis/apis";
import { removeProject } from "@/redux/projectSlice";
import { showPromise } from "@/utils/toast";

const Projects = () => {
  const dispatch = useDispatch();
  const loading = useGetAllProjects();
  const projects = useSelector((store) => store.projects.projects);
  const [search, setSearch] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState(null);
  const [deletingProjectId, setDeletingProjectId] = useState(null);
  const searchTerm = search.trim().toLowerCase();

  const filtered = projects.filter((item) => {
    return (
      item.name.toLowerCase().includes(searchTerm) ||
      (item.description || "").toLowerCase().includes(searchTerm)
    );
  });

  const closeProjectForm = () => {
    setShowCreateForm(false);
    setProjectToEdit(null);
  };

  const handleDeleteProject = async (project) => {
    const confirmed = window.confirm(
      `Delete "${project.name}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    setDeletingProjectId(project._id);

    try {
      const response = await showPromise(
        axios.delete(`${PROJECT_API_END_POINT}/${project._id}`, {
          withCredentials: true,
        }),
        {
          pending: "Deleting project...",
          success: "Project deleted successfully!",
          error: "Failed to delete project",
        },
      );

      if (response?.data?.success) {
        dispatch(removeProject(project._id));
      }
    } catch (error) {
      console.error("Failed to delete project:", error);
    } finally {
      setDeletingProjectId(null);
    }
  };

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
          onClick={() => {
            setProjectToEdit(null);
            setShowCreateForm(true);
          }}
        >
          <Plus size={16} />
          <span>New Project</span>
        </button>
      </div>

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
      </div>

      {loading ? (
        <p className="proj-empty" role="status">
          Loading projects...
        </p>
      ) : filtered.length === 0 ? (
        <p className="proj-empty">
          {searchTerm
            ? "No projects match your search."
            : "No projects yet. Create your first project to get started."}
        </p>
      ) : (
        <div className="row g-3">
          {filtered.map((project) => (
            <div key={project._id} className="col-12 col-md-6 col-xl-4">
              <article className="proj-card h-100 d-flex flex-column justify-content-between gap-3">
                <div>
                  <div className="proj-card-top">
                    <Link
                      to={`/projects/${encodeURIComponent(project._id)}`}
                      className="proj-card-link"
                    >
                      <FolderKanban size={17} />
                      <h3 className="m-0 text-truncate">{project.name}</h3>
                      <ArrowUpRight size={15} />
                    </Link>

                    <div className="proj-card-actions">
                      <button
                        type="button"
                        className="proj-icon-btn"
                        aria-label={`Edit ${project.name}`}
                        title="Edit project"
                        disabled={deletingProjectId === project._id}
                        onClick={() => {
                          setProjectToEdit(project);
                          setShowCreateForm(true);
                        }}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="proj-icon-btn is-delete"
                        aria-label={`Delete ${project.name}`}
                        title="Delete project"
                        disabled={deletingProjectId === project._id}
                        onClick={() => handleDeleteProject(project)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                  <p className="proj-card-desc">
                    {project.description || "No description provided."}
                  </p>
                </div>

                <span className="proj-updated">
                  Updated{" "}
                  {project.updatedAt
                    ? new Date(project.updatedAt).toLocaleDateString()
                    : "recently"}
                </span>
              </article>
            </div>
          ))}
        </div>
      )}

      {showCreateForm && (
        <CreateProjectForm
          project={projectToEdit}
          onClose={closeProjectForm}
        />
      )}
    </section>
  );
};

export default Projects;
