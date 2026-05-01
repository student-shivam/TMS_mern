import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import Input from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import Select from "../components/ui/Select";
import PasswordInput from "../components/ui/PasswordInput";
import AuthShell from "../components/auth/AuthShell";
import { signup } from "../services/authApi";
import { useAuth } from "../state/auth/AuthContext";
import { getErrorMessage } from "../utils/httpError";
import { toastError, toastSuccess } from "../utils/toast";

export default function SignupPage() {
  const navigate = useNavigate();
  const { setSession } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("member");
  const [adminCode, setAdminCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (role === "admin" && !adminCode.trim()) {
      setError("Admin Code is required for admin signup.");
      return;
    }
    setLoading(true);
    try {
      const payload = { name, email, password, role };
      if (role === "admin") payload.adminCode = adminCode;
      const data = await signup(payload);
      setSession({ token: data.token, user: data.user });
      toastSuccess("Account created");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toastError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      footer={
        <p style={{ margin: 0, textAlign: "center" }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      }
    >
      <h2>Signup</h2>
      <p>Create a member account, or an admin account with the admin code.</p>

      <form onSubmit={onSubmit} className="auth-form">
        <div className="auth-field">
          <label htmlFor="name">Name</label>
          <Input
            id="name"
            name="name"
            className="auth-input"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>

        <div className="auth-field">
          <label htmlFor="email">Email</label>
          <Input
            id="email"
            name="email"
            className="auth-input"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div className="auth-field">
          <label htmlFor="password">Password</label>
          <PasswordInput
            id="password"
            name="password"
            className="auth-input"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min 8 characters"
          />
        </div>

        <div className="auth-field">
          <label htmlFor="role">Role</label>
          <Select 
            id="role"
            name="role"
            className="auth-input" 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="member">Member</option>
            <option value="admin">Admin</option>
          </Select>
          {role === "admin" ? (
            <div style={{ marginTop: 12 }}>
              <div className="auth-field">
                <label htmlFor="adminCode">Admin Code</label>
                <Input
                  id="adminCode"
                  name="adminCode"
                  className="auth-input"
                  value={adminCode}
                  onChange={(e) => setAdminCode(e.target.value)}
                  placeholder="Enter admin code"
                  required
                />
              </div>
              <div className="helper" style={{ color: "rgba(255,255,255,0.72)" }}>
                Use backend <code>ADMIN_SIGNUP_CODE</code> from <code>backend/.env</code>.
              </div>
            </div>
          ) : null}
        </div>

        {error ? <div className="alert-error">{error}</div> : null}

        <Button type="submit" className="btn-full" disabled={loading}>
          {loading ? "Creating..." : "Create account"}
        </Button>
      </form>
    </AuthShell>
  );
}

