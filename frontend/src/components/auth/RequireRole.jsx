import { Navigate } from "react-router-dom";
import { useAuth } from "../../state/auth/AuthContext";

export default function RequireRole({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return null;
  return children;
}

