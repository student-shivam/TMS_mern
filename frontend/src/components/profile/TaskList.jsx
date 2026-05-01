import React, { useState } from "react";
import { Card, CardContent } from "../ui/Card";

export default function TaskList({ tasks }) {
  const [filter, setFilter] = useState("all");

  const filteredTasks = tasks.filter((t) => {
    if (filter === "pending") return t.status === "pending" || t.status === "in-progress";
    if (filter === "completed") return t.status === "completed";
    return true;
  });

  return (
    <div>
      <div className="actions" style={{ marginBottom: 16 }}>
        <button 
          className={`btn btn-sm ${filter === "all" ? "btn-primary" : "btn-outline"}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button 
          className={`btn btn-sm ${filter === "pending" ? "btn-primary" : "btn-outline"}`}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button 
          className={`btn btn-sm ${filter === "completed" ? "btn-primary" : "btn-outline"}`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      <div className="stack">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((t) => (
            <Card key={t._id}>
              <CardContent>
                <div className="item-row">
                  <div className="item-main">
                    <div className="item-title">{t.title}</div>
                    <div className="item-meta">
                      Due: {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : "No date"}
                    </div>
                  </div>
                  <span
                    className={`pill pill--${
                      t.status === "completed" ? "completed" : t.status === "in-progress" ? "progress" : "pending"
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="empty-state">
            <strong>No tasks found.</strong>
            <div style={{ marginTop: 6 }}>Try a different filter.</div>
          </div>
        )}
      </div>
    </div>
  );
}
