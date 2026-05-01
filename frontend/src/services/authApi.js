import api from "./apiClient";

export async function signup(payload) {
  const res = await api.post("/auth/signup", payload);
  return res.data;
}

export async function login(payload) {
  const res = await api.post("/auth/login", payload);
  return res.data;
}

export async function updateProfile(payload) {
  const res = await api.put("/auth/profile", payload);
  return res.data;
}

export async function changePassword(payload) {
  const res = await api.put("/auth/password", payload);
  return res.data;
}

export async function uploadAvatar(formData) {
  const res = await api.post("/auth/avatar", formData);
  return res.data;
}
