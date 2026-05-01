import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProject } from "../services/projectsApi";
import { getTasks, createTask } from "../services/tasksApi";
import { toastError, toastSuccess } from "../utils/toast";
import { getErrorMessage } from "../utils/httpError";
import Loader from "../components/ui/Loader";
import { Button } from "../components/ui/Button";
import Input from "../components/ui/Input";
import TextArea from "../components/ui/TextArea";
import Select from "../components/ui/Select";
import StatusBadge from "../components/ui/StatusBadge";
import RequireRole from "../components/auth/RequireRole";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import PageHeader from "../components/layout/PageHeader";
import { socket } from "../services/socket";
import "../styles/project.css";

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);

  // New Task State
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [dueDate, setDueDate] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const [projData, taskData] = await Promise.all([
        getProject(id),
        getTasks({ projectId: id })
      ]);
      setProject(projData.project);
      setTasks(taskData.tasks);
      if (projData.project.teamMembers.length > 0) {
        setAssigneeId(projData.project.teamMembers[0]._id);
      }
    } catch (err) {
      toastError(getErrorMessage(err));
      navigate("/projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  useEffect(() => {
    const upsertTask = (incoming) => {
      const incomingProjectId = incoming.projectId?._id || incoming.projectId;
      if (incomingProjectId !== id) return;
      setTasks((prev) => {
        const exists = prev.some((t) => t._id === incoming._id);
        if (exists) return prev.map((t) => (t._id === incoming._id ? incoming : t));
        return [incoming, ...prev];
      });
    };

    socket.on("taskCreated", upsertTask);
    socket.on("taskUpdated", upsertTask);
    socket.on("task-updated", upsertTask); // backward compatible
    return () => {
      socket.off("taskCreated", upsertTask);
      socket.off("taskUpdated", upsertTask);
      socket.off("task-updated", upsertTask);
    };
  }, [id]);

  const handleAssignTask = async (e) => {
    e.preventDefault();
    if (!assigneeId) {
      toastError("Please select a team member");
      return;
    }
    setAssigning(true);
    try {
      await createTask({
        title: taskTitle,
        description: taskDesc,
        assignedTo: assigneeId,
        projectId: id,
        dueDate: dueDate ? new Date(dueDate).toISOString() : undefined
      });
      toastSuccess("Task assigned successfully!");
      setTaskTitle("");
      setTaskDesc("");
      setDueDate("");
      await loadData();
    } catch (err) {
      toastError(getErrorMessage(err));
    } finally {
      setAssigning(false);
    }
  };

  if (loading) return <div style={{ display: "grid", placeItems: "center", minHeight: "60vh" }}><Loader /></div>;
  if (!project) return <div>Project not found</div>;

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const inProgressTasks = tasks.filter((t) => t.status === "in-progress").length;
  const pendingTasks = tasks.filter((t) => t.status === "pending").length;

  return (
    <div className="stack project-details-page">
      <PageHeader
        className="project-details-header"
        title="Project Dashboard"
        subtitle="Manage tasks, team members, and progress in one place."
      >
        <Button variant="outline" onClick={() => navigate("/projects")} className="project-details-back">
          &larr; Back to Projects
        </Button>
      </PageHeader>

      <div className="project-summary">
        <div className="summary-card">
          <div className="summary-kicker">Tasks</div>
          <div className="summary-value">{totalTasks}</div>
          <div className="summary-meta">Total items</div>
        </div>
        <div className="summary-card summary-card--accent">
          <div className="summary-kicker">In Progress</div>
          <div className="summary-value">{inProgressTasks}</div>
          <div className="summary-meta">Currently active</div>
        </div>
        <div className="summary-card summary-card--success">
          <div className="summary-kicker">Completed</div>
          <div className="summary-value">{completedTasks}</div>
          <div className="summary-meta">Finished work</div>
        </div>
        <div className="summary-card">
          <div className="summary-kicker">Team</div>
          <div className="summary-value">{project.teamMembers.length}</div>
          <div className="summary-meta">Members</div>
        </div>
      </div>

      <div className="grid-two project-details-grid">
        <RequireRole role="admin">
          <Card className="project-panel">
            <CardHeader>
              <CardTitle>Assign Task</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAssignTask} className="form-grid project-taskForm">
                <div className="field">
                  <label htmlFor="taskTitle" className="label">Task Title</label>
                  <Input
                    id="taskTitle"
                    name="taskTitle"
                    required
                    placeholder="e.g. Fix navbar spacing"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="dueDate" className="label">Due Date</label>
                  <Input 
                    id="dueDate"
                    name="dueDate"
                    type="date" 
                    value={dueDate} 
                    onChange={(e) => setDueDate(e.target.value)} 
                  />
                  <div className="helper">Optional</div>
                </div>

                <div className="field span-2">
                  <label htmlFor="taskDesc" className="label">Description</label>
                  <TextArea
                    id="taskDesc"
                    name="taskDesc"
                    placeholder="Add a short, clear description of the work."
                    value={taskDesc}
                    onChange={(e) => setTaskDesc(e.target.value)}
                  />
                </div>

                <div className="field span-2">
                  <label htmlFor="assigneeId" className="label">Assign To</label>
                  <Select 
                    id="assigneeId"
                    name="assigneeId"
                    value={assigneeId} 
                    onChange={(e) => setAssigneeId(e.target.value)} 
                    required
                  >
                    {project.teamMembers.map((m) => (
                      <option key={m._id} value={m._id}>
                        {m.name} ({m.email})
                      </option>
                    ))}
                  </Select>
                </div>

                <div className="span-2">
                  <Button type="submit" disabled={assigning} className="btn-full">
                    {assigning ? "Assigning..." : "Assign Task"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </RequireRole>

        <Card className="project-panel">
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="stack project-members" style={{ gap: 10 }}>
              {project.teamMembers.map((m) => (
                <div key={m._id} className="project-memberRow">
                  <div className="project-avatar" aria-hidden="true">
                    {(m.name || "?")
                      .split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((p) => p[0]?.toUpperCase())
                      .join("")}
                  </div>
                  <div className="member-main project-memberMain">
                    <div className="member-name">{m.name}</div>
                    <div className="member-email">{m.email}</div>
                  </div>
                  <span className="pill pill--pending project-member__role">{m.role}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="stack" style={{ gap: 12 }}>
        <div className="project-details__sectionTitle">
          Tasks
          {pendingTasks ? <span className="project-details__hint">{pendingTasks} pending</span> : null}
        </div>
        <div className="task-list">
          {tasks.length ? (
            tasks.map((t) => {
              const due = t.dueDate ? new Date(t.dueDate) : null;
              return (
                <Card key={t._id} className="project-taskCard">
                  <CardContent>
                    <div className="item-row">
                      <div className="item-main">
                        <div className="item-title">{t.title}</div>
                        <div className="item-meta">
                          Assigned to: {t.assignedTo?.name || "Unassigned"}
                          {due ? ` · Due: ${due.toLocaleDateString()}` : ""}
                        </div>
                      </div>
                      <div className="project-taskRight">
                        <StatusBadge status={t.status} />
                      </div>
                    </div>
                    {Array.isArray(t.attachments) && t.attachments.length ? (
                      <div className="item-meta" style={{ marginTop: 8 }}>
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
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <div className="empty-state">
              <strong>No tasks yet.</strong>
              <div style={{ marginTop: 6 }}>Assign a task to get started.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

