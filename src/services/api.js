import axios from "axios";

const rawBase = (import.meta.env.VITE_API_URL || "/api/v1").trim();
export const API_BASE_URL = rawBase.replace(/\/+$/, "");

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 12000,
  headers: {
    "Content-Type": "application/json",
  },
});

const IS_DEV = Boolean(import.meta.env.DEV);

export function getApiErrorMessage(err, fallback = "Request failed.") {
  const status = err?.response?.status;
  const serverMsg = err?.response?.data?.error;

  if (serverMsg && status !== 404) {
    return serverMsg;
  }

  switch (status) {
    case 400:
      return serverMsg || "Invalid input. Please check the form and try again.";
    case 401:
      return serverMsg || "Invalid email or password.";
    case 403:
      return serverMsg || "You do not have permission to perform this action.";
    case 404:
      return IS_DEV
        ? "API endpoint not found (404). Make sure the KidsNest backend server is running on http://localhost:5000 (npm run server:dev) and VITE_API_URL points to /api/v1."
        : "API endpoint not found (404). Please verify the backend API deployment and VITE_API_URL configuration.";
    case 502:
    case 503:
      return (
        serverMsg ||
        "Backend service or MongoDB database is currently unavailable. Please try again shortly."
      );
    case 500:
      return "Internal server error (500). Please check the server logs.";
    default:
      if (err?.code === "ERR_NETWORK" || !err?.response) {
        return IS_DEV
          ? "Cannot reach the backend API. Start the server with `npm run server:dev`."
          : "Cannot reach the backend API. Please check your connection and try again.";
      }
      return serverMsg || err?.message || fallback;
  }
}
