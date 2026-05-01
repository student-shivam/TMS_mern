import React, { useState } from "react";
import Input from "./ui/Input";
import TextArea from "./ui/TextArea";
import { Button } from "./ui/Button";

export default function CreateProjectModal({ isOpen, onClose, onCreate, loading }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [membersRaw, setMembersRaw] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const teamMembers = membersRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    onCreate({ title, description, teamMembers });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Create New Project</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="stack">
          <div className="field">
            <label htmlFor="new-project-title" className="label">Project Title</label>
            <Input
              id="new-project-title"
              name="title"
              required
              placeholder="e.g. Mobile App Redesign"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="new-project-desc" className="label">Description</label>
            <TextArea
              id="new-project-desc"
              name="description"
              rows={3}
              placeholder="What is this project about?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="new-project-members" className="label">Team Members (Comma separated emails/IDs)</label>
            <Input
              id="new-project-members"
              name="members"
              placeholder="user1@gmail.com, user2@gmail.com"
              value={membersRaw}
              onChange={(e) => setMembersRaw(e.target.value)}
            />
          </div>
          <div className="modal-actions">
            <Button type="button" variant="outline" onClick={onClose} className="modal-actions__btn">
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="modal-actions__btn">
              {loading ? "Creating..." : "Create Project"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
