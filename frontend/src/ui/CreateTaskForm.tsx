import { ClipboardCheck, X } from "lucide-react";
import "./CreateProjectForm.css";
import "./CreateTaskForm.css";

interface SelectOption {
  id: string;
  name: string;
}

interface CreateTaskFormProps {
  projects?: SelectOption[];
  assignees?: SelectOption[];
  onClose: () => void;
}

const CreateTaskForm = ({
  projects = [],
  assignees = [],
  onClose,
}: CreateTaskFormProps) => {
  return (
    <>
      <button
        type="button"
        className="cp-backdrop"
        onClick={onClose}
        aria-label="Close create task form"
      />

      <div
        className="cp-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-task-title"
      >
        <div className="cp-card ctf-card">
          <div className="cp-header">
            <div className="d-flex align-items-center gap-3">
              <div className="cp-icon" aria-hidden="true">
                <ClipboardCheck size={20} />
              </div>
              <div>
                <h2 className="m-0" id="create-task-title">
                  New Task
                </h2>
                <p className="m-0">Add the details and assign the work.</p>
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

          <form onSubmit={(event) => event.preventDefault()}>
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
                    maxLength={120}
                    required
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
                    maxLength={500}
                    placeholder="Add context or details for the assignee..."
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
                    defaultValue="TODO"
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
                    defaultValue="MEDIUM"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label className="cp-label" htmlFor="task-due-date">
                    Due date <span>*</span>
                  </label>
                  <input
                    id="task-due-date"
                    name="due_date"
                    type="date"
                    className="form-control cp-input"
                    required
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="cp-label" htmlFor="task-project">
                    Project <span>*</span>
                  </label>
                  <select
                    id="task-project"
                    name="project_id"
                    className="form-select cp-input ctf-select"
                    defaultValue=""
                    required
                    disabled={projects.length === 0}
                  >
                    <option value="" disabled>
                      {projects.length === 0
                        ? "Projects will load here"
                        : "Choose a project"}
                    </option>
                    {projects.map((project) => (
                      <option key={project.id} value={project.id}>
                        {project.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12">
                  <label className="cp-label" htmlFor="task-assignee">
                    Assignee <span>*</span>
                  </label>
                  <select
                    id="task-assignee"
                    name="assignee_id"
                    className="form-select cp-input ctf-select"
                    defaultValue=""
                    required
                    disabled={assignees.length === 0}
                  >
                    <option value="" disabled>
                      {assignees.length === 0
                        ? "Team members will load here"
                        : "Choose a team member"}
                    </option>
                    {assignees.map((assignee) => (
                      <option key={assignee.id} value={assignee.id}>
                        {assignee.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="ctf-managed-fields">
                Task ID and timestamps are generated automatically.
              </p>
            </div>

            <div className="cp-footer">
              <button
                type="button"
                className="cp-btn-cancel"
                onClick={onClose}
              >
                Cancel
              </button>
              <button type="submit" className="cp-btn-submit">
                Create Task
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateTaskForm;