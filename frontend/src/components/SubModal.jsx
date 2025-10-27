import React, { useEffect } from "react";
import PropTypes from "prop-types";
import { X } from "lucide-react";
import Spinner from "./Spinner";

const formatPrice = (price, currency, frequency) => {
  if (price == null) return "";
  const p = Number(price);
  const fmt = (val) => {
    switch ((currency || "").toUpperCase()) {
      case "USD":
        return `$${val.toFixed(2)}`;
      case "EUR":
        return `€${val.toFixed(2)}`;
      case "INR":
        return `₹${val.toFixed(2)}`;
      default:
        return `$${val.toFixed(2)}`;
    }
  };
  return `${fmt(p)}${frequency ? ` / ${frequency}` : ""}`;
};

function capitalizeFirstLetter(word) {
  if (typeof word !== "string" || word.length === 0) {
    return word; // Return as is if not a string or empty
  }
  return word.charAt(0).toUpperCase() + word.slice(1);
}

const formatDate = (d) => {
  if (!d) return "—";
  try {
    const dt = new Date(d);
    if (Number.isNaN(dt.getTime())) return "—";
    const day = dt.getDate();
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const month = monthNames[dt.getMonth()];
    const year = dt.getFullYear();
    return `${day} ${month}, ${year}`;
  } catch (e) {
    return String(d);
  }
};

const FieldRow = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 py-2 border-b border-slate-800">
    <div className="w-full sm:w-40 text-sm text-slate-400">{label}</div>
    <div className="flex-1 text-sm text-white">{value ?? "—"}</div>
  </div>
);

FieldRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

const SubModal = ({ subscription, isOpen, onClose, loading = false }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const title = subscription?.name || "Subscription";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="relative z-10 max-w-xl w-full bg-slate-900 border border-slate-700 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded p-1 text-slate-300 hover:text-white hover:bg-slate-800/60 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4">
          {loading ? (
            <div className="w-full flex items-center justify-center py-8">
              <Spinner size="lg" />
            </div>
          ) : (
            <div className="space-y-2">
              <FieldRow
                label="Category"
                value={capitalizeFirstLetter(subscription?.category) ?? "—"}
              />
              <FieldRow
                label="Start date"
                value={formatDate(subscription?.startDate)}
              />
              <FieldRow
                label="Renewal date"
                value={formatDate(subscription?.renewalDate)}
              />
              <FieldRow
                label="Payment method"
                value={subscription?.paymentMethod ?? "—"}
              />
              <FieldRow
                label="Price"
                value={formatPrice(
                  subscription?.price,
                  subscription?.currency,
                  subscription?.frequency
                )}
              />
            </div>
          )}
        </div>

        <div className="px-4 py-3 border-t border-slate-800 flex justify-center">
          <button
            type="button"
            onClick={() => {
              console.log("Update Button Clicked");
            }}
            className="px-3 py-1 rounded bg-slate-800 text-sm text-gray-300 hover:bg-slate-800/90 cursor-pointer"
          >
            Update Details
          </button>
        </div>
      </div>
    </div>
  );
};

SubModal.propTypes = {
  subscription: PropTypes.object,
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
  loading: PropTypes.bool,
};

export default SubModal;
