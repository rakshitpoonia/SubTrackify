import api from '../api/apiConfig';
import { jwtDecode } from "jwt-decode";


// Auth utility functions for token management

export const setAuthToken = (token) => {
  if (token) {
    // save in local storage and in authorization header
    localStorage.setItem("token", token);
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    // Dispatch custom event to notify components of auth state change
    window.dispatchEvent(new Event('authStateChanged'));
  } else {
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
    // Dispatch custom event to notify components of auth state change
    window.dispatchEvent(new Event('authStateChanged'));
  }
};

export const getAuthToken = () => {
  return localStorage.getItem("token");
};

export const clearAuthToken = () => {
  localStorage.removeItem("token");
  delete api.defaults.headers.common["Authorization"];
  // Dispatch custom event to notify components of auth state change
  window.dispatchEvent(new Event('authStateChanged'));
};

// Decode token (extract user data)
export const getUserFromToken = () => {
  const token = getAuthToken();
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    return decoded; // { id, email, name etc... }
  } catch (error) {
    console.error("Invalid token:", error);
    return null;
  }
};

export const isTokenExpired = () => {
  const token = getAuthToken();
  if (!token) return true;

  try {
    const { exp } = jwtDecode(token);
    // exp is in seconds; convert to milliseconds
    return Date.now() >= exp * 1000;
  } catch {
    return true;
  }
};

export const isAuthenticated = () => {
  const token = getAuthToken();
  if (!token) return false;
  if (isTokenExpired()) {
    clearAuthToken();
    return false;
  }
  return true;
};
