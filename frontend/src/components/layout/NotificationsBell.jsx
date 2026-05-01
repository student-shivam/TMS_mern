import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { socket } from "../../services/socket";
import { listNotifications, markAllNotificationsRead, markNotificationRead } from "../../services/notificationsApi";
import { toastError } from "../../utils/toast";

function IconBell({ className = "" }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.9 22 12 22Z"
        fill="currentColor"
      />
      <path
        d="M18 16V11C18 7.93 16.36 5.36 13.5 4.68V4C13.5 3.17 12.83 2.5 12 2.5C11.17 2.5 10.5 3.17 10.5 4V4.68C7.64 5.36 6 7.93 6 11V16L4.5 17.5V18.5H19.5V17.5L18 16Z"
        fill="currentColor"
      />
    </svg>
  );
}

function formatStamp(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString();
}

export default function NotificationsBell() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const hasUnread = unreadCount > 0;
  const badgeText = useMemo(() => (unreadCount > 99 ? "99+" : String(unreadCount)), [unreadCount]);

  async function refresh() {
    setLoading(true);
    try {
      const data = await listNotifications({ limit: 20 });
      setNotifications(Array.isArray(data.notifications) ? data.notifications : []);
      setUnreadCount(Number.isFinite(data.unreadCount) ? data.unreadCount : 0);
    } catch (err) {
      toastError(err?.response?.data?.message || "Failed to load notifications");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    const onCreated = (n) => {
      if (!n?._id) return;
      setNotifications((prev) => {
        const next = [n, ...prev.filter((x) => x?._id !== n._id)];
        return next.slice(0, 20);
      });
      if (!n.readAt) setUnreadCount((c) => c + 1);
    };

    socket.on("notificationCreated", onCreated);
    return () => socket.off("notificationCreated", onCreated);
  }, []);

  async function onClickNotification(n) {
    setOpen(false);
    if (n?._id && !n.readAt) {
      setNotifications((prev) => prev.map((x) => (x?._id === n._id ? { ...x, readAt: new Date().toISOString() } : x)));
      setUnreadCount((c) => Math.max(0, c - 1));
      try {
        await markNotificationRead(n._id);
      } catch {
        // ignore - next refresh will reconcile
      }
    }
    navigate("/tasks");
  }

  async function onMarkAllRead() {
    setNotifications((prev) => prev.map((x) => (x?.readAt ? x : { ...x, readAt: new Date().toISOString() })));
    setUnreadCount(0);
    try {
      await markAllNotificationsRead();
    } catch {
      // ignore - next refresh will reconcile
    }
  }

  return (
    <div className="notif-wrap">
      <button
        type="button"
        className="icon-btn"
        onClick={() => {
          setOpen((v) => !v);
          if (!open) refresh();
        }}
        aria-label="Open notifications"
      >
        <IconBell />
        {hasUnread ? <span className="notif-badge">{badgeText}</span> : null}
      </button>

      {open ? (
        <div className="notif-dropdown card" onMouseLeave={() => setOpen(false)}>
          <div className="card-content">
            <div className="notif-header">
              <div style={{ fontWeight: 800 }}>Notifications</div>
              <div className="notif-actions">
                {hasUnread ? (
                  <button type="button" className="link-btn" onClick={onMarkAllRead}>
                    Mark all read
                  </button>
                ) : null}
              </div>
            </div>

            <div className="divider" style={{ margin: "10px 0" }} />

            {loading ? (
              <div className="helper">Loading…</div>
            ) : notifications.length ? (
              <div className="notif-list">
                {notifications.map((n) => {
                  const unread = !n.readAt;
                  return (
                    <button
                      key={n._id}
                      type="button"
                      className={["notif-item", unread ? "unread" : ""].filter(Boolean).join(" ")}
                      onClick={() => onClickNotification(n)}
                    >
                      <div className="notif-title">{n.title || "Notification"}</div>
                      {n.message ? <div className="notif-msg">{n.message}</div> : null}
                      <div className="notif-meta">{formatStamp(n.createdAt)}</div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="helper">No notifications yet.</div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

