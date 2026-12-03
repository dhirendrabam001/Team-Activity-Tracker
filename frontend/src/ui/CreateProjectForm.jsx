import { useState } from "react";
import { useDispatch } from "react-redux";
import { FolderKanban, X } from "lucide-react";
import axios from "axios";

import { PROJECT_API_END_POINT } from "@/apis/apis";
import { showPromise } from "@/utils/toast";

import "./CreateProjectForm.css";
import { addProject, updateProject } from "@/redux/projectSlice";

const CreateProjectForm = ({ onClose, project = null }) => {
  const dispatch = useDispatch();
  const isEditing = Boolean(project);

  const [input, setInput] = useState({
    name: project?.name || "",
    description: project?.description || "",
  });

  const [loading, setLoading] = useState(false);

  const changeHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const request = isEditing
        ? axios.patch(`${PROJECT_API_END_POINT}/${project._id}`, input, {
            withCredentials: true,
          })
        : axios.post(`${PROJECT_API_END_POINT}/project`, input, {
            withCredentials: true,
          });

      const response = await showPromise(request, {
        pending: isEditing ? "Saving project changes..." : "Creating project...",
        success: isEditing
          ? "Project updated successfully!"
          : "Project created successfully!",
        error: isEditing ? "Failed to update project" : "Failed to create project",
      });

      if (response?.data?.success) {
        dispatch(
          isEditing
            ? updateProject(response.data.data)
            : addProject(response.data.data),
        );

        setInput({
          name: "",
          description: "",
        });

        onClose();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="cp-backdrop" onClick={onClose} />

      <div className="cp-modal" role="dialog" aria-modal="true">
        <div className="cp-card">
          <div className="cp-header">
            <div className="d-flex align-items-center gap-3">
              <div className="cp-icon">
                <FolderKanban size={20} />
              </div>

              <div>
                <h2 className="m-0">
                  {isEditing ? "Edit Project" : "New Project"}
                </h2>
                <p className="m-0">
                  {isEditing
                    ? "Update your project details."
                    : "Create a workspace for your tasks."}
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
            <div className="cp-body">
              <div className="mb-3">
                <label className="cp-label" htmlFor="project-name">
                  Project Name <span>*</span>
                </label>

                <input
                  autoFocus
                  id="project-name"
                  name="name"
                  type="text"
                  className="form-control cp-input"
                  placeholder="e.g. Website Redesign"
                  value={input.name}
                  onChange={changeHandler}
                  required
                  minLength={2}
                  maxLength={100}
                  disabled={loading}
                />
              </div>

              <div>
                <label className="cp-label" htmlFor="project-desc">
                  Description <small>(optional)</small>
                </label>

                <textarea
                  id="project-desc"
                  name="description"
                  className="form-control cp-input"
                  rows={3}
                  placeholder="Brief summary of the project..."
                  value={input.description}
                  onChange={changeHandler}
                  disabled={loading}
                />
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

              <button
                type="submit"
                className="cp-btn-submit"
                disabled={loading}
              >
                {loading
                  ? isEditing
                    ? "Saving..."
                    : "Creating..."
                  : isEditing
                    ? "Save Changes"
                    : "Create Project"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateProjectForm;
