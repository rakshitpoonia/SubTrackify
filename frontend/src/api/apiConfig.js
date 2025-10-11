import axios from "axios";

// Create axios instance
const api = axios.create({
  baseURL: "http://localhost:5500",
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
    const originalRequest = error.config;

    // Handle 401 Unauthorized errors (token expired)
    // But don't redirect if it's a sign-in or sign-up attempt
    if (error.response?.status === 401 && !originalRequest._retry) {
      const isAuthEndpoint = originalRequest.url?.includes('/auth/sign-in') || 
                            originalRequest.url?.includes('/auth/sign-up');
      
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
if (typeof window !== 'undefined') {
  window.api = api;
}

// Export the api instance
export default api;
