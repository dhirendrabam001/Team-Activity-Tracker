import { useState, type FormEvent } from "react";
import { Bell, Check, Lock, Shield, User } from "lucide-react";
import "./Settings.css";

const Settings = () => {
  const [name, setName] = useState("Dhiren");
  const [email, setEmail] = useState("dhiren@example.com");
  const [role] = useState("Developer");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [taskAssignedAlert, setTaskAssignedAlert] = useState(true);
  const [statusUpdateAlert, setStatusUpdateAlert] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  const [savedNotice, setSavedNotice] = useState("");

  const handleProfileSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSavedNotice("Profile preferences updated.");
  };

  const handlePasswordSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCurrentPassword("");
    setNewPassword("");
    setSavedNotice("Password updated.");
  };

  return (
    <section className="set-page">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h2 className="m-0">Settings</h2>
          <p className="mt-1">
            Manage your account, security, and notifications.
          </p>
        </div>

        {savedNotice && (
          <div className="set-notice" role="status">
            <Check size={15} />
            <span>{savedNotice}</span>
          </div>
        )}
      </div>

      <div className="row g-3">
        {/* Profile Card */}
        <div className="col-12 col-lg-6">
          <article className="set-card h-100">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="set-icon-box">
                <User size={16} />
              </span>
              <div>
                <h3 className="m-0">Profile</h3>
                <span className="set-sub">Basic workspace details</span>
              </div>
            </div>

            <form
              onSubmit={handleProfileSave}
              className="d-flex flex-column gap-3"
            >
              <div>
                <label className="form-label set-label">Full Name</label>
                <input
                  type="text"
                  className="form-control set-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="form-label set-label">Email Address</label>
                <input
                  type="email"
                  className="form-control set-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="form-label set-label">Role</label>
                <input
                  type="text"
                  className="form-control set-input"
                  value={role}
                  disabled
                />
              </div>

              <div className="pt-1">
                <button type="submit" className="set-btn-primary">
                  Save Profile
                </button>
              </div>
            </form>
          </article>
        </div>

        {/* Security Card */}
        <div className="col-12 col-lg-6">
          <article className="set-card h-100">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="set-icon-box">
                <Lock size={16} />
              </span>
              <div>
                <h3 className="m-0">Security</h3>
                <span className="set-sub">Update account password</span>
              </div>
            </div>

            <form
              onSubmit={handlePasswordSave}
              className="d-flex flex-column gap-3"
            >
              <div>
                <label className="form-label set-label">Current Password</label>
                <input
                  type="password"
                  className="form-control set-input"
                  placeholder="Enter current password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>

              <div>
                <label className="form-label set-label">New Password</label>
                <input
                  type="password"
                  className="form-control set-input"
                  placeholder="Minimum 8 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <div className="set-session-box d-flex align-items-center justify-content-between gap-2">
                <div className="d-flex align-items-center gap-2">
                  <Shield size={16} className="set-shield" />
                  <span className="small">
                    JWT session active on this browser
                  </span>
                </div>
                <span className="set-pill">Active</span>
              </div>

              <div className="pt-1">
                <button type="submit" className="set-btn-secondary">
                  Update Password
                </button>
              </div>
            </form>
          </article>
        </div>

        {/* Notifications Card */}
        <div className="col-12">
          <article className="set-card">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="set-icon-box">
                <Bell size={16} />
              </span>
              <div>
                <h3 className="m-0">Notifications</h3>
                <span className="set-sub">
                  Choose when task updates trigger alerts
                </span>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-12 col-md-4">
                <label className="set-toggle-item h-100">
                  <div>
                    <div className="set-toggle-title">Task Assigned</div>
                    <div className="set-toggle-desc">
                      Notify when a task is assigned to you.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    className="form-check-input set-check"
                    checked={taskAssignedAlert}
                    onChange={(e) => setTaskAssignedAlert(e.target.checked)}
                  />
                </label>
              </div>

              <div className="col-12 col-md-4">
                <label className="set-toggle-item h-100">
                  <div>
                    <div className="set-toggle-title">Status Changes</div>
                    <div className="set-toggle-desc">
                      Notify when project tasks move to Done.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    className="form-check-input set-check"
                    checked={statusUpdateAlert}
                    onChange={(e) => setStatusUpdateAlert(e.target.checked)}
                  />
                </label>
              </div>

              <div className="col-12 col-md-4">
                <label className="set-toggle-item h-100">
                  <div>
                    <div className="set-toggle-title">Weekly Summary</div>
                    <div className="set-toggle-desc">
                      Receive a weekly project progress report.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    className="form-check-input set-check"
                    checked={weeklyDigest}
                    onChange={(e) => setWeeklyDigest(e.target.checked)}
                  />
                </label>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Settings;
