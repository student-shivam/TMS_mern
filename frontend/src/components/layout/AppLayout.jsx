import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../state/auth/AuthContext";
import ThemeToggle from "../ThemeToggle";
import { Button } from "../ui/Button";
import NotificationsBell from "./NotificationsBell";

const BRAND_LOGO_URL =
  "https://tse4.mm.bing.net/th/id/OIP.rm3dX-GEwSiYgFx9LxzfUAAAAA?pid=Api&P=0&h=180";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => ["nav-link", isActive ? "active" : ""].filter(Boolean).join(" ")}
    >
      {children}
    </NavLink>
  );
}

function IconHamburger({ className = "" }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 5H17M3 10H17M3 15H17"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconClose({ className = "" }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 5L15 15M15 5L5 15"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconUser({ className = "" }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 10.5C12.0711 10.5 13.75 8.82107 13.75 6.75C13.75 4.67893 12.0711 3 10 3C7.92893 3 6.25 4.67893 6.25 6.75C6.25 8.82107 7.92893 10.5 10 10.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M3.5 17C4.8 14.6 7.2 13.4 10 13.4C12.8 13.4 15.2 14.6 16.5 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
  const avatarSrc = user?.avatarUrl
    ? user.avatarUrl.startsWith("http")
      ? user.avatarUrl
      : import.meta.env.DEV && user.avatarUrl.startsWith("/uploads/")
        ? user.avatarUrl
        : `${apiUrl}${user.avatarUrl}`
    : null;

  function doLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div>
      <header className="nav-wrap">
        <div className="container">
          <div className="nav-shell">
            <div className="nav-inner">
              <div className="nav-row">
                <img src={BRAND_LOGO_URL} alt="Brand" className="brand-logo" />

                <nav className="nav-menu" aria-label="Main navigation">
                  <NavItem to="/dashboard">Dashboard</NavItem>
                  <NavItem to="/projects">Projects</NavItem>
                  <NavItem to="/tasks">Tasks</NavItem>
                  <NavItem to="/calendar">Calendar</NavItem>
                  <NavItem to="/activity-log">Activity Log</NavItem>
                </nav>

                <div className="nav-actions">
                  <ThemeToggle />
                  <NotificationsBell />

                  <div style={{ position: "relative" }}>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setProfileOpen((v) => !v)}
                      aria-label="Open profile menu"
                    >
                      {avatarSrc ? <img src={avatarSrc} alt="" className="nav-avatar" /> : <IconUser />}
                    </button>

                    {profileOpen ? (
                      <div
                        style={{
                          position: "absolute",
                          right: 0,
                          top: "calc(100% + 10px)",
                          width: 260
                        }}
                        className="card"
                        onMouseLeave={() => setProfileOpen(false)}
                      >
                        <div className="card-content">
                          <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 4 }}>{user?.name}</div>
                          <div className="divider" style={{ margin: "10px 0" }} />
                          <button 
                            type="button" 
                            className="btn btn-outline btn-full" 
                            style={{ marginBottom: "0.5rem" }}
                            onClick={() => {
                              setProfileOpen(false);
                              navigate("/profile");
                            }}
                          >
                            My Profile
                          </button>
                          <button type="button" className="btn btn-outline btn-full" onClick={doLogout}>
                            Logout
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    className="icon-btn mobile-only"
                    onClick={() => setMobileOpen(true)}
                    aria-label="Open menu"
                  >
                    <IconHamburger />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div className="drawer">
          <button className="drawer-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close menu" />
          <div className="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="drawer-header">
              <img src={BRAND_LOGO_URL} alt="Brand" className="brand-logo" />
              <button type="button" className="icon-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <IconClose />
              </button>
            </div>
            <div className="drawer-body">
              <div className="helper" style={{ fontWeight: 800, letterSpacing: 0.2 }}>
                Menu
              </div>
              <div className="drawer-menu">
                <NavLink
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => ["drawer-link", isActive ? "active" : ""].filter(Boolean).join(" ")}
                >
                  Dashboard
                </NavLink>
                <NavLink
                  to="/projects"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => ["drawer-link", isActive ? "active" : ""].filter(Boolean).join(" ")}
                >
                  Projects
                </NavLink>
                <NavLink
                  to="/tasks"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => ["drawer-link", isActive ? "active" : ""].filter(Boolean).join(" ")}
                >
                  Tasks
                </NavLink>
                <NavLink
                  to="/calendar"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => ["drawer-link", isActive ? "active" : ""].filter(Boolean).join(" ")}
                >
                  Calendar
                </NavLink>
                <NavLink
                  to="/activity-log"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => ["drawer-link", isActive ? "active" : ""].filter(Boolean).join(" ")}
                >
                  Activity Log
                </NavLink>
              </div>

              <div className="divider" />

              <ThemeToggle withLabel />

              <Button
                className="btn-full"
                onClick={() => {
                  setMobileOpen(false);
                  doLogout();
                }}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <main className="page">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="container footer">
        &copy; 2026 Team Task Manager. Developed by Ravindra.
      </footer>
    </div>
  );
}
