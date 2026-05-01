import React, { useEffect, useRef, useState } from "react";

export default function ProfileCard({ user, onAvatarUpload, uploading }) {
  const fileInputRef = useRef(null);
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
  const [previewUrl, setPreviewUrl] = useState("");

  const handleFileChange = (e) => {
    if (uploading) return;
    const file = e.target.files[0];
    if (file) {
      const nextPreview = URL.createObjectURL(file);
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return nextPreview;
      });
      const formData = new FormData();
      formData.append("avatar", file);
      onAvatarUpload(formData);
    }
  };

  const getInitials = (name) => {
    return name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase() || "?";
  };

  const avatarSrc = user?.avatarUrl
    ? user.avatarUrl.startsWith("http")
      ? user.avatarUrl
      : import.meta.env.DEV && user.avatarUrl.startsWith("/uploads/")
        ? user.avatarUrl
        : `${apiUrl}${user.avatarUrl}`
    : null;

  useEffect(() => {
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return "";
    });
  }, [user?.avatarUrl]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const effectiveAvatarSrc = previewUrl || avatarSrc;

  return (
    <div className="profile-card-top">
      <div className="avatar-container">
        {effectiveAvatarSrc ? (
          <img src={effectiveAvatarSrc} alt={user?.name} className="profile-avatar" />
        ) : (
          <div className="avatar-initials">{getInitials(user?.name)}</div>
        )}
        <label
          htmlFor="avatar-input"
          className="avatar-upload-btn"
          title={uploading ? "Uploading..." : "Upload New Avatar"}
          aria-disabled={uploading ? "true" : "false"}
        >
          <input
            id="avatar-input"
            name="avatar"
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: "none" }}
            accept="image/*"
            disabled={uploading}
          />
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        </label>
      </div>
      <div className="profile-summary">
        <h2>{user?.name}</h2>
        <p>{user?.email}</p>
        <div style={{ marginTop: "0.5rem" }}>
          <span className="pill pill--progress" style={{ textTransform: "capitalize" }}>
            {user?.role}
          </span>
        </div>
      </div>
    </div>
  );
}
