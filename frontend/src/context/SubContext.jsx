import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import api from "../api/apiConfig";
import { useUser } from "./UserContext";

const SubContext = createContext();

export const useSubs = () => {
  const context = useContext(SubContext);
  if (!context) throw new Error("useSubs must be used within SubProvider");
  return context;
};

export const SubProvider = ({ children }) => {
  const { userId, isInitialized } = useUser();
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isInitializedSubs, setIsInitializedSubs] = useState(false);
  // Track per-item operation state (e.g., deleting per subscription id)
  const [operations, setOperations] = useState({ deleting: {} });

  const isFetchingRef = useRef(false);

  const fetchSubs = async () => {
    if (!userId) return;
    if (isFetchingRef.current) return;

    try {
      isFetchingRef.current = true;
      setLoading(true);
      setError(null);

      const res = await api.get(`/subscriptions/user/${userId}`);
      const data = res.data?.data || [];
      setSubscriptions(Array.isArray(data) ? data : []);
      setError(null);
    } catch (e) {
      console.error("Error fetching subscriptions:", e);
      if (e.response) {
        if (e.response.status === 429) {
          setError("Too many requests. Please wait a moment.");
        } else {
          setError(e.response.data?.message || "Failed to fetch subscriptions");
        }
      } else if (e.request) {
        setError("Network error. Please check your connection.");
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      isFetchingRef.current = false;
      setLoading(false);
      setIsInitializedSubs(true);
    }
  };

  const setDeleting = (id, value) => {
    setOperations((prev) => {
      const deleting = { ...(prev.deleting || {}) };
      if (value) deleting[id] = true;
      else delete deleting[id];
      return { ...prev, deleting };
    });
  };

  const isDeleting = (id) => !!(operations.deleting && operations.deleting[id]);

  const isAnyDeleting = () => Object.keys(operations.deleting || {}).length > 0;

  // create subscription
  const createSub = async (payload) => {
    setError(null);
    setLoading(true);
    try {
      const res = await api.post("/subscriptions", payload);
      const created = res.data?.data;
      if (created) {
        setSubscriptions((prev) => [created, ...prev]);
      }
      return res.data;
    } catch (e) {
      console.error("Error creating subscription:", e);
      const msg = e.response?.data?.message || "Failed to create subscription";
      setError(msg);
      throw e;
    } finally {
      setLoading(false);
    }
  };

  // update subscription
  /*
  const updateSub = async (id, payload) => {
    console.log("updateSub called with:", { id, payload });
    setError(null);
    setLoading(true);
    try {
      console.log("Making PUT request to:", `/subscriptions/${id}`);
      console.log("Request payload:", payload);

      const res = await api.put(`/subscriptions/${id}`, payload);
      console.log("Update response:", res.data);

      const updated = res.data?.data;
      if (updated) {
        console.log("Updating local subscription:", updated);
        setSubscriptions((prev) =>
          prev.map((s) => (s._id === id || s.id === id ? updated : s))
        );
      }
      return res.data;
    } catch (e) {
      console.error("Error updating subscription:", e);
      console.error("Error details:", {
        status: e.response?.status,
        statusText: e.response?.statusText,
        data: e.response?.data,
        headers: e.response?.headers,
      });
      const msg = e.response?.data?.message || "Failed to update subscription";
      setError(msg);
      throw e;
    } finally {
      setLoading(false);
    }
  };
  
  */
  const updateSub = async (id, payload) => {
    console.log("updateSub called with:", { id, payload });
    setError(null);
    setLoading(true);
    try {
      console.log("Making PUT request to:", `/subscriptions/${id}`);
      console.log("Request payload:", payload);

      const res = await api.put(`/subscriptions/${id}`, payload);
      console.log("Update response:", res.data);

      const updated = res.data?.data;
      if (updated) {
        console.log("Updating local subscription:", updated);
        setSubscriptions((prev) =>
          prev.map((s) => (s._id === id || s.id === id ? updated : s))
        );
      }
      return res.data;
    } catch (e) {
      console.error("Error updating subscription:", e);
      console.error("Error details:", {
        status: e.response?.status,
        statusText: e.response?.statusText,
        data: e.response?.data,
        headers: e.response?.headers,
      });
      const msg = e.response?.data?.message || "Failed to update subscription";
      setError(msg);
      throw e;
    } finally {
      setLoading(false);
    }
  };

  // delete subscription
  const deleteSub = async (id) => {
    setError(null);
    // use per-item deleting state instead of global loading
    setDeleting(id, true);
    try {
      const res = await api.delete(`/subscriptions/${id}`);
      if (res.status === 200 || res.status === 204) {
        setSubscriptions((prev) =>
          prev.filter((s) => !(s._id === id || s.id === id))
        );
      }
      return res.data;
    } catch (e) {
      console.error("Error deleting subscription:", e);
      const msg = e.response?.data?.message || "Failed to delete subscription";
      setError(msg);
      throw e;
    } finally {
      setDeleting(id, false);
    }
  };

  const refreshSubs = () => {
    fetchSubs();
  };

  const clearSubs = () => {
    setSubscriptions([]);
    setError(null);
    setLoading(false);
    setIsInitializedSubs(false);
  };

  useEffect(() => {
    if (isInitialized && userId && !isInitializedSubs) {
      fetchSubs();
    }
  }, [isInitialized, userId]);

  const value = {
    subscriptions,
    loading,
    error,
    isInitializedSubs,
    fetchSubs,
    refreshSubs,
    clearSubs,
    createSub,
    updateSub,
    deleteSub,
    // operation helpers
    isDeleting,
    isAnyDeleting,
    operations,
  };

  return <SubContext.Provider value={value}>{children}</SubContext.Provider>;
};

export default SubContext;
