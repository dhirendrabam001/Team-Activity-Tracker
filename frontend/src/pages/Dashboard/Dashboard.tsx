import { ArrowUpRight, FolderKanban, Pencil, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <section className="dash-page">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h2 className="m-0">Welcome back, Dhiren</h2>
          <p className="mt-1">Here is your workspace at a glance.</p>
        </div>

        <button type="button" className="dash-btn-primary">
          <Plus size={16} />
          <span>New Project</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <div className="dash-box h-100">
            <span className="dash-box-label">Projects</span>
            <div className="dash-box-num">3</div>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="dash-box h-100">
            <span className="dash-box-label">To Do</span>
            <div className="dash-box-num">8</div>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="dash-box h-100">
            <span className="dash-box-label">In Progress</span>
            <div className="dash-box-num">5</div>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="dash-box h-100">
            <span className="dash-box-label">Done</span>
            <div className="dash-box-num">14</div>
          </div>
        </div>
      </div>

      <h2 className="mb-3">Projects</h2>

      {/* Project Cards */}
      <div className="row g-3">
        <div className="col-12 col-md-6 col-xl-4">
          <article className="dash-project h-100 d-flex flex-column justify-content-between gap-3">
            <div>
              <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                <Link to="/projects/1" className="dash-project-link">
                  <FolderKanban size={17} />
                  <h3 className="m-0">Website Redesign</h3>
                  <ArrowUpRight size={15} />
                </Link>

                <div className="d-flex align-items-center gap-1">
                  <button
                    type="button"
                    className="dash-icon-btn"
                    aria-label="Edit"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    className="dash-icon-btn is-del"
                    aria-label="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <p className="dash-project-desc">
                Landing page updates, responsive layout fixes, and dark theme
                polish.
              </p>
            </div>

            <div>
              <div className="d-flex justify-content-between small mb-1">
                <span>Progress</span>
                <span>60%</span>
              </div>
              <div className="dash-progress mb-3">
                <div className="dash-progress-bar" style={{ width: "60%" }} />
              </div>

              <div className="d-flex flex-wrap gap-2">
                <span className="dash-pill is-todo">2 To Do</span>
                <span className="dash-pill is-active">2 Active</span>
                <span className="dash-pill is-done">6 Done</span>
              </div>
            </div>
          </article>
        </div>

        <div className="col-12 col-md-6 col-xl-4">
          <article className="dash-project h-100 d-flex flex-column justify-content-between gap-3">
            <div>
              <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                <Link to="/projects/2" className="dash-project-link">
                  <FolderKanban size={17} />
                  <h3 className="m-0">Backend API Setup</h3>
                  <ArrowUpRight size={15} />
                </Link>

                <div className="d-flex align-items-center gap-1">
                  <button
                    type="button"
                    className="dash-icon-btn"
                    aria-label="Edit"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    className="dash-icon-btn is-del"
                    aria-label="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <p className="dash-project-desc">
                JWT authentication, PostgreSQL schema, and Redis caching
                endpoints.
              </p>
            </div>

            <div>
              <div className="d-flex justify-content-between small mb-1">
                <span>Progress</span>
                <span>40%</span>
              </div>
              <div className="dash-progress mb-3">
                <div className="dash-progress-bar" style={{ width: "40%" }} />
              </div>

              <div className="d-flex flex-wrap gap-2">
                <span className="dash-pill is-todo">4 To Do</span>
                <span className="dash-pill is-active">2 Active</span>
                <span className="dash-pill is-done">4 Done</span>
              </div>
            </div>
          </article>
        </div>

        <div className="col-12 col-md-6 col-xl-4">
          <article className="dash-project h-100 d-flex flex-column justify-content-between gap-3">
            <div>
              <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                <Link to="/projects/3" className="dash-project-link">
                  <FolderKanban size={17} />
                  <h3 className="m-0">Client Portal</h3>
                  <ArrowUpRight size={15} />
                </Link>

                <div className="d-flex align-items-center gap-1">
                  <button
                    type="button"
                    className="dash-icon-btn"
                    aria-label="Edit"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    className="dash-icon-btn is-del"
                    aria-label="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <p className="dash-project-desc">
                Task filters, pagination, and activity timeline for team
                members.
              </p>
            </div>

            <div>
              <div className="d-flex justify-content-between small mb-1">
                <span>Progress</span>
                <span>67%</span>
              </div>
              <div className="dash-progress mb-3">
                <div className="dash-progress-bar" style={{ width: "67%" }} />
              </div>

              <div className="d-flex flex-wrap gap-2">
                <span className="dash-pill is-todo">2 To Do</span>
                <span className="dash-pill is-active">1 Active</span>
                <span className="dash-pill is-done">4 Done</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
