import axios from "axios";

// One Axios instance for every task API call.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8081/api"
});

export default api;
