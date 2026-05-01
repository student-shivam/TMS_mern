import React, { useEffect, useState } from "react";
import API from "../services/apiClient";
import Loader from "./ui/Loader";
import "../styles/taskTimeline.css";

export default function TaskTimeline({ taskId }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        const { data } = await API.get(`/tasks/${taskId}/timeline`);
        setLogs(data.logs || []);
      } catch (err) {
        console.error("Failed to fetch timeline:", err);
      } finally {
        setLoading(false);
      }
    };
    if (taskId) fetchTimeline();
  }, [taskId]);

  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const getRelativeTime = (dateStr) => {
    const now = new Date();
    const past = new Date(dateStr);
    const diffMs = now - past;
    const diffMin = Math.floor(diffMs / 60000);
    const diffHrs = Math.floor(diffMin / 60);
    const diffDays = Math.floor(diffHrs / 24);

    if (diffMin < 1) return "Just now";
    if (diffMin < 60) return `${diffMin}m ago`;
    if (diffHrs < 24) return `${diffHrs}h ago`;
    return `${diffDays}d ago`;
  };

  if (loading) return <div style={{ padding: 20 }}><Loader /></div>;

  return (
    <div className="timeline-container">
      <div className="timeline-line" />
      <div className="timeline-list">
        {logs.length > 0 ? (
          logs.map((log) => {
            const isStatusChange = log.action.toLowerCase().includes("status");
            const isCompleted = log.action.toLowerCase().includes("completed");
            
            return (
              <div 
                key={log._id} 
                className={`timeline-item ${isStatusChange ? "timeline-item--status" : ""} ${isCompleted ? "timeline-item--completed" : ""}`}
              >
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-action">{log.action}</div>
                  <div className="timeline-user">by <strong>{log.user?.name || "System"}</strong></div>
                  <div className="timeline-time" title={formatTime(log.timestamp)}>
                    {getRelativeTime(log.timestamp)}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="timeline-empty">No activity recorded yet for this task.</div>
        )}
      </div>
    </div>
  );
}
