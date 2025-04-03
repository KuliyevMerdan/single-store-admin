import api from "../plugins/axios";

export const fetchAnalyticsApi = async () => {
  const response = await api.get(`/analytics`);
  if (response.status?.toString()?.startsWith("2")) {
    return response?.data;
  }
};
