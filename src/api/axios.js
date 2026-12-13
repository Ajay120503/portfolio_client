import { refreshPortfolio } from "../lib/queryClient";
import axios from "axios";

const origin = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");
const API_URL = origin.endsWith("/api") ? origin : `${origin}/api`;

const api = axios.create({
  baseURL: API_URL,
  timeout: 20000,
  headers: { "Content-Type": "application/json" },
});

// Request interceptor - attach token
api.interceptors.request.use(
  (config) => {
    if (config.data instanceof FormData) config.timeout = 120000;
    const token = localStorage.getItem("portfolio_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor - handle 401
api.interceptors.response.use(
  (response) => {
    if (
      ["post", "put", "patch", "delete"].includes(response.config.method) &&
      !response.config.url.startsWith("/auth")
    ) {
      refreshPortfolio();
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("portfolio_token");
      localStorage.removeItem("portfolio_admin");
      if (
        window.location.pathname.startsWith("/admin") &&
        window.location.pathname !== "/admin/login"
      ) {
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(error);
  },
);

export default api;
