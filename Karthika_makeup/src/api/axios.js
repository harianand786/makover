import axios from "axios";

const api = axios.create({
  // Relative URL — Vite dev server proxies /api → http://127.0.0.1:8000/api
  // This avoids CORS issues entirely during local development
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default api;