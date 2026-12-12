import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ======================================
// Request Interceptor
// ======================================
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("travelverseToken");

    // Sirf login/register ko token ki zarurat nahi
    const isAuthRequest =
      config.url?.startsWith("/auth/login") ||
      config.url?.startsWith("/auth/register");

    if (!isAuthRequest && token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ======================================
// Response Interceptor
// ======================================
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(
        "API Error:",
        error.response.status,
        error.response.data
      );

      if (error.response.status === 401) {
        console.warn("Unauthorized - Please login again.");
      }

      if (error.response.status === 403) {
        console.warn("Forbidden - Admin permission required.");
      }
    }

    return Promise.reject(error);
  }
);

export default api;