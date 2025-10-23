import { useState, useEffect } from "react";    
import Spinner from "../components/Spinner";
import api from "../api/apiConfig";
import { getUserFromToken } from "../utils/auth";

const Active = () => {

    const [userId, setUserId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchUser = async () => {
        try {
          setLoading(true);
          setError(null);
    
          const decoded = getUserFromToken();
          if (!decoded || !(decoded.id || decoded.userId)) {
            throw new Error("Invalid or expired token. Please sign in again.");
          }
    
          const id = decoded.id || decoded.userId;
          setUserId(id);          
        } catch (e) {
          console.error("Error fetching user:", e);
          if (e.response) {
            if (e.response.status === 401) {
              setError("Session expired. Please sign in again.");
              clearAuthToken();
            } else {
              setError(e.response.data?.message || "Failed to fetch user data.");
            }
          } else {
            setError(e.message || "Unexpected error occurred.");
          }
        } finally {
          setLoading(false);
        }
      };

    const getActiveSubs = async() =>{
        try {
            const activeSubs = await api.get(`/subscriptions/users/${userId}`);
        } catch (err) {
            
        }
    }

    useEffect(() => {
        fetchUser();
        getActiveSubs();
    }, []);
    
    return (
      <div className="w-full">
        <h2 className="text-2xl font-bold text-white mb-6">All Active Subscriptions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="rounded-xl border-2 border-slate-600 bg-slate-900/30 p-6 hover:border-slate-500 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-2">Subscription 1</h3>
            <p className="text-gray-400 text-sm">Active • Renews in 15 days</p>
          </div>
          <div className="rounded-xl border-2 border-slate-600 bg-slate-900/30 p-6 hover:border-slate-500 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-2">Subscription 2</h3>
            <p className="text-gray-400 text-sm">Active • Renews in 22 days</p>
          </div>
          <div className="rounded-xl border-2 border-slate-600 bg-slate-900/30 p-6 hover:border-slate-500 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-2">Subscription 3</h3>
            <p className="text-gray-400 text-sm">Active • Renews in 8 days</p>
          </div>
        </div>
      </div>
    )
  }
  export default Active;
  