import axios from "axios";
const baseUrl = "https://fe-api.hexorix.net/";

const apiClient = axios.create({ baseURL: baseUrl });

export default apiClient;
