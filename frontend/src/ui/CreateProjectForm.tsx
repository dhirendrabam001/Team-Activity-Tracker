import { FolderKanban, X } from "lucide-react";
import "./CreateProjectForm.css";

interface CreateProjectFormProps {
  onClose: () => void;
}

const CreateProjectForm = ({ onClose }: CreateProjectFormProps) => {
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
                <h2 className="m-0">New Project</h2>
                <p className="m-0">Create a workspace for your tasks.</p>
              </div>
            </div>

            <button
              type="button"
              className="cp-close"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          <form>
            <div className="cp-body">
              <div className="mb-3">
                <label className="cp-label" htmlFor="project-name">
                  Project Name <span>*</span>
                </label>
                <input
                  autoFocus
                  id="project-name"
                  type="text"
                  className="form-control cp-input"
                  placeholder="e.g. Website Redesign"
                  required
                />
              </div>

              <div>
                <label className="cp-label" htmlFor="project-desc">
                  Description <small>(optional)</small>
                </label>
                <textarea
                  id="project-desc"
                  className="form-control cp-input"
                  rows={3}
                  placeholder="Brief summary of the project..."
                />
              </div>
            </div>

            <div className="cp-footer">
              <button type="button" className="cp-btn-cancel" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="cp-btn-submit">
                Create Project
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateProjectForm;
