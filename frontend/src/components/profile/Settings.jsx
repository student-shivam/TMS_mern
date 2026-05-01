import React, { useState } from "react";
import Input from "../ui/Input";
import { Button } from "../ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { useAuth } from "../../state/auth/AuthContext";

export default function Settings({ onChangePassword, changing }) {
  const { logout } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    onChangePassword({ currentPassword, newPassword });
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="stack">
      <Card>
        <CardHeader>
          <CardTitle>Change Password</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="stack" style={{ gap: 14 }}>
            <div className="field">
              <label htmlFor="currentPassword" title="Current Password" className="label">Current Password</label>
              <Input
                id="currentPassword"
                name="currentPassword"
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="newPassword" title="New Password" className="label">New Password</label>
              <Input
                id="newPassword"
                name="newPassword"
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="confirmPassword" title="Confirm New Password" className="label">Confirm New Password</label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <Button type="submit" disabled={changing}>
              {changing ? "Updating..." : "Update Password"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="danger-card">
        <CardHeader>
          <CardTitle className="danger-title">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="helper" style={{ fontSize: 13 }}>
            Logout of your account or manage session settings.
          </p>
          <div style={{ marginTop: 12 }}>
            <Button variant="outline" className="danger-btn" onClick={logout}>
            Logout
          </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
