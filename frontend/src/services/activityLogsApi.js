import API from "./apiClient";

export const getActivityLogs = async (params = {}) => {
  const { data } = await API.get("/activity-logs", { params });
  return data;
};
