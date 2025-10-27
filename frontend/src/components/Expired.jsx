import { useMemo, useState } from "react";
import SubscriptionCard from "./SubscriptionCard";
import Spinner from "./Spinner";
import { useSubs } from "../context/SubContext";
import SubModal from "./SubModal";

const Expired = () => {
  const {
    subscriptions,
    loading,
    error,
    deleteSub,
    isDeleting,
    isAnyDeleting,
  } = useSubs();

  const expiredSubscriptions = useMemo(() => {
    const now = new Date();
    return (subscriptions || []).filter((sub) => {
      const renewalDate = new Date(sub.renewalDate);
      return sub.status === "expired" || renewalDate < now;
    });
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
          All Expired Subscriptions
        </h2>
        <div className="text-red-400 text-center py-8">{error}</div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-white mb-6">
        All Expired Subscriptions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {expiredSubscriptions.length > 0 ? (
          expiredSubscriptions.map((subscription) => (
            <SubscriptionCard
              key={subscription.id || subscription._id}
              subscription={subscription}
              status="expired"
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
            No expired subscriptions found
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

export default Expired;
