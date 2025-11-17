// lib/axios.js
import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "https://mentoroid-backend-api.up.railway.app",
  headers: { "Content-Type": "application/json" },
});

// Optional: attach JWT from localStorage or cookie
api.interceptors.request.use((config) => {
  const user = localStorage.getItem("user"); // or Cookies.get("user")
  if (user) {
    const parsed = JSON.parse(user);
    if (parsed?.jwt) {
      config.headers.Authorization = `Bearer ${parsed.jwt}`;
    }
  }
  return config;
});

export default api;
