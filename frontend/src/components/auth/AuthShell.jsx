import { Link } from "react-router-dom";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="auth-shell">
      <div className="auth-bg" />

      <div className="auth-container">
        <section className="auth-card auth-card--narrow">
          <div className="auth-brandRow">
            <Link to="/" className="auth-brand" aria-label="Team Task Manager home">
              <div className="auth-badge">TM</div>
            </Link>
          </div>
          {children}
          {footer ? <div className="auth-footer">{footer}</div> : null}
        </section>
      </div>
    </div>
  );
}
