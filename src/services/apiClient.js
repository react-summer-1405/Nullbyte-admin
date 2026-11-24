
import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://87.107.2.216:3001/",
});

apiClient.interceptors.request.use((config) => {
  const storedToken = localStorage.getItem("accessToken");

  let token = storedToken;

  if (storedToken) {
    try {
      const parsedToken = JSON.parse(storedToken);

      if (typeof parsedToken === "string") {
        token = parsedToken;
      }
    } catch {
      // Token is already plain text
    }
  }

  if (typeof token === "string" && token.trim()) {
    const cleanToken = token.trim().replace(/^Bearer\s+/i, "");

    config.headers.set("Authorization", `Bearer ${cleanToken}`);
  }

  return config;
});

export default apiClient;
