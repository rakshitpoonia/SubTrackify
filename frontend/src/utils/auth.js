import api from '../api/apiConfig';

// Auth utility functions for token management

export const setAuthToken = (token) => {
  if (token) {
    // save in local storage and in authorization header
    localStorage.setItem("token", token);
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
  }
};

export const getAuthToken = () => {
  return localStorage.getItem("token");
};

export const clearAuthToken = () => {
  localStorage.removeItem("token");
  delete api.defaults.headers.common["Authorization"];
};

export const isAuthenticated = () => {
  const token = getAuthToken();
  return !!token;
};
