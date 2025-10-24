import { useState, useEffect } from "react";
import SubscriptionCard from "./SubscriptionCard";
import Spinner from "./Spinner";
import api from "../api/apiConfig";
import { useUser } from "../context/UserContext";

const UpcomingRenewals = () => {
    const { userId, isInitialized } = useUser();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [allSubscriptions, setAllSubscriptions] = useState([]);
    const [upcomingSubscriptions, setUpcomingSubscriptions] = useState([]);

    const getAllSubs = async() => {
        try {
            const response = await api.get(`/subscriptions/user/${userId}`);
            const subscriptions = response.data.data || [];
            setAllSubscriptions(subscriptions);
            
            // Filter upcoming renewals (active subscriptions renewing in 1-6 days)
            const upcoming = subscriptions.filter(sub => {
                const now = new Date();
                const renewalDate = new Date(sub.renewalDate);
                const daysUntilRenewal = Math.ceil((renewalDate - now) / (1000 * 60 * 60 * 24));
                
                // Only show active subscriptions that renew in 1-6 days
                return sub.status === 'active' && 
                       daysUntilRenewal > 0 && 
                       daysUntilRenewal <= 6;
            });
            
            // Sort by renewal date (soonest first)
            upcoming.sort((a, b) => new Date(a.renewalDate) - new Date(b.renewalDate));
            
            setUpcomingSubscriptions(upcoming);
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
    };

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
                <h2 className="text-2xl font-bold text-white mb-6">Upcoming Renewals</h2>
                <div className="text-red-400 text-center py-8">{error}</div>
            </div>
        );
    }

    return (
      <div className="w-full">
        <h2 className="text-2xl font-bold text-white mb-6">Upcoming Renewals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingSubscriptions.length > 0 ? (
            upcomingSubscriptions.map((subscription) => (
              <SubscriptionCard
                key={subscription.id || subscription._id}
                subscription={subscription}
                status="upcoming"
                onClick={() => {
                  // Handle card click - could navigate to subscription details
                  console.log('Clicked upcoming renewal:', subscription);
                }}
              />
            ))
          ) : (
            <div className="col-span-full text-center text-gray-400 py-8">
              No upcoming renewals found
            </div>
          )}
        </div>
      </div>
    )
  }
  export default UpcomingRenewals;
  