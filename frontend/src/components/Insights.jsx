import React, { useMemo } from "react";
import Spinner from "./Spinner";
import { useSubs } from "../context/SubContext";

const RATES = {
  USD: 83,
  EUR: 90,
  INR: 1,
};

const currencyToLocale = (currency) => {
  switch ((currency || "INR").toUpperCase()) {
    case "USD":
      return "en-US";
    case "EUR":
      return "en-IE";
    case "INR":
    default:
      return "en-IN";
  }
};

const currencySymbol = (currency) => {
  switch ((currency || "INR").toUpperCase()) {
    case "USD":
      return "$";
    case "EUR":
      return "€";
    case "INR":
    default:
      return "₹";
  }
};

const formatCurrency = (value, currency) => {
  const locale = currencyToLocale(currency);
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currency || "INR",
      maximumFractionDigits: 2,
    }).format(value ?? 0);
  } catch (e) {
    // fallback
    const sym = currencySymbol(currency);
    return `${sym}${Number(value ?? 0).toLocaleString()}`;
  }
};

const toINR = (amount, fromCurrency) => {
  if (amount == null) return 0;
  const c = (fromCurrency || "INR").toUpperCase();
  const rate = RATES[c] ?? 1;
  // rates are defined as 1 <currency> = X INR, so USD 1 = 83 INR => multiply
  return Number(amount) * rate;
};

const Insights = () => {
  const { subscriptions = [], loading, error } = useSubs();

  const {
    displayCurrency,
    totalThisMonth,
    avgPerSub,
    upcomingSum,
    overdueSum,
    counts,
  } = useMemo(() => {
    const now = new Date();

    const subs = Array.isArray(subscriptions) ? subscriptions : [];

    const currencies = Array.from(
      new Set(subs.map((s) => (s.currency || "INR").toUpperCase()))
    );

    // Determine display currency: if all same use that, else INR
    const allSameCurrency = currencies.length === 1;
    const dispCurrency = allSameCurrency ? currencies[0] : "INR";

    let totalActive = 0; // in display currency (if dispCurrency != INR and allSameCurrency, amounts already in that currency)
    let upcomingTotal = 0;
    let overdueTotal = 0;

    let activeCount = 0;
    let expiredCount = 0;
    let upcomingCount = 0;

    subs.forEach((s) => {
      const price = Number(s.price || 0);
      const cur = (s.currency || "INR").toUpperCase();
      const renewal = s.renewalDate ? new Date(s.renewalDate) : null;

      const daysUntilRenewal = renewal
        ? Math.ceil((renewal - now) / (1000 * 60 * 60 * 24))
        : Infinity;

      const isExpired = s.status === "expired" || (renewal && renewal < now);
      const isActive = s.status === "active" && (!renewal || renewal > now);
      const isUpcoming =
        renewal &&
        daysUntilRenewal >= 0 &&
        daysUntilRenewal <= 7 &&
        s.status === "active";

      // Convert amount into display currency for sums
      let amountForSum = price;
      if (!allSameCurrency) {
        // convert everything to INR first
        amountForSum = toINR(price, cur);
      } else {
        // all same currency: keep original price (no conversion)
        amountForSum = price;
      }

      if (isActive) {
        totalActive += amountForSum;
        activeCount += 1;
      }

      if (isUpcoming) {
        upcomingTotal += amountForSum;
        upcomingCount += 1;
      }

      if (isExpired) {
        overdueTotal += amountForSum;
        expiredCount += 1;
      }
    });

    const avg = activeCount > 0 ? totalActive / activeCount : 0;

    // If display currency is INR and we converted to INR already it's fine.
    // If allSameCurrency and dispCurrency is that currency, values are already in that currency.

    const uniqueIds = new Set(subs.map((s) => s._id || s.id)).size;
    const totalSubs = uniqueIds;

    return {
      displayCurrency: dispCurrency,
      totalThisMonth: totalActive,
      avgPerSub: avg,
      upcomingSum: upcomingTotal,
      overdueSum: overdueTotal,
      counts: {
        total: totalSubs,
        active: activeCount,
        expired: expiredCount,
        upcoming: upcomingCount,
      },
    };
  }, [subscriptions]);

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-400 p-4">
        Error loading insights: {String(error)}
      </div>
    );
  }

  // For display, if displayCurrency === 'INR' we already have numbers in INR.
  const fmt = (val) => formatCurrency(val, displayCurrency);

  return (
    <div className="w-full">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Summary counts */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-white mb-4">Summary</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-800/40 rounded">
              <div className="text-sm text-slate-400">Total Subscriptions</div>
              <div className="text-2xl font-bold text-white">
                {counts.total}
              </div>
            </div>
            <div className="p-4 bg-slate-800/40 rounded">
              <div className="text-sm text-slate-400">Active</div>
              <div className="text-2xl font-bold text-white">
                {counts.active}
              </div>
            </div>
            <div className="p-4 bg-slate-800/40 rounded">
              <div className="text-sm text-slate-400">Expired</div>
              <div className="text-2xl font-bold text-white">
                {counts.expired}
              </div>
            </div>
            <div className="p-4 bg-slate-800/40 rounded">
              <div className="text-sm text-slate-400">Upcoming Renewals</div>
              <div className="text-2xl font-bold text-white">
                {counts.upcoming}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Expenses */}
        <div className="space-y-4">
          <div className="p-4 rounded-lg border border-slate-800 bg-gradient-to-r from-slate-900/60 to-slate-900/40">
            <h4 className="text-sm text-slate-400">This Month's Total Spend</h4>
            <div className="text-2xl font-bold text-emerald-400">
              {fmt(totalThisMonth)}
            </div>
          </div>

          <div className="p-4 rounded-lg border border-slate-800 bg-slate-900/40">
            <h4 className="text-sm text-slate-400">
              Average Cost per Subscription
            </h4>
            <div className="text-2xl font-bold text-slate-300">
              {fmt(avgPerSub)}
            </div>
          </div>

          <div className="p-4 rounded-lg border border-slate-800 bg-yellow-950/10">
            <h4 className="text-sm text-slate-400">
              Upcoming Renewals (less than 7 days)
            </h4>
            <div className="text-2xl font-bold text-yellow-400">
              {fmt(upcomingSum)}
            </div>
          </div>

          <div className="p-4 rounded-lg border border-slate-800 bg-red-950/10">
            <h4 className="text-sm text-slate-400">
              Overdue Subscription Bills
            </h4>
            <div className="text-2xl font-bold text-red-400">
              {fmt(overdueSum)}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 text-sm text-slate-400">
        Note: When subscriptions use mixed currencies, amounts are converted to
        INR using static rates (1 USD = 83 INR, 1 EUR = 90 INR) for
        calculations. If all subscriptions share the same currency, values are
        shown in that currency.
      </div>
    </div>
  );
};
export default Insights;
