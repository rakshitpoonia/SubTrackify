import PropTypes from "prop-types";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import Spinner from "./Spinner";

const SubscriptionCard = ({
  subscription,
  status = "active",
  className = "",
  onClick,
  onDelete, // function(id)
  isDeleting = false,
}) => {
  // Define styling based on status
  const getStatusStyles = (status) => {
    switch (status.toLowerCase()) {
      case "active":
        return {
          container: "border-slate-600 bg-slate-900/30 hover:border-slate-500",
          text: "text-gray-400",
        };
      case "expired":
        return {
          container: "border-red-900/50 bg-red-950/20 hover:border-red-800",
          text: "text-red-400",
        };
      case "upcoming":
        return {
          container:
            "border-yellow-900/50 bg-yellow-950/20 hover:border-yellow-800",
          text: "text-yellow-400",
        };
      default:
        return {
          container: "border-slate-600 bg-slate-900/30 hover:border-slate-500",
          text: "text-gray-400",
        };
    }
  };

  // Generate status text based on subscription data and status
  const getStatusText = (subscription, status) => {
    if (!subscription) return "Unknown status";

    const now = new Date();
    const renewalDate = new Date(subscription.renewalDate);
    const daysUntilRenewal = Math.ceil(
      (renewalDate - now) / (1000 * 60 * 60 * 24)
    );
    const daysSinceExpired = Math.ceil(
      (now - renewalDate) / (1000 * 60 * 60 * 24)
    );

    // Format currency based on subscription currency
    const formatPrice = (price, currency) => {
      if (!price) return "";

      switch (currency) {
        case "USD":
          return `$${price.toFixed(2)}`;
        case "EUR":
          return `€${price.toFixed(2)}`;
        case "INR":
          return `₹${price.toFixed(2)}`;
        default:
          return `$${price.toFixed(2)}`;
      }
    };

    switch (status.toLowerCase()) {
      case "active":
        if (daysUntilRenewal > 0) {
          return `Renews in ${daysUntilRenewal} days`;
        }
        return "Active";
      case "expired":
        if (daysSinceExpired > 0) {
          return `Expired • ${daysSinceExpired} days ago`;
        }
        return "Expired";
      case "upcoming":
        if (daysUntilRenewal > 0 && subscription.price) {
          const formattedPrice = formatPrice(
            subscription.price,
            subscription.currency
          );
          return `Renews in ${daysUntilRenewal} days • ${formattedPrice}/${
            subscription.frequency || "month"
          }`;
        }
        return "Upcoming renewal";
      default:
        return "Unknown status";
    }
  };

  const styles = getStatusStyles(status);
  const statusText = getStatusText(subscription, status);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div
      className={`relative rounded-xl border-2 ${styles.container} p-6 transition-colors cursor-pointer ${className}`}
      onClick={onClick}
    >
      {/* Delete button top-right (optional) */}
      {onDelete && (
        <div>
          <button
            type="button"
            onClick={(e) => {
              // Prevent card click
              e.stopPropagation();
              // open inline confirm modal
              setShowConfirm(true);
            }}
            aria-label="Delete subscription"
            className="absolute top-3 right-3 rounded-full bg-red-600/10 hover:bg-red-600/20 p-1 text-red-400 transition-colors hover:cursor-pointer"
          >
            {isDeleting ? (
              <Spinner size="sm" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </button>

          {/* Inline confirmation modal */}
          {showConfirm && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute inset-0 bg-black/50" />
              <div className="relative z-10 max-w-sm w-full bg-slate-900 border border-slate-700 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">
                  Confirm delete
                </h4>
                <p className="text-sm text-gray-300 mb-4">
                  Are you sure you want to delete this subscription? This action
                  cannot be undone.
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowConfirm(false);
                    }}
                    className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-sm text-gray-300 hover:bg-slate-800/90 cursor-pointer"
                    disabled={isDeleting}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (!onDelete) return;
                      try {
                        await onDelete(subscription._id || subscription.id);
                      } finally {
                        setShowConfirm(false);
                      }
                    }}
                    className="px-3 py-1 rounded bg-red-600 text-sm text-white hover:bg-red-700 disabled:opacity-60 cursor-pointer"
                    disabled={isDeleting}
                  >
                    {isDeleting ? <Spinner size="sm" /> : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      <h3 className="text-lg font-semibold text-white mb-2">
        {subscription?.name || "Subscription"}
      </h3>
      <p className={`${styles.text} text-sm`}>{statusText}</p>
    </div>
  );
};

SubscriptionCard.propTypes = {
  subscription: PropTypes.shape({
    id: PropTypes.string,
    _id: PropTypes.string,
    name: PropTypes.string,
    price: PropTypes.number,
    currency: PropTypes.string,
    frequency: PropTypes.string,
    category: PropTypes.string,
    paymentMethod: PropTypes.string,
    status: PropTypes.string,
    startDate: PropTypes.string,
    renewalDate: PropTypes.string,
    user: PropTypes.string,
  }),
  status: PropTypes.oneOf(["active", "expired", "upcoming"]),
  className: PropTypes.string,
  onClick: PropTypes.func,
  onDelete: PropTypes.func,
  isDeleting: PropTypes.bool,
};

export default SubscriptionCard;
