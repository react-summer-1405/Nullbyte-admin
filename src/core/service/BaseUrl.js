import axios from "axios";
const baseUrl = "https://fe-api.hexorix.net/";

const apiClient = axios.create({ baseURL: baseUrl });

apiClient.interceptors.request.use((config) => {
  let token = null;
  try {
    token = JSON.parse(localStorage.getItem("token"));
  } catch {
    localStorage.removeItem("token");
  }
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
