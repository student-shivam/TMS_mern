import React from "react";
import "../../styles/status.css";

/**
 * @param {object} props
 * @param {string} props.status - "pending" | "in-progress" | "completed"
 * @param {boolean} props.loading - is status being updated
 * @param {function} props.onClick - optional click handler
 */
export default function StatusBadge({ status, loading, onClick }) {
  const displayStatus = status === "in-progress" ? "In Progress" : status;

  return (
    <div 
      className={`status-badge status-badge--${status} ${loading ? "is-updating" : ""}`}
      onClick={!loading ? onClick : undefined}
    >
      {loading && <div className="status-loading-spinner" />}
      {displayStatus}
    </div>
  );
}
