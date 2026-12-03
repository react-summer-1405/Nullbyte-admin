import axios from "axios";
const baseUrl = "https://fe-api.hexorix.net/";

const apiClient = axios.create({ baseURL: baseUrl });

apiClient.interceptors.request.use((config) => {
  let token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2NvdW50cyI6W3sicGhvbmUiOiIwOTExNzI4MTA5MiIsImlkIjo0NCwiaXNVc2UiOnRydWV9XSwiaWF0IjoxNzk1Njg4MjM2LCJleHAiOjE3OTU3MjQyMzZ9.62VNjXDuj_Pka5w_5OMmxDv2CwQ5Ct02NzO23b0dBcQ";

  config.headers.Authorization = `Bearer ${token}`;

  return config;
});

export default apiClient;
