import React, { useEffect, useState, useMemo } from "react";
import { useAuth } from "../state/auth/AuthContext";
import { updateProfile, changePassword, uploadAvatar } from "../services/authApi";
import { getTasks } from "../services/tasksApi";
import { toastError, toastSuccess } from "../utils/toast";
import { getErrorMessage } from "../utils/httpError";
import ProfileCard from "../components/profile/ProfileCard";
import TaskList from "../components/profile/TaskList";
import Settings from "../components/profile/Settings";
import Loader from "../components/ui/Loader";
import Input from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import PageHeader from "../components/layout/PageHeader";
import "../styles/profile.css";

export default function ProfilePage() {
  const { user, token, setSession } = useAuth();
  const [activeTab, setActiveTab] = useState("info");
  const [tasks, setTasks] = useState([]);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [changingPwd, setChangingPwd] = useState(false);

  // Profile Edit State
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  useEffect(() => {
    if (activeTab === "tasks") {
      fetchUserTasks();
    }
  }, [activeTab]);

  const fetchUserTasks = async () => {
    setLoadingTasks(true);
    try {
      const data = await getTasks(); // Assuming backend filters by user context or we pass id
      // Filter tasks where assignedTo matches current user id
      const userTasks = data.tasks.filter(t => t.assignedTo?._id === user?.id || t.assignedTo === user?.id);
      setTasks(userTasks);
    } catch (err) {
      toastError("Failed to fetch tasks");
    } finally {
      setLoadingTasks(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const res = await updateProfile({ name, email });
      setSession({ token, user: res.user });
      toastSuccess("Profile updated successfully");
    } catch (err) {
      toastError(getErrorMessage(err));
    } finally {
      setUpdating(false);
    }
  };

  const handleAvatarUpload = async (formData) => {
    setUploading(true);
    try {
      const res = await uploadAvatar(formData);
      setSession({ token, user: res.user });
      toastSuccess("Avatar updated!");
    } catch (err) {
      toastError(getErrorMessage(err));
    } finally {
      setUploading(false);
    }
  };

  const handleChangePassword = async (payload) => {
    setChangingPwd(true);
    try {
      await changePassword(payload);
      toastSuccess("Password changed!");
    } catch (err) {
      toastError(getErrorMessage(err));
    } finally {
      setChangingPwd(false);
    }
  };

  const activityStats = useMemo(() => {
    const completed = tasks.filter(t => t.status === "completed").length;
    const pending = tasks.filter(t => t.status !== "completed").length;
    return { completed, pending };
  }, [tasks]);

  return (
    <div className="stack profile-page">
      <PageHeader title="My Profile" subtitle="Manage your account and preferences" />

      <ProfileCard 
        user={user} 
        onAvatarUpload={handleAvatarUpload} 
        uploading={uploading} 
      />

      <div className="profile-tabs">
        <button 
          className={`tab-btn ${activeTab === "info" ? "active" : ""}`}
          onClick={() => setActiveTab("info")}
        >
          Profile Info
        </button>
        <button 
          className={`tab-btn ${activeTab === "tasks" ? "active" : ""}`}
          onClick={() => setActiveTab("tasks")}
        >
          My Tasks
        </button>
        <button 
          className={`tab-btn ${activeTab === "settings" ? "active" : ""}`}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "info" && (
          <div className="stack">
            <div className="activity-summary">
              <div className="activity-stat">
                <span className="stat-value">{activityStats.completed}</span>
                <span className="stat-label">Tasks Completed</span>
              </div>
              <div className="activity-stat">
                <span className="stat-value">{activityStats.pending}</span>
                <span className="stat-label">Tasks Pending</span>
              </div>
            </div>
            <div className="card">
              <div className="card-content">
                <h3 style={{ margin: "0 0 1.5rem 0" }}>Personal Information</h3>
                <form onSubmit={handleUpdateProfile} className="info-grid">
                  <div className="field">
                    <label htmlFor="name" className="label">Full Name</label>
                    <Input 
                      id="name"
                      name="name"
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      required 
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="email" className="label">Email Address</label>
                    <Input 
                      id="email"
                      name="email"
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      required 
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="role" className="label">Role</label>
                    <Input id="role" name="role" value={user?.role} disabled />
                  </div>
                  <div style={{ gridColumn: "1 / -1", marginTop: "1rem" }}>
                    <Button type="submit" disabled={updating}>
                      {updating ? "Saving..." : "Save Changes"}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {activeTab === "tasks" && (
          loadingTasks ? (
            <div style={{ display: "grid", placeItems: "center", padding: "3rem" }}>
              <Loader />
            </div>
          ) : (
            <TaskList tasks={tasks} />
          )
        )}

        {activeTab === "settings" && (
          <Settings 
            onChangePassword={handleChangePassword} 
            changing={changingPwd} 
          />
        )}
      </div>
    </div>
  );
}
