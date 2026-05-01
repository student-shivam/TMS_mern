import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Input from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import PasswordInput from "../components/ui/PasswordInput";
import AuthShell from "../components/auth/AuthShell";
import { login } from "../services/authApi";
import { useAuth } from "../state/auth/AuthContext";
import { getErrorMessage } from "../utils/httpError";
import { toastError, toastSuccess } from "../utils/toast";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setSession, isAuthenticated } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectTo = location.state?.from || "/dashboard";

  useEffect(() => {
    if (isAuthenticated) navigate("/dashboard", { replace: true });
  }, [isAuthenticated, navigate]);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login({ email, password });
      setSession({ token: data.token, user: data.user });
      toastSuccess("Logged in");
      navigate(redirectTo, { replace: true });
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
          New here? <Link to="/signup">Create an account</Link>
        </p>
      }
    >
      <h2>Login</h2>
      <p>Use your email and password to continue.</p>

      <form onSubmit={onSubmit} className="auth-form">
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
            placeholder="••••••••"
          />
        </div>

        {error ? <div className="alert-error">{error}</div> : null}

        <Button type="submit" className="btn-full" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>
      </form>
    </AuthShell>
  );
}

