import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  FolderPlus,
  Pencil,
  PlusCircle,
  Search,
} from "lucide-react";
import "./Activity.css";

const activityItems = [
  {
    id: "1",
    type: "DONE",
    actor: "Dhiren",
    action: "completed task",
    target: "Seed sample projects and users",
    project: "Backend API Setup",
    time: "18 mins ago",
  },
  {
    id: "2",
    type: "STATUS",
    actor: "Dhiren",
    action: "moved to In Progress",
    target: "Set up JWT auth middleware",
    project: "Backend API Setup",
    time: "1 hour ago",
  },
  {
    id: "3",
    type: "CREATED",
    actor: "Dhiren",
    action: "created task",
    target: "Fix mobile sidebar drawer spacing",
    project: "Website Redesign",
    time: "3 hours ago",
  },
  {
    id: "4",
    type: "UPDATED",
    actor: "Dhiren",
    action: "updated priority to Medium on",
    target: "Add Redis cache key invalidation",
    project: "Backend API Setup",
    time: "Yesterday",
  },
  {
    id: "5",
    type: "PROJECT",
    actor: "Dhiren",
    action: "created project",
    target: "Client Portal",
    project: "Client Portal",
    time: "2 days ago",
  },
];

const Activity = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const filtered = activityItems.filter((item) => {
    const matchesSearch =
      item.target.toLowerCase().includes(search.toLowerCase()) ||
      item.project.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "ALL" || item.type === filter;
    return matchesSearch && matchesFilter;
  });

  const renderIcon = (type: string) => {
    if (type === "DONE") return <CheckCircle2 size={16} />;
    if (type === "STATUS") return <Clock size={16} />;
    if (type === "PROJECT") return <FolderPlus size={16} />;
    if (type === "UPDATED") return <Pencil size={16} />;
    return <PlusCircle size={16} />;
  };

  const getBadgeClass = (type: string) => {
    if (type === "DONE") return "is-done";
    if (type === "STATUS" || type === "PROJECT") return "is-active";
    return "is-todo";
  };

  return (
    <section className="act-page">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h2 className="m-0">Activity</h2>
          <p className="mt-1">Recent task updates and project changes.</p>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="row g-2 mb-4">
        <div className="col-12 col-md-6 col-lg-5">
          <div className="act-search-wrap">
            <Search size={16} className="act-search-icon" />
            <input
              type="text"
              className="form-control act-input"
              placeholder="Search activity or project..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="col-12 col-md-auto">
          <div className="d-flex flex-wrap gap-2">
            {[
              { key: "ALL", label: "All" },
              { key: "CREATED", label: "Created" },
              { key: "STATUS", label: "Status" },
              { key: "DONE", label: "Completed" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`act-filter-btn${filter === tab.key ? " is-active" : ""}`}
                onClick={() => setFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="row g-3">
        {filtered.map((item) => (
          <div key={item.id} className="col-12">
            <article className="act-row">
              <div className="row g-2 align-items-center">
                <div className="col-12 col-lg-8">
                  <div className="d-flex align-items-start gap-3">
                    <span
                      className={`act-icon ${getBadgeClass(item.type)}`}
                      aria-hidden="true"
                    >
                      {renderIcon(item.type)}
                    </span>

                    <div className="min-w-0">
                      <p className="m-0 act-text">
                        <strong>{item.actor}</strong> {item.action}{" "}
                        <span className="act-target">{item.target}</span>
                      </p>
                      <span className="act-project">{item.project}</span>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-4 d-flex align-items-center justify-content-lg-end gap-2">
                  <span className={`act-pill ${getBadgeClass(item.type)}`}>
                    {item.type}
                  </span>
                  <span className="act-time">{item.time}</span>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Activity;
