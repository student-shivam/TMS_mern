import api from "./apiClient";

export async function listNotifications({ limit = 20 } = {}) {
  const res = await api.get("/notifications", { params: { limit } });
  return res.data;
}

export async function markNotificationRead(id) {
  const res = await api.patch(`/notifications/${id}/read`);
  return res.data;
}

export async function markAllNotificationsRead() {
  const res = await api.patch("/notifications/read-all");
  return res.data;
}

