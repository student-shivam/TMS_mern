import React from "react";

export default function ProjectCard({ project, onViewDetails }) {
  const { title, description, teamMembers, createdAt } = project;
  const dateStr = new Date(createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  return (
    <div className="project-card">
      <div className="project-card-header">
        <h3 className="project-card-title">{title}</h3>
        <span className="project-card-date">{dateStr}</span>
      </div>
      <p className="project-card-description">{description || "No description provided."}</p>
      <div className="project-card-footer">
        <div className="member-count">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          {teamMembers?.length || 0} Members
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => onViewDetails(project._id)}>
          View Details
        </button>
      </div>
    </div>
  );
}
