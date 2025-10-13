import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/apiConfig";
import { setAuthToken } from "../utils/auth";
import Spinner from "../components/Spinner";
import logoImage from "../assets/logo.png";
import Footer from "../components/Footer";

const SignIn = () => {  

  const [formData, setFormData] = useState({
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
    
    // Clear error when user starts typing again
    if (error) {
      setError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await api.post("/auth/sign-in", formData);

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
        
        // Handle specific error cases based on status code
        if (statusCode === 401) {
          setError({
            type: "error",
            message: "Invalid email or password. Please try again.",
          });
        } else if (statusCode === 404) {
          setError({
            type: "error",
            message: "No account found with this email address.",
          });
        } else if (statusCode === 400) {
          // Use error message if available, otherwise use generic message
          const errorMessage = error || message || "An error occurred during sign in";
          setError({
            type: "error",
            message: errorMessage,
          });
        } else {
          // Use error message if available, otherwise use generic message
          const errorMessage = error || message || "An error occurred during sign in";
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
    <>
      <div className="bg-gray-900 min-h-screen">
        <div className="flex min-h-full flex-col justify-center px-4 py-8 sm:px-6 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            {/* Add your logo image source in the src attribute */}
            <img alt="SubTrackify" src={logoImage} className="mx-auto h-14 w-auto sm:h-33" />
            <div className="flex justify-center">
            <h1 className="mt-6 text-xl font-bold tracking-tight text-white sm:mt-8 sm:text-4xl whitespace-nowrap   ">
              Welcome back to <span className="text-indigo-400">SubTrackify</span>
            </h1>
          </div>
            <h2 className="mt-6 text-center text-xl font-bold tracking-tight text-white sm:mt-10 sm:text-2xl/9">
              Sign in to your account
            </h2>
          </div>
          <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-sm sm:mt-10">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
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
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-100 sm:text-sm/6"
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
                    className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-100 sm:text-sm/6"
                  >
                    Password
                  </label>
                </div>
                <div className="mt-2">
                  <input
                    id="password"
                    placeholder="********"
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6"
                  />
                </div>
              </div>
              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed sm:py-1.5 sm:text-sm/6 hover:cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Spinner />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    "Sign in"
                  )}
                </button>
              </div>
            </form>
            <p className="mt-6 text-center text-xs text-gray-400 sm:mt-10 sm:text-sm/6 ">
              Not a member?{" "}
              <Link
                className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                to="/sign-up"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
       <Footer/>         
    </>
  );
};

export default SignIn;
