import { useState, useEffect } from "react";    
import Spinner from "../components/Spinner";
import SubscriptionCard from "../components/SubscriptionCard";
import api from "../api/apiConfig";
import { useUser } from "../context/UserContext";

const Active = () => {
    const { userId, isInitialized } = useUser();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [allSubscriptions, setAllSubscriptions] = useState([]);
    const [activeSubscriptions, setActiveSubscriptions] = useState([]);

    const getAllSubs = async() =>{
        try {
            const response = await api.get(`/subscriptions/user/${userId}`);
            const subscriptions = response.data.data || [];
            setAllSubscriptions(subscriptions);
            
            // Filter active subscriptions
            const active = subscriptions.filter(sub => {
                const now = new Date();
                const renewalDate = new Date(sub.renewalDate);
                
                // Active if status is active and renewal date is in the future
                return sub.status === 'active' && renewalDate > now;
            });
            
            setActiveSubscriptions(active);
        } catch (err) {
            console.error('Error fetching subscriptions:', err);
            if (err.response?.status === 429) {
                setError('Too many requests. Please wait a moment.');
            } else {
                setError('Failed to fetch subscriptions'); 
            }
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (isInitialized && userId) {
            getAllSubs();
        }
    }, [isInitialized, userId]);
    
    if (loading) {
        return (
            <div className="w-full flex items-center justify-center h-64">
                <Spinner />
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full">
                <h2 className="text-2xl font-bold text-white mb-6">All Active Subscriptions</h2>
                <div className="text-red-400 text-center py-8">{error}</div>
            </div>
        );
    }
    
    return (
      <div className="w-full">
        <h2 className="text-2xl font-bold text-white mb-6">All Active Subscriptions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeSubscriptions.length > 0 ? (
            activeSubscriptions.map((subscription) => (
              <SubscriptionCard
                key={subscription.id || subscription._id}
                subscription={subscription}
                status="active"
                onClick={() => {
                  // Handle card click - could navigate to subscription details
                  console.log('Clicked subscription:', subscription);
                }}
              />
            ))
          ) : (
            <div className="col-span-full text-center text-gray-400 py-8">
              No active subscriptions found
            </div>
          )}
        </div>
      </div>
    )
  }
  export default Active;
  