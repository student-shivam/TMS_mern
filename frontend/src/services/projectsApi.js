import api from "./apiClient";

export async function getProjects() {
  const res = await api.get("/projects");
  return res.data;
}

export async function createProject(payload) {
  const res = await api.post("/projects", payload);
  return res.data;
}

export async function getProject(id) {
  const res = await api.get(`/projects/${id}`);
  return res.data;
}

