import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/apiConfig";
import { setAuthToken } from "../utils/auth";
import Spinner from "../components/Spinner";
import logoImage from "../assets/logo.png";
import Footer from "../components/Footer";

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await api.post("/auth/sign-up", formData);

      if (response.data.success) {
        // Get the token from response
        const { token } = response.data.data;

        // Store token and set up axios auth header
        setAuthToken(token);

        // Show success message briefly before redirect
        setError({ type: "success", message: response.data.message });

        // Redirect to home after a brief delay to show success message
        setTimeout(() => {
          navigate("/");
        }, 1500);
      }
    } catch (err) {
      // Handle different types of errors based on backend response structure
      if (err.response) {
        // Server responded with error - use the backend error structure
        const { error, message, statusCode } = err.response.data;
        
        // Use error message if available, otherwise use generic message
        const errorMessage = error || message || "An error occurred during registration";
        
        setError({ type: "error", message: errorMessage });

        // Handle specific error cases based on status code
        if (statusCode === 409) {
          setError({
            type: "error",
            message: "This email is already registered.",
          });
        } else if (statusCode === 400) {
          setError({
            type: "error",
            message: errorMessage,
          });
        }
      } else if (err.request) {
        // Request made but no response
        setError({
          type: "error",
          message: "No response from server. Please check your internet connection.",
        });
      } else {
        // Request setup error
        setError({
          type: "error",
          message: "Failed to make request. Please try again.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="flex min-h-screen">
        {/* Left Side - Form */}
        <div className="flex-1 flex flex-col justify-center px-4 py-8 sm:px-6 lg:px-12 xl:px-20">
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <div className="mb-8">
              {/* Add your logo image source in the src attribute */}
              <img alt="SubTrackify" src={logoImage} className="h-12 w-auto sm:h-30" />
              <h1 className="mt-6 text-xl font-bold tracking-tight text-white sm:mt-8 sm:text-4xl">
                Welcome to <span className="text-indigo-400">SubTrackify</span>
              </h1>
              <h2 className="mt-6 text-xl font-bold tracking-tight text-white sm:mt-8 sm:text-2xl">
                Create your account
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {error && (
                <div
                  className={`text-sm rounded-lg p-3 ${
                    error.type === "success"
                      ? "text-green-500 bg-green-500/10 border border-green-500/20"
                      : "text-red-500 bg-red-500/10 border border-red-500/20"
                  }`}
                >
                  {error.message}
                </div>
              )}

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-100"
                >
                  Your Name
                </label>
                <div className="mt-2">
                  <input
                    id="name"
                    placeholder="Enter your name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-100"
                >
                  Email address
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    placeholder="example@gmail.com"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-100"
                >
                  Password
                </label>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    placeholder="********"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Spinner />
                      <span>Creating Account...</span>
                    </>
                  ) : (
                    "Create Account"
                  )}
                </button>
              </div>
            </form>
            <p className="mt-6 text-center text-sm text-gray-400">
              Already a User?{" "}
              <Link
                className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                to="/sign-in"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>

        {/* Right Side - Hero Section */}
        <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-gray-900">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent"></div>

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center px-12 xl:px-16 2xl:px-24">
            <div className="max-w-xl">
              <h1 className="text-4xl xl:text-5xl 2xl:text-6xl font-bold mb-4 text-white leading-tight">
                Track every subscription in{" "}
                <span className="text-indigo-400">one place</span>
              </h1>

              <p className="text-base xl:text-lg text-gray-300 mb-6 leading-relaxed max-w-md">
                Manage all your subscription with ease and never miss a
                subscription renewal again.
              </p>

              {/* Mock Phone Display */}
              <div className="relative w-72 h-80 mx-auto lg:ml-0">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl transform rotate-3 opacity-50"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl shadow-2xl p-2">
                  <div className="bg-gradient-to-br from-gray-900 to-slate-900 rounded-2xl h-full p-4 overflow-hidden">
                    {/* Mock status bar */}
                    <div className="flex justify-between items-center text-xs text-gray-400 mb-4">
                      <span>9:41</span>
                      <div className="flex gap-1">
                        <div className="w-4 h-3 border border-gray-400 rounded-sm"></div>
                      </div>
                    </div>

                    {/* Mock subscription cards */}
                    <div className="space-y-2">
                      <div className="bg-gradient-to-r from-red-500/20 to-red-600/10 border border-red-500/30 rounded-lg p-2 flex items-center gap-2">
                        <div className="w-6 h-6 bg-red-500 rounded"></div>
                        <div className="flex-1">
                          <div className="text-xs text-white font-medium">
                            Netflix
                          </div>
                          <div className="text-xs text-gray-400">
                            ₹199/month
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-500/30 rounded-lg p-2 flex items-center gap-2">
                        <div className="w-6 h-6 bg-green-500 rounded"></div>
                        <div className="flex-1">
                          <div className="text-xs text-white font-medium">
                            Spotify
                          </div>
                          <div className="text-xs text-gray-400">
                            ₹119/month
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-blue-500/20 to-blue-600/10 border border-blue-500/30 rounded-lg p-2 flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-500 rounded"></div>
                        <div className="flex-1">
                          <div className="text-xs text-white font-medium">
                            Prime Video
                          </div>
                          <div className="text-xs text-gray-400">
                            ₹299/month
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-purple-500/20 to-purple-600/10 border border-purple-500/30 rounded-lg p-2 flex items-center gap-2">
                        <div className="w-6 h-6 bg-purple-500 rounded"></div>
                        <div className="flex-1">
                          <div className="text-xs text-white font-medium">
                            Disney+
                          </div>
                          <div className="text-xs text-gray-400">
                            ₹149/month
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Mock chart area */}
                    <div className="mt-4 bg-gray-800/50 rounded-lg p-2 h-20 flex items-end justify-around gap-1">
                      <div
                        className="w-6 bg-indigo-500 rounded-t"
                        style={{ height: "40%" }}
                      ></div>
                      <div
                        className="w-6 bg-indigo-500 rounded-t"
                        style={{ height: "70%" }}
                      ></div>
                      <div
                        className="w-6 bg-indigo-500 rounded-t"
                        style={{ height: "50%" }}
                      ></div>
                      <div
                        className="w-6 bg-indigo-500 rounded-t"
                        style={{ height: "90%" }}
                      ></div>
                      <div
                        className="w-6 bg-indigo-500 rounded-t"
                        style={{ height: "60%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SignUp;
