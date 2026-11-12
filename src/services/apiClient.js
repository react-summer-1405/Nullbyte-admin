import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://87.107.2.216:3001/",
});

export default apiClient;