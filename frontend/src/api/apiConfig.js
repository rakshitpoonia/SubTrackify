import axios from "axios";

// Get API URL from environment variable, fallback to localhost for development
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5500";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Important for handling cookies if you're using them
});

// Request interceptor to add JWT token to headers
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token expiry and other common errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config || {};

    // Exponential backoff retry for 429 Too Many Requests
    try {
      if (error.response?.status === 429) {
        // Respect Retry-After header if present (seconds)
        const retryAfterHeader = error.response.headers?.["retry-after"];
        const maxRetries = 3;
        originalRequest._retryCount = originalRequest._retryCount || 0;

        if (originalRequest._retryCount < maxRetries) {
          originalRequest._retryCount += 1;

          // If server provided Retry-After (in seconds), use it; otherwise use exponential backoff
          const delayMs = retryAfterHeader
            ? parseFloat(retryAfterHeader) * 1000
            : 500 * Math.pow(2, originalRequest._retryCount - 1); // 500ms, 1s, 2s

          await new Promise((res) => setTimeout(res, delayMs));

          // Retry the original request
          return api(originalRequest);
        }
        // If we've exhausted retries, fall through to reject with the original error
      }
    } catch (retryErr) {
      // If retry logic throws, fall through and reject original error
      console.error("Retry logic error:", retryErr);
    }

    // Handle 401 Unauthorized errors (token expired)
    // But don't redirect if it's a sign-in or sign-up attempt
    if (error.response?.status === 401 && !originalRequest._retry) {
      const isAuthEndpoint =
        originalRequest.url?.includes("/auth/sign-in") ||
        originalRequest.url?.includes("/auth/sign-up");

      if (!isAuthEndpoint) {
        originalRequest._retry = true;

        // Clear stored token
        localStorage.removeItem("token");

        // Redirect to login or handle token refresh here
        window.location.href = "/sign-in";
      }
    }

    return Promise.reject(error);
  }
);

// Make api instance available globally for auth utilities
if (typeof window !== "undefined") {
  window.api = api;
}

// Export the api instance
export default api;
