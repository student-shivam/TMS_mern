import axios from "axios";
import { clearAuth, loadAuth } from "./storage";

function trimTrailingSlashes(value) {
  return String(value || "").replace(/\/+$/, "");
}

const explicitApiBase = import.meta.env.VITE_API_BASE_URL;
const apiRoot = import.meta.env.VITE_API_URL;
const resolvedBaseURL = explicitApiBase
  ? trimTrailingSlashes(explicitApiBase)
  : apiRoot
    ? `${trimTrailingSlashes(apiRoot)}/api`
    : "http://localhost:5000/api";

const api = axios.create({
  baseURL: resolvedBaseURL,
  timeout: 20000
});

api.interceptors.request.use((config) => {
  const auth = loadAuth();
  if (auth?.token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${auth.token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      clearAuth();
    }
    return Promise.reject(err);
  }
);

export default api;
