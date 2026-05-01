import api from "./apiClient";

export async function getTasks(params) {
  const res = await api.get("/tasks", { params });
  return res.data;
}

export async function createTask(payload) {
  const res = await api.post("/tasks", payload);
  return res.data;
}

export async function updateTaskStatus(id, payload) {
  const res = await api.put(`/tasks/${id}`, payload);
  return res.data;
}

export async function uploadTaskFile({ taskId, file }) {
  const formData = new FormData();
  formData.append("taskId", taskId);
  formData.append("file", file);
  const res = await api.post("/tasks/upload-file", formData);
  return res.data;
}
