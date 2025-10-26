import { createContext, useContext, useState, useEffect, useRef } from "react";
import api from "../api/apiConfig";
import {
  getUserFromToken,
  isAuthenticated,
  clearAuthToken,
} from "../utils/auth";

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const isFetchingRef = useRef(false);
  const fetchUser = async () => {
    // prevent concurrent fetches
    if (isFetchingRef.current) return;

    try {
      isFetchingRef.current = true;
      // mark loading state
      setLoading(true);
      setError(null);

      // Check if user is authenticated first
      if (!isAuthenticated()) {
        setError("Please sign in to view your profile");
        setLoading(false);
        setIsInitialized(true);
        return;
      }

      const decoded = getUserFromToken();
      const userId = decoded?.userId || decoded?.id || decoded?._id;

      if (!decoded || !userId) {
        setError("Invalid token. Please sign in again.");
        setLoading(false);
        setIsInitialized(true);
        return;
      }

      const res = await api.get(`/users/${userId}`);
      // NOTE: fallback to typical property shapes if backend returns nested data
      setUser(res.data.data);
      setError(null);
    } catch (e) {
      console.error("Error in fetchUser:", e);
      if (e.response) {
        if (e.response.status === 401) {
          setError("Session expired. Please sign in again.");
          clearAuthToken();
        } else if (e.response.status === 429) {
          setError("Too many requests. Please wait a moment.");
          // avoid immediate retries on 429 by marking initialized
          setIsInitialized(true);
        } else {
          setError(
            e.response.data?.message ||
              "Authentication failed. Please sign in again."
          );
        }
      } else if (e.request) {
        setError("Network error. Please check your connection.");
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      isFetchingRef.current = false;
      setLoading(false);
      setIsInitialized(true);
    }
  };

  // keep ref to fetchUser so event handler always calls latest
  const fetchUserRef = useRef(fetchUser);
  fetchUserRef.current = fetchUser;

  // Listen for global auth state changes (setAuthToken / clearAuthToken dispatch this)
  useEffect(() => {
    const handleAuthChange = () => {
      // if logged out, clear user; if logged in, refetch
      if (!isAuthenticated()) {
        // user signed out
        setUser(null);
        setError(null);
        setLoading(false);
        setIsInitialized(true);
      } else {
        // user signed in - refetch profile
        // call latest fetchUser via ref to avoid stale closures
        fetchUserRef.current();
      }
    };

    window.addEventListener("authStateChanged", handleAuthChange);
    return () =>
      window.removeEventListener("authStateChanged", handleAuthChange);
  }, []);

  const refreshUser = () => {
    setLoading(true);
    fetchUser();
  };

  const clearUser = () => {
    setUser(null);
    setError(null);
    setLoading(false);
    setIsInitialized(false);
  };

  // Fetch user data on mount only once
  useEffect(() => {
    if (!isInitialized) {
      fetchUser();
    }
  }, [isInitialized]);

  const value = {
    user,
    loading,
    error,
    isInitialized,
    refreshUser,
    clearUser,
    userId: user?.id || user?._id,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
