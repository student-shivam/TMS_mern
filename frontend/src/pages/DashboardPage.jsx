import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { Card, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import Skeleton from "../components/ui/Skeleton";
import { getTasks } from "../services/tasksApi";
import { getErrorMessage } from "../utils/httpError";
import { toastError } from "../utils/toast";
import { socket } from "../services/socket";
import PageHeader from "../components/layout/PageHeader";
import ProductivityStats from "../components/dashboard/ProductivityStats";
import WeeklyTaskCompletionChart from "../components/dashboard/WeeklyTaskCompletionChart";
import TaskStatusChart from "../components/dashboard/TaskStatusChart";
import OverdueAlerts from "../components/dashboard/OverdueAlerts";
import { getOnTimeCompletionRate, getTaskCounts } from "../components/dashboard/taskAnalytics";
import "../styles/dashboard.css";

function StatCard({ label, value, hint, tone = "slate" }) {
  const toneMap = {
    slate: "tone tone-slate",
    emerald: "tone tone-emerald",
    amber: "tone tone-amber",
    rose: "tone tone-rose"
  };
  return (
    <Card>
      <CardContent>
        <div className="stat">
          <div>
            <div className="stat__label">{label}</div>
            <div className="stat__value">{value}</div>
            {hint ? <div className="stat__hint">{hint}</div> : null}
          </div>
          <div className={toneMap[tone] || toneMap.slate} />
        </div>
      </CardContent>
    </Card>
  );
}

function StatSkeleton() {
  return (
    <Card>
      <CardContent>
        <div className="stat">
          <div style={{ display: "grid", gap: 10 }}>
            <Skeleton style={{ height: 14, width: 96 }} />
            <Skeleton style={{ height: 30, width: 56 }} />
            <Skeleton style={{ height: 12, width: 110 }} />
          </div>
          <Skeleton style={{ height: 40, width: 40, borderRadius: 14 }} />
        </div>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setError("");
    setLoading(true);
    try {
      const data = await getTasks();
      setTasks(data.tasks || []);
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toastError(msg);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    const upsert = (incoming) => {
      setTasks((prev) => {
        const exists = prev.some((t) => t._id === incoming._id);
        if (exists) return prev.map((t) => (t._id === incoming._id ? incoming : t));
        return [incoming, ...prev];
      });
    };

    socket.on("taskCreated", upsert);
    socket.on("taskUpdated", upsert);
    socket.on("task-updated", upsert); // backward compatible

    return () => {
      socket.off("taskCreated", upsert);
      socket.off("taskUpdated", upsert);
      socket.off("task-updated", upsert);
    };
  }, []);

  const { stats, onTimeCompletionRate } = useMemo(() => {
    return {
      stats: getTaskCounts(tasks),
      onTimeCompletionRate: getOnTimeCompletionRate(tasks),
    };
  }, [tasks]);

  return (
    <div className="stack">
      <PageHeader
        title="Dashboard"
        subtitle="Quick overview of your tasks"
        actions={
          <Button variant="outline" onClick={load} disabled={loading}>
            Refresh
          </Button>
        }
      />

      {error ? (
        <div className="alert-error">{error}</div>
      ) : null}

      <div className="stats-grid">
        {loading ? (
          <>
            <StatSkeleton />
            <StatSkeleton />
            <StatSkeleton />
            <StatSkeleton />
          </>
        ) : (
          <>
            <StatCard label="Total tasks" value={stats.total} hint="Across all projects" tone="slate" />
            <StatCard label="Completed" value={stats.completed} hint="Done and closed" tone="emerald" />
            <StatCard label="Open" value={stats.open} hint="Pending + in progress" tone="amber" />
            <StatCard label="Overdue" value={stats.overdue} hint="Past due date" tone="rose" />
          </>
        )}
      </div>

      <div className="dashboard-grid">
        <WeeklyTaskCompletionChart tasks={tasks} loading={loading} />

        <TaskStatusChart tasks={tasks} loading={loading} />

        {loading ? (
          <Card className="productivity-card">
            <CardContent>
              <Skeleton style={{ height: 18, width: 180 }} />
              <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
                <Skeleton style={{ height: 12, width: "100%" }} />
                <Skeleton style={{ height: 12, width: "100%" }} />
                <Skeleton style={{ height: 12, width: "100%" }} />
              </div>
            </CardContent>
          </Card>
        ) : (
          <ProductivityStats
            total={stats.total}
            completed={stats.completed}
            open={stats.open}
            overdue={stats.overdue}
            onTimeCompletionRate={onTimeCompletionRate}
          />
        )}

        <OverdueAlerts tasks={tasks} loading={loading} />
      </div>

      <Card>
        <CardContent>
          <div className="next-actions">
            <div>
              <div style={{ fontWeight: 800 }}>Next actions</div>
              <div className="helper" style={{ marginTop: 6 }}>
                Create a project, then start adding tasks
              </div>
            </div>
            <div className="actions">
              <Link to="/projects">
                <Button variant="outline">Go to Projects</Button>
              </Link>
              <Link to="/tasks">
                <Button>Go to Tasks</Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
