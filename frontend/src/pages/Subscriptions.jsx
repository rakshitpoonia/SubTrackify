import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import Spinner from "../components/Spinner";
import { useSubs } from "../context/SubContext";

const Subscriptions = () => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    currency: "INR",
    frequency: "monthly",
    category: "entertainment",
    paymentMethod: "",
    startDate: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // Clear field-specific error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors({ ...fieldErrors, [name]: "" });
    }

    // Clear general error and success messages
    if (error) setError("");
    if (success) setSuccess("");
  };

  const validateForm = () => {
    const errors = {};

    if (!form.name.trim()) {
      errors.name = "Subscription name is required";
    }

    if (!form.price || parseFloat(form.price) <= 0) {
      errors.price = "Please enter a valid price";
    }

    if (!form.paymentMethod.trim()) {
      errors.paymentMethod = "Payment method is required";
    }

    if (!form.startDate) {
      errors.startDate = "Start date is required";
    } else {
      // Validate start date is in the past
      const startDate = new Date(form.startDate);
      const now = new Date();
      if (startDate > now) {
        errors.startDate = "Start date must be in the past";
      }
    }

    return errors;
  };

  const { createSub } = useSubs();

  const onSubmit = async () => {
    setError("");
    setSuccess("");
    setFieldErrors({});
    setLoading(true);

    // Enhanced validation
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setError("Please fix the errors below");
      setLoading(false);
      return;
    }

    try {
      // Prepare form data with proper types
      const formData = {
        ...form,
        price: parseFloat(form.price), // Convert price to number
        startDate: new Date(form.startDate), // Ensure startDate is a Date object
      };

      // Validate conversions
      if (isNaN(formData.price)) {
        setError("Please enter a valid price");
        setLoading(false);
        return;
      }

      if (isNaN(formData.startDate.getTime())) {
        setError("Please enter a valid start date");
        setLoading(false);
        return;
      }

      // API call
      const response = await createSub(formData);

      // Show success message
      setSuccess("Subscription added successfully!");

      // Scroll to top of form to show success message
      window.scrollTo({ top: 0, behavior: "smooth" });

      // Reset form after successful submission
      setForm({
        name: "",
        price: "",
        currency: "INR",
        frequency: "monthly",
        category: "entertainment",
        paymentMethod: "",
        startDate: "",
      });

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      console.error("Error adding subscription:", err);

      // Handle different types of errors
      if (err.response?.status === 400) {
        setError("Invalid data. Please check your inputs.");
      } else if (err.response?.status === 401) {
        setError("Please log in to add subscriptions.");
      } else if (err.response?.status === 409) {
        setError("A subscription with this name already exists.");
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.message) {
        setError(err.message);
      } else {
        setError("Failed to add subscription. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout showHeader={false} showFooter={false}>
      <div className="min-h-screen bg-gray-900 text-white">
        <div className="mx-auto max-w-4xl px-6 py-10 md:py-14">
          {/* Panel */}
          <section className="relative rounded-2xl border border-white/70 p-6 md:p-10">
            {/* Title centered inside panel top */}
            <div className="mb-8 md:mb-10">
              <h2 className="text-center text-xl md:text-2xl font-semibold text-white">
                Add Subscription
              </h2>
            </div>

            <div className="space-y-6 md:space-y-8">
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-md p-3">
                  <p className="text-red-400 text-sm text-center break-words">
                    {error}
                  </p>
                </div>
              )}

              {success && (
                <div className="bg-green-500/10 border border-green-500/20 rounded-md p-3">
                  <p className="text-green-400 text-sm text-center break-words">
                    {success}
                  </p>
                </div>
              )}

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm md:text-base mb-2 text-gray-100"
                >
                  Subscription Name *
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="e.g., Netflix Premium"
                  className={`block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6 ${
                    fieldErrors.name ? "border-red-500 border" : ""
                  }`}
                />
                {fieldErrors.name && (
                  <p className="text-red-400 text-xs mt-1">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              {/* Price */}
              <div>
                <label
                  htmlFor="price"
                  className="block text-sm md:text-base mb-2 text-gray-100"
                >
                  Price *
                </label>
                <input
                  id="price"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.price}
                  onChange={onChange}
                  placeholder="19.99"
                  className={`block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6 ${
                    fieldErrors.price ? "border-red-500 border" : ""
                  }`}
                />
                {fieldErrors.price && (
                  <p className="text-red-400 text-xs mt-1">
                    {fieldErrors.price}
                  </p>
                )}
              </div>

              {/* Currency */}
              <div>
                <label
                  htmlFor="currency"
                  className="block text-sm md:text-base mb-2 text-gray-100"
                >
                  Currency
                </label>
                <select
                  id="currency"
                  name="currency"
                  value={form.currency}
                  onChange={onChange}
                  className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6 [&>option]:bg-black/80 [&>option]:text-white"
                >
                  <option value="USD">USD</option>
                  <option value="INR">INR</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>

              {/* Frequency */}
              <div>
                <label
                  htmlFor="frequency"
                  className="block text-sm md:text-base mb-2 text-gray-100"
                >
                  Billing Frequency
                </label>
                <select
                  id="frequency"
                  name="frequency"
                  value={form.frequency}
                  onChange={onChange}
                  className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6 [&>option]:bg-black/80 [&>option]:text-white"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>

              {/* Category */}
              <div>
                <label
                  htmlFor="category"
                  className="block text-sm md:text-base mb-2 text-gray-100"
                >
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={onChange}
                  className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6 [&>option]:bg-black/80 [&>option]:text-white"
                >
                  <option value="sports">Sports</option>
                  <option value="news">News</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="lifestyle">Lifestyle</option>
                  <option value="technology">Technology</option>
                  <option value="finance">Finance</option>
                  <option value="politics">Politics</option>
                  <option value="others">Others</option>
                </select>
              </div>

              {/* Payment Method */}
              <div>
                <label
                  htmlFor="paymentMethod"
                  className="block text-sm md:text-base mb-2 text-gray-100"
                >
                  Payment Method *
                </label>
                <input
                  id="paymentMethod"
                  name="paymentMethod"
                  value={form.paymentMethod}
                  onChange={onChange}
                  placeholder="e.g., Credit Card, PayPal"
                  className={`block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6 ${
                    fieldErrors.paymentMethod ? "border-red-500 border" : ""
                  }`}
                />
                {fieldErrors.paymentMethod && (
                  <p className="text-red-400 text-xs mt-1">
                    {fieldErrors.paymentMethod}
                  </p>
                )}
              </div>

              {/* Start Date */}
              <div>
                <label
                  htmlFor="startDate"
                  className="block text-sm md:text-base mb-2 text-gray-100"
                >
                  Start Date *
                </label>
                <input
                  id="startDate"
                  name="startDate"
                  type="date"
                  value={form.startDate}
                  onChange={onChange}
                  className={`block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6 [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert ${
                    fieldErrors.startDate ? "border-red-500 border" : ""
                  }`}
                />
                {fieldErrors.startDate && (
                  <p className="text-red-400 text-xs mt-1">
                    {fieldErrors.startDate}
                  </p>
                )}
              </div>

              {/* Submit Button - Centered */}
              <div className="pt-2 md:pt-4 flex justify-center">
                <button
                  onClick={onSubmit}
                  disabled={loading}
                  className="rounded-md border border-white/70 px-6 py-2 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors disabled:opacity-60 hover:cursor-pointer flex items-center gap-2 min-w-[140px] justify-center"
                >
                  {loading ? (
                    <>
                      <Spinner />
                      <span>Adding...</span>
                    </>
                  ) : (
                    "Add Subscription"
                  )}
                </button>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl"
            />
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default Subscriptions;
