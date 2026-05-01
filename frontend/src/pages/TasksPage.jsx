import { useEffect, useMemo, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import Input from "../components/ui/Input";
import TextArea from "../components/ui/TextArea";
import Select from "../components/ui/Select";
import Skeleton from "../components/ui/Skeleton";
import { createTask, getTasks, updateTaskStatus, uploadTaskFile } from "../services/tasksApi";
import { getProjects } from "../services/projectsApi";
import { getErrorMessage } from "../utils/httpError";
import { useAuth } from "../state/auth/AuthContext";
import { toastError, toastSuccess } from "../utils/toast";
import { socket } from "../services/socket";
import Loader from "../components/ui/Loader";
import StatusBadge from "../components/ui/StatusBadge";
import TaskTimeline from "../components/TaskTimeline";
import PageHeader from "../components/layout/PageHeader";
import "../styles/tasks.css";

function StatusPill({ status }) {
  const cls =
    status === "completed"
      ? "pill pill--completed"
      : status === "in-progress"
        ? "pill pill--progress"
        : "pill pill--pending";
  const label = status === "in-progress" ? "In progress" : status === "pending" ? "Pending" : "Completed";
  return <span className={cls}>{label}</span>;
}

function TaskSkeleton() {
  return (
    <Card>
      <CardContent>
        <div className="task-top">
          <div style={{ display: "grid", gap: 10, width: "100%" }}>
            <Skeleton style={{ height: 16, width: 220 }} />
            <Skeleton style={{ height: 14, width: "100%" }} />
            <Skeleton style={{ height: 12, width: 280 }} />
          </div>
          <Skeleton style={{ height: 22, width: 110, borderRadius: 10 }} />
        </div>
        <div style={{ marginTop: 14 }}>
          <Skeleton style={{ height: 40, width: 220, borderRadius: 12 }} />
        </div>
      </CardContent>
    </Card>
  );
}

export default function TasksPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingTaskId, setUpdatingTaskId] = useState(null);
  const [showTimelineTaskId, setShowTimelineTaskId] = useState(null);
  const [fileByTaskId, setFileByTaskId] = useState({});
  const [uploadingTaskId, setUploadingTaskId] = useState("");
  const [error, setError] = useState("");
  const isAdmin = user?.role === "admin";

  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [status, setStatus] = useState("pending");
  const [dueDate, setDueDate] = useState("");

  const [view, setView] = useState(isAdmin ? "all" : "my");
  const [query, setQuery] = useState("");
  const [filterProjectId, setFilterProjectId] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const selectedProject = useMemo(() => projects.find((p) => p._id === projectId), [projects, projectId]);
  const memberOptions = selectedProject?.teamMembers || [];

  useEffect(() => {
    setView((prev) => {
      if (prev === "all" && !isAdmin) return "my";
      return prev || (isAdmin ? "all" : "my");
    });
  }, [isAdmin]);

  async function load() {
    setError("");
    setLoading(true);
    try {
      const [projectsData, tasksData] = await Promise.all([getProjects(), getTasks()]);
      setProjects(projectsData.projects || []);
      setTasks(tasksData.tasks || []);
      if (!projectId && (projectsData.projects || []).length) setProjectId(projectsData.projects[0]._id);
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
    if (!isAdmin && user?.id) {
      setAssignedTo(user.id);
    }
  }, [isAdmin, user]);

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
  }, [projectId]);

  useEffect(() => {
    if (projectId && memberOptions.length && !assignedTo) {
      setAssignedTo(memberOptions[0]._id);
    }
  }, [projectId, memberOptions, assignedTo]);

  async function onCreateTask(e) {
    e.preventDefault();
    setError("");
    setCreating(true);
    try {
      await createTask({
        title,
        description,
        projectId,
        assignedTo,
        status,
        dueDate: dueDate ? new Date(dueDate).toISOString() : undefined
      });
      setTitle("");
      setDescription("");
      setStatus("pending");
      setDueDate("");
      toastSuccess("Task created");
      await load();
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toastError(msg);
    } finally {
      setCreating(false);
    }
  }

  async function onUpdateStatus(taskId, nextStatus) {
    setError("");
    setUpdatingTaskId(taskId);
    try {
      await updateTaskStatus(taskId, { status: nextStatus });
      toastSuccess("Status updated");
      await load();
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toastError(msg);
    } finally {
      setUpdatingTaskId(null);
    }
  }

  async function onUploadAttachment(taskId) {
    const file = fileByTaskId[taskId];
    if (!file) return;
    setError("");
    setUploadingTaskId(taskId);
    try {
      const res = await uploadTaskFile({ taskId, file });
      setTasks((prev) => prev.map((t) => (t._id === taskId ? res.task : t)));
      setFileByTaskId((prev) => {
        const next = { ...prev };
        delete next[taskId];
        return next;
      });
      toastSuccess("File uploaded");
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toastError(msg);
    } finally {
      setUploadingTaskId("");
    }
  }

  const baseTasks = useMemo(() => {
    const myId = user?.id;
    return view === "my" ? tasks.filter((t) => t.assignedTo?._id === myId) : tasks;
  }, [tasks, user?.id, view]);

  const visibleTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return baseTasks.filter((t) => {
      if (filterProjectId) {
        const tid = t.projectId?._id || t.projectId;
        if (tid !== filterProjectId) return false;
      }
      if (filterStatus !== "all" && t.status !== filterStatus) return false;
      if (q) {
        const hay = `${t.title || ""} ${t.description || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [baseTasks, filterProjectId, filterStatus, query]);

  const summary = useMemo(() => {
    const now = Date.now();
    const total = baseTasks.length;
    const completed = baseTasks.filter((t) => t.status === "completed").length;
    const inProgress = baseTasks.filter((t) => t.status === "in-progress").length;
    const overdue = baseTasks.filter((t) => {
      const due = t.dueDate ? new Date(t.dueDate).getTime() : 0;
      return Boolean(due && due < now && t.status !== "completed");
    }).length;
    return { total, completed, inProgress, overdue };
  }, [baseTasks]);

  return (
    <div className="stack tasks-page">
      <PageHeader
        className="tasks-header"
        title={isAdmin ? "Tasks Console" : "My Tasks"}
        subtitle={isAdmin ? "Create, track, and update tasks across projects." : "Track your assigned tasks and update progress."}
        actions={
          <Button variant="outline" onClick={load} disabled={loading} className="tasks-refresh">
            Refresh
          </Button>
        }
      />

      {error ? <div className="alert-error">{error}</div> : null}

      <div className="tasks-summary">
        <div className="tasks-metric">
          <div className="tasks-metric__label">{view === "my" ? "My tasks" : "All tasks"}</div>
          <div className="tasks-metric__value">{summary.total}</div>
          <div className="tasks-metric__hint">Total</div>
        </div>
        <div className="tasks-metric tasks-metric--accent">
          <div className="tasks-metric__label">In progress</div>
          <div className="tasks-metric__value">{summary.inProgress}</div>
          <div className="tasks-metric__hint">Active</div>
        </div>
        <div className="tasks-metric tasks-metric--success">
          <div className="tasks-metric__label">Completed</div>
          <div className="tasks-metric__value">{summary.completed}</div>
          <div className="tasks-metric__hint">Done</div>
        </div>
        <div className="tasks-metric tasks-metric--danger">
          <div className="tasks-metric__label">Overdue</div>
          <div className="tasks-metric__value">{summary.overdue}</div>
          <div className="tasks-metric__hint">Needs attention</div>
        </div>
      </div>

      <div className="tasks-controls">
        {isAdmin ? (
          <div className="tasks-viewToggle" role="tablist" aria-label="Task view">
            <button
              type="button"
              className={view === "all" ? "tasks-tab tasks-tab--active" : "tasks-tab"}
              onClick={() => setView("all")}
            >
              All tasks
            </button>
            <button
              type="button"
              className={view === "my" ? "tasks-tab tasks-tab--active" : "tasks-tab"}
              onClick={() => setView("my")}
            >
              My tasks
            </button>
          </div>
        ) : null}

        <div className="tasks-filters">
          <div className="tasks-search">
            <label htmlFor="tasks-query" className="visually-hidden" style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", border: 0 }}>Search tasks</label>
            <Input 
              id="tasks-query"
              name="query"
              value={query} 
              onChange={(e) => setQuery(e.target.value)} 
              placeholder="Search tasks..." 
            />
          </div>

          <label htmlFor="filter-project" className="visually-hidden" style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", border: 0 }}>Filter by project</label>
          <Select 
            id="filter-project"
            name="filterProjectId"
            value={filterProjectId} 
            onChange={(e) => setFilterProjectId(e.target.value)}
          >
            <option value="">All projects</option>
            {projects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.title}
              </option>
            ))}
          </Select>

          <label htmlFor="filter-status" className="visually-hidden" style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", border: 0 }}>Filter by status</label>
          <Select 
            id="filter-status"
            name="filterStatus"
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </Select>
        </div>
      </div>

      <Card className="tasks-createCard">
        <CardHeader>
          <CardTitle>Create Task</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onCreateTask} className="form-grid tasks-form">
            <div className="field span-2">
                <label htmlFor="task-title" className="label">Title</label>
                <Input
                  id="task-title"
                  name="title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Update dashboard UI"
                />
              </div>

              <div className="field span-2">
                <label htmlFor="task-desc" className="label">Description</label>
                <TextArea
                  id="task-desc"
                  name="description"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Task details..."
                />
              </div>

              <div className="field">
                <label htmlFor="task-project" className="label">Project</label>
                <Select id="task-project" name="projectId" value={projectId} onChange={(e) => setProjectId(e.target.value)} required>
                  {projects.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.title}
                    </option>
                  ))}
                </Select>
              </div>

              {isAdmin ? (
              <div className="field">
                <label htmlFor="task-assignee" className="label">Assign To</label>
                <Select id="task-assignee" name="assignedTo" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} required>
                  {memberOptions.map((m) => (
                    <option key={m._id} value={m._id}>
                      {m.name} ({m.role})
                    </option>
                  ))}
                </Select>
              </div>
            ) : null}

              <div className="field">
                <label htmlFor="task-dueDate" className="label">Due Date</label>
                <Input id="task-dueDate" name="dueDate" type="datetime-local" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </div>

              <div className="span-2">
                <Button type="submit" disabled={creating || !projects.length} className="btn-full">
                  {creating ? "Creating..." : projects.length ? "Create task" : "Create a project first"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

      {loading ? (
        <div className="stack" style={{ gap: 14 }}>
          {Array.from({ length: 4 }).map((_, idx) => (
            <TaskSkeleton key={idx} />
          ))}
        </div>
      ) : (
        <div className="task-list">
          {visibleTasks.map((t) => {
            const canUpdate = user?.role === "admin" || t.assignedTo?._id === user?.id;
            const due = t.dueDate ? new Date(t.dueDate) : null;
            const isOverdue = due && due.getTime() < Date.now() && t.status !== "completed";

            return (
              <Card key={t._id} className="tasks-taskCard">
                <CardContent>
                  <div className="task-top">
                    <div className="task-main">
                      <div className="task-title-row">
                        <div className="task-title">{t.title}</div>
                        <StatusPill status={t.status} />
                        {isOverdue ? <span className="pill pill--overdue">overdue</span> : null}
                      </div>
                      {t.description ? <div className="task-desc">{t.description}</div> : null}
                      <div className="task-meta">
                        Project: {t.projectId?.title || "—"} · Assigned to: {t.assignedTo?.name || "—"}
                        {due ? ` · Due: ${due.toLocaleString()}` : ""}
                      </div>
                      {Array.isArray(t.attachments) && t.attachments.length ? (
                        <div className="task-meta" style={{ marginTop: 6 }}>
                          Attachments:{" "}
                          {t.attachments.map((url, idx) => (
                            <span key={url}>
                              <a href={url} target="_blank" rel="noreferrer">
                                File {idx + 1}
                              </a>
                              {idx < t.attachments.length - 1 ? " · " : ""}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                    <code className="id-pill">{t._id}</code>
                  </div>

                  <div className="task-actions" style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <StatusBadge 
                        status={t.status} 
                        loading={updatingTaskId === t._id} 
                      />
                      {canUpdate && (
                        <Select
                          id={`status-selector-${t._id}`}
                          name="status"
                          style={{ width: "auto", padding: "4px 8px", fontSize: 13 }}
                          value={t.status}
                          onChange={(e) => onUpdateStatus(t._id, e.target.value)}
                          disabled={updatingTaskId === t._id}
                        >
                          <option value="pending" disabled>Set Pending</option>
                          <option value="in-progress">Set In Progress</option>
                          <option value="completed">Set Completed</option>
                        </Select>
                      )}
                    </div>
                    {!canUpdate ? <div className="helper" style={{ marginTop: 4 }}>No permission to update</div> : null}
                  </div>

                  {canUpdate ? (
                    <div className="task-actions" style={{ marginTop: 10 }}>
                      <label htmlFor={`file-${t._id}`} className="visually-hidden" style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", border: 0 }}>Upload attachment</label>
                      <input
                        id={`file-${t._id}`}
                        name="attachment"
                        type="file"
                        className="input"
                        accept="image/*,application/pdf"
                        onChange={(e) => {
                          const f = e.target.files?.[0] || null;
                          setFileByTaskId((prev) => ({ ...prev, [t._id]: f }));
                        }}
                        disabled={uploadingTaskId === t._id}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onUploadAttachment(t._id)}
                        disabled={uploadingTaskId === t._id || !fileByTaskId[t._id]}
                      >
                        {uploadingTaskId === t._id ? "Uploading..." : "Upload"}
                      </Button>
                    </div>
                  ) : null}

                  <div style={{ marginTop: 16, borderTop: "1px solid var(--border-color)", paddingTop: 12 }}>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setShowTimelineTaskId(showTimelineTaskId === t._id ? null : t._id)}
                    >
                      {showTimelineTaskId === t._id ? "Hide History" : "View History"}
                    </Button>
                    
                    {showTimelineTaskId === t._id && (
                      <div style={{ marginTop: 12 }}>
                        <TaskTimeline taskId={t._id} />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
          {!visibleTasks.length ? (
            <div className="empty-state">
              <strong>No tasks found.</strong>
              <div style={{ marginTop: 6 }}>Try changing filters or create a new task.</div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

