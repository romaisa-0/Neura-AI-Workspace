import axios from "axios";

const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

const api = axios.create({
  // During Vite development, /api is proxied to the FastAPI server.
  // A deployed frontend can override this with VITE_API_BASE_URL.
  baseURL: configuredBaseUrl || "/api/v1",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 60000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("neura_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export function getApiErrorMessage(
  error,
  fallbackMessage = "Unable to connect to Neura backend.",
) {
  const detail = error.response?.data?.detail;

  if (Array.isArray(detail)) {
    return detail.map((item) => item.msg || String(item)).join(", ");
  }

  if (typeof detail === "string" && detail.trim()) {
    return detail;
  }

  return (
    error.response?.data?.message ||
    error.message ||
    fallbackMessage
  );
}

export default api;
