import React from "react";
import { Link } from "react-router-dom";

const SignIn = () => {  
  return (
    <>
      <div className="bg-gray-900 min-h-screen">
        <div className="flex min-h-full flex-col justify-center px-4 py-8 sm:px-6 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            {/* Add your logo image source in the src attribute */}
            <img alt="SubTrackify" className="mx-auto h-8 w-auto sm:h-10" />
            <h2 className="mt-6 text-center text-xl font-bold tracking-tight text-white sm:mt-10 sm:text-2xl/9">
              Sign in to your account
            </h2>
          </div>
          <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-sm sm:mt-10">
            <form action="#" method="POST" className="space-y-4 sm:space-y-6">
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
                    autoComplete="current-password"
                    className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6"
                  />
                </div>
              </div>
              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:py-1.5 sm:text-sm/6"
                >
                  Sign in
                </button>
              </div>
            </form>
            <p className="mt-6 text-center text-xs text-gray-400 sm:mt-10 sm:text-sm/6">
              Not a member?{" "}
              <Link
                className="font-semibold text-indigo-400 hover:text-indigo-300"
                to="/"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
