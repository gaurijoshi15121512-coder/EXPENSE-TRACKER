import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8001",
  timeout: 70000, // show an error instead of waiting forever
});

// Send the login token with every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// An expired session goes back to the login page
API.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401 && error.config.url !== "/login") {
    localStorage.removeItem("token");
    window.location.assign("/login");
  }
  return Promise.reject(error);
});

export default API;
