import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import Spinner from "../components/Spinner";
import api from "../api/apiConfig";
import { clearAuthToken } from "../utils/auth";
import { useUser } from "../context/UserContext";

const Settings = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const { user, userId, isInitialized } = useUser();

  // populate form once user is available from context
  useEffect(() => {
    if (isInitialized && user) {
      setForm({
        name: user.name || "",
        email: user.email || "",
        password: "",
      });
    }
    if (isInitialized && !user) {
      setError("Please sign in to edit your profile.");
    }
  }, [isInitialized, user]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Send update request directly
      const res = await api.put(`/users/${userId}`, form);

      console.log("User updated:", res.data.data);
      alert("Profile updated successfully.");

      // Clear password field after update
      setForm((prev) => ({ ...prev, password: "" }));
    } catch (e) {
      console.error("Error updating profile:", e);
      if (e.response) {
        setError(e.response.data?.message || "Failed to update profile.");
      } else {
        setError(e.message || "Unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async () => {
    setIsDeleting(true);
    setError(null);

    try {
      const res = await api.delete(`/users/${userId}`);
      console.log("Account deleted:", res.data);
      alert("Your account has been deleted successfully.");
      clearAuthToken();
      window.location.href = "/sign-in";
    } catch (e) {
      console.error("Error deleting user:", e);
      if (e.response) {
        setError(e.response.data?.message || "Failed to delete account.");
      } else {
        setError(e.message || "Unexpected error occurred.");
      }
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };
  return (
    <Layout showHeader={false} showFooter={false}>
      <div className="mx-auto max-w-4xl px-6 py-10 md:py-14">
        {/* Header outside the panel, top-left */}
        <h1 className="text-pretty text-2xl md:text-3xl font-semibold mb-6 text-white">
          User Profile
        </h1>

        {/* Panel */}
        <section className="relative rounded-2xl border border-white/70 p-6 md:p-10">
          {/* Title centered inside panel top */}
          <div className="mb-8 md:mb-10">
            <h2 className="text-center text-xl md:text-2xl font-semibold text-white">
              Update Profile
            </h2>
          </div>

          {loading ? (
            <div className="flex flex-col justify-center items-center py-10">
              <Spinner />
              <p className="mt-3 text-gray-400">Loading...</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-6 md:space-y-8">
              {error && (
                <p className="text-red-500 text-sm text-center break-words">
                  {error}
                </p>
              )}

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm md:text-base mb-2 text-gray-100"
                >
                  Update Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your name"
                  className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm md:text-base mb-2 text-gray-100"
                >
                  Update Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@example.com"
                  className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6"
                />
              </div>

              {/* New Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm md:text-base mb-2 text-gray-100"
                >
                  New Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={onChange}
                  placeholder="********"
                  className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6"
                />
              </div>

              {/* Actions row: Update left, Delete right */}
              <div className="pt-2 md:pt-4 flex items-center justify-between">
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-md border border-white/70 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors disabled:opacity-60 hover:cursor-pointer"
                >
                  {loading ? "Updating..." : "Update"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="rounded-md border border-white/70 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors hover:cursor-pointer"
                >
                  Delete Account
                </button>
              </div>
            </form>
          )}

          {/* Delete confirmation modal */}
          {showDeleteConfirm && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute inset-0 bg-black/50" />
              <div className="relative z-10 max-w-sm w-full bg-slate-900 border border-slate-700 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">
                  Confirm account deletion
                </h4>
                <p className="text-sm text-gray-300 mb-4">
                  Are you sure you want to delete your account? This action is
                  permanent and cannot be undone. All your subscriptions and
                  data will be permanently removed.
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-sm text-gray-300 hover:bg-slate-800/90 cursor-pointer"
                    disabled={isDeleting}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={onDelete}
                    className="px-3 py-1 rounded bg-red-600 text-sm text-white hover:bg-red-700 disabled:opacity-60 cursor-pointer"
                    disabled={isDeleting}
                  >
                    {isDeleting ? <Spinner size="sm" /> : "Delete Account"}
                  </button>
                </div>
              </div>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl"
          />
        </section>
      </div>
    </Layout>
  );
};

export default Settings;
