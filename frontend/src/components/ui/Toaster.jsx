import { useEffect, useState } from "react";

export default function Toaster() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleToast = (e) => {
      const id = Date.now() + Math.random().toString(36).substr(2, 9);
      setToasts((prev) => [...prev, { id, ...e.detail }]);
      
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, e.detail.duration || 4000);
    };

    window.addEventListener("ttm-toast", handleToast);
    return () => window.removeEventListener("ttm-toast", handleToast);
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  if (toasts.length === 0) return null;

  return (
    <div className="toaster-wrapper">
      {toasts.map((t) => (
        <div key={t.id} className={`toast-item toast-${t.type} toast-enter`}>
          <div className="toast-content">
            <div className="toast-title">{t.message}</div>
            {t.description && <div className="toast-desc">{t.description}</div>}
          </div>
          <button className="toast-close" onClick={() => removeToast(t.id)} aria-label="Close toast">
            &times;
          </button>
        </div>
      ))}
    </div>
  );
}
