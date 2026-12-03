import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  FolderPlus,
  Pencil,
  PlusCircle,
  Search,
  Trash2,
} from "lucide-react";
import { useSelector } from "react-redux";

import useGetAllActivities from "@/hooks/useGetAllActivities";
import "./Activity.css";

const activityFilters = [
  { key: "ALL", label: "All" },
  { key: "CREATED", label: "Created" },
  { key: "STATUS", label: "Status" },
  { key: "DONE", label: "Completed" },
  { key: "UPDATED", label: "Updated" },
  { key: "PROJECT", label: "Projects" },
  { key: "DELETED", label: "Deleted" },
];

const formatRelativeTime = (date) => {
  if (!date) return "Time unavailable";

  const timestamp = new Date(date).getTime();
  if (Number.isNaN(timestamp)) return "Time unavailable";

  const minutes = Math.floor(Math.max(0, Date.now() - timestamp) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} days ago`;

  return new Date(timestamp).toLocaleDateString();
};

const getActivityTypeLabel = (type) => {
  const labels = {
    CREATED: "Created",
    STATUS: "Status",
    DONE: "Completed",
    UPDATED: "Updated",
    PROJECT: "Project",
    DELETED: "Deleted",
  };

  return labels[type] || "Activity";
};

const Activity = () => {
  const loading = useGetAllActivities();
  const activities = useSelector((store) => store.activity.activities);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const searchTerm = search.trim().toLowerCase();

  const filteredActivities = activities.filter((activity) => {
    const searchableText = [
      activity.action,
      activity.target,
      activity.projectName,
      activity.details,
      activity.actor?.name,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return (
      searchableText.includes(searchTerm) &&
      (filter === "ALL" || activity.type === filter)
    );
  });

  const renderIcon = (type) => {
    if (type === "DONE") return <CheckCircle2 size={16} />;
    if (type === "STATUS") return <Clock size={16} />;
    if (type === "PROJECT") return <FolderPlus size={16} />;
    if (type === "UPDATED") return <Pencil size={16} />;
    if (type === "DELETED") return <Trash2 size={16} />;
    return <PlusCircle size={16} />;
  };

  const getBadgeClass = (type) => {
    if (type === "DONE") return "is-done";
    if (type === "STATUS" || type === "PROJECT") return "is-active";
    if (type === "DELETED") return "is-deleted";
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

      <div className="row g-2 mb-4">
        <div className="col-12 col-md-6 col-lg-5">
          <div className="act-search-wrap">
            <Search size={16} className="act-search-icon" />
            <input
              type="search"
              className="form-control act-input"
              placeholder="Search activity or project..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search activity"
            />
          </div>
        </div>

        <div className="col-12">
          <div className="d-flex flex-wrap gap-2">
            {activityFilters.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`act-filter-btn${filter === tab.key ? " is-active" : ""}`}
                onClick={() => setFilter(tab.key)}
                aria-pressed={filter === tab.key}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <p className="act-empty" role="status">
          Loading activity...
        </p>
      ) : filteredActivities.length === 0 ? (
        <p className="act-empty">
          {searchTerm || filter !== "ALL"
            ? "No activity matches your search or filter."
            : "No activity yet. Project and task changes will appear here."}
        </p>
      ) : (
        <div className="row g-3">
          {filteredActivities.map((activity) => (
            <div key={activity._id} className="col-12">
              <article className="act-row">
                <div className="row g-2 align-items-center">
                  <div className="col-12 col-lg-8">
                    <div className="d-flex align-items-start gap-3">
                      <span
                        className={`act-icon ${getBadgeClass(activity.type)}`}
                        aria-hidden="true"
                      >
                        {renderIcon(activity.type)}
                      </span>

                      <div className="min-w-0">
                        <p className="m-0 act-text">
                          <strong>{activity.actor?.name || "You"}</strong>{" "}
                          {activity.action}{" "}
                          <span className="act-target">{activity.target}</span>
                        </p>
                        {activity.projectName &&
                          activity.projectName !== activity.target && (
                            <span className="act-project">
                              {activity.projectName}
                            </span>
                          )}
                        {activity.details && (
                          <p className="act-details">{activity.details}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-lg-4 d-flex align-items-center justify-content-lg-end gap-2">
                    <span
                      className={`act-pill ${getBadgeClass(activity.type)}`}
                    >
                      {getActivityTypeLabel(activity.type)}
                    </span>
                    <time
                      className="act-time"
                      dateTime={activity.createdAt || undefined}
                    >
                      {formatRelativeTime(activity.createdAt)}
                    </time>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Activity;
