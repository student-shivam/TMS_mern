import { useMemo } from "react";

import { Card, CardContent } from "../ui/Card";
import Skeleton from "../ui/Skeleton";
import { getOverdueTasks } from "./taskAnalytics";

export default function OverdueAlerts({ tasks = [], loading = false, limit = 5 }) {
  const overdueTasks = useMemo(() => getOverdueTasks(tasks).slice(0, limit), [tasks, limit]);

  return (
    <Card className="dashboard-alerts-card">
      <CardContent>
        <h3 className="chart-title alert-title-header">Overdue Alerts</h3>
        <div className="alerts-list">
          {loading ? (
            <div className="stack">
              <Skeleton style={{ height: 40, width: "100%" }} />
              <Skeleton style={{ height: 40, width: "100%" }} />
            </div>
          ) : overdueTasks.length > 0 ? (
            overdueTasks.map((task) => (
              <div key={task._id} className="alert-item">
                <div className="alert-item-icon">!</div>
                <div className="alert-item-content">
                  <div className="alert-item-title">{task.title}</div>
                  <div className="alert-item-due">Due: {new Date(task.dueDate).toLocaleDateString()}</div>
                </div>
              </div>
            ))
          ) : (
            <div className="alert-empty">No overdue tasks! You're all caught up.</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

