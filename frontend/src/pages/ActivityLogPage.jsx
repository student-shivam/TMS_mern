import React, { useEffect, useState } from "react";
import { getActivityLogs } from "../services/activityLogsApi";
import { toastError } from "../utils/toast";
import { getErrorMessage } from "../utils/httpError";
import PageHeader from "../components/layout/PageHeader";
import Loader from "../components/ui/Loader";
import "../styles/activityLog.css";

export default function ActivityLogPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await getActivityLogs();
        setLogs(data.logs || []);
      } catch (err) {
        toastError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const getInitials = (name) => {
    return name?.split(" ").map(n => n[0]).join("").toUpperCase() || "?";
  };

  return (
    <div className="stack activity-page">
      <PageHeader 
        title="Activity Log" 
        subtitle="Real-time stream of all actions across your workspace."
      />

      {loading ? (
        <div style={{ display: "grid", placeItems: "center", minHeight: "40vh" }}>
          <Loader />
        </div>
      ) : (
        <div className="log-timeline-wrap">
          {logs.length > 0 ? (
            <div className="log-timeline">
              {logs.map((log) => (
                <div key={log._id} className="log-item">
                  <div className="log-header">
                    <div className="log-user-info">
                      <div className="log-avatar">{getInitials(log.user?.name)}</div>
                      <div>
                        <div className="log-user-name">{log.user?.name || "System"}</div>
                        <div className="log-time">{formatDate(log.timestamp)}</div>
                      </div>
                    </div>
                    <span className="pill pill--pending" style={{ fontSize: 10, height: "fit-content" }}>{log.user?.role}</span>
                  </div>
                  
                  <div className="log-content">
                    <span className="log-action-text">{log.action}</span>
                    {log.task ? (
                      <>
                        {" on "}
                        <span className="log-task-link">{log.task.title}</span>
                      </>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-logs">
              <h3>No activity yet</h3>
              <p className="helper">Start managing tasks to see history here.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
