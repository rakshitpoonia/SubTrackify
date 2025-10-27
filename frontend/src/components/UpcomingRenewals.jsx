import { useMemo, useState } from "react";
import SubscriptionCard from "./SubscriptionCard";
import Spinner from "./Spinner";
import { useSubs } from "../context/SubContext";
import SubModal from "./SubModal";

const UpcomingRenewals = () => {
  const {
    subscriptions,
    loading,
    error,
    deleteSub,
    isDeleting,
    isAnyDeleting,
  } = useSubs();

  const upcomingSubscriptions = useMemo(() => {
    const now = new Date();
    return (subscriptions || [])
      .filter((sub) => {
        const renewalDate = new Date(sub.renewalDate);
        const daysUntilRenewal = Math.ceil(
          (renewalDate - now) / (1000 * 60 * 60 * 24)
        );
        return (
          sub.status === "active" &&
          daysUntilRenewal > 0 &&
          daysUntilRenewal <= 6
        );
      })
      .sort((a, b) => new Date(a.renewalDate) - new Date(b.renewalDate));
  }, [subscriptions]);

  const [selected, setSelected] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  if (loading && !isAnyDeleting()) {
    return (
      <div className="w-full flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full">
        <h2 className="text-2xl font-bold text-white mb-6">
          Upcoming Renewals
        </h2>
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
                setSelected(subscription);
                setModalOpen(true);
              }}
              onDelete={async (id) => {
                try {
                  await deleteSub(id);
                } catch (err) {
                  console.error("Failed to delete subscription:", err);
                }
              }}
              isDeleting={isDeleting(subscription._id || subscription.id)}
            />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-400 py-8">
            No upcoming renewals found
          </div>
        )}
        <SubModal
          subscription={selected}
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          loading={false}
        />
      </div>
    </div>
  );
};

export default UpcomingRenewals;
