import * as React from "react";

function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

export default function PageHeader({ title, subtitle, actions = null, children = null, className = "" }) {
  return (
    <div className={cx("page-header", className)}>
      <div className="page-header__lead">
        {children}
        <h1 className="page-title">{title}</h1>
        {subtitle ? <p className="page-subtitle">{subtitle}</p> : null}
      </div>
      {actions ? <div className="page-header__actions">{actions}</div> : null}
    </div>
  );
}

