import React, { useState } from "react";
import { Home, Package, Settings, LogOut, AlertCircle } from "lucide-react";
import { clearAuthToken } from "../utils/auth";
import { useUser } from "../context/UserContext";
import Spinner from "./Spinner";

const Sidebar = () => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const { user, loading, error, refreshUser } = useUser();

  const handleSignOut = () => {
    clearAuthToken();
    window.location.reload();
  };

  const menuItems = [
    { name: "Home", icon: Home, href: "/" },
    { name: "Add Subscriptions", icon: Package, href: "/add-subscription" },
    { name: "Settings", icon: Settings, href: "/settings" },
    { name: "Sign Out", icon: LogOut, isSignOut: true },
  ];

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-70 bg-slate-900 border-r border-white/10 h-screen sticky top-0">
      <div className="flex h-full flex-col">
        {/* User Profile Section */}
        <div className="border-b border-white/10 px-6 py-8">
          {loading ? (
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <div className="text-white">
                  <Spinner />
                </div>
              </div>
              <div className="flex-1">
                <div className="h-5 bg-gray-700 rounded animate-pulse mb-2"></div>
                <div className="h-4 bg-gray-700 rounded animate-pulse w-3/4"></div>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-red-500/20 flex items-center justify-center">
                <AlertCircle className="h-8 w-8 text-red-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-red-400">Error</h3>
                <p className="text-sm text-red-300 break-words">{error}</p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => refreshUser()}
                    className="text-xs text-indigo-400 hover:text-indigo-300 underline hover:cursor-pointer"
                  >
                    Retry
                  </button>
                  {typeof error === "string" &&
                    error.toLowerCase().includes("sign in") && (
                      <button
                        onClick={() => (window.location.href = "/sign-in")}
                        className="text-xs text-blue-400 hover:text-blue-300 underline hover:cursor-pointer"
                      >
                        Sign In
                      </button>
                    )}
                </div>
              </div>
            </div>
          ) : user ? (
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center overflow-hidden ring-2 ring-indigo-500/20">
                <span className="text-2xl font-bold text-white">
                  {user.name
                    ? user.name
                        .split(" ")
                        .filter(Boolean)
                        .map((word, index, arr) =>
                          index === 0 || index === arr.length - 1
                            ? word[0].toUpperCase()
                            : null
                        )
                        .join("")
                    : "U"}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">
                  {user.name || "User"}
                </h3>
                <p className="text-sm text-gray-400 break-words">
                  {user.email || "No email"}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-gray-700 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">?</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">Unknown User</h3>
                <p className="text-sm text-gray-400">No user data available</p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-6">
          <ul className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isHovered = hoveredItem === index;

              return (
                <li key={item.name}>
                  {item.isSignOut ? (
                    <button
                      onClick={handleSignOut}
                      onMouseEnter={() => setHoveredItem(index)}
                      onMouseLeave={() => setHoveredItem(null)}
                      className={`flex items-center space-x-4 rounded-xl px-5 py-3.5 text-base font-medium transition-all duration-200 w-full text-left ${
                        isHovered
                          ? "bg-indigo-500/10 text-white"
                          : "text-gray-300 hover:text-white"
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${
                          isHovered ? "text-indigo-400" : ""
                        }`}
                      />
                      <span>{item.name}</span>
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      onMouseEnter={() => setHoveredItem(index)}
                      onMouseLeave={() => setHoveredItem(null)}
                      className={`flex items-center space-x-4 rounded-xl px-5 py-3.5 text-base font-medium transition-all duration-200 ${
                        isHovered
                          ? "bg-indigo-500/10 text-white"
                          : "text-gray-300 hover:text-white"
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${
                          isHovered ? "text-indigo-400" : ""
                        }`}
                      />
                      <span>{item.name}</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer Info */}
        <div className="border-t border-white/10 px-6 py-4">
          <p className="text-xs text-gray-500 text-center">
            All Reminder Notifications will be sent via Email to registered
            Gmail account
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
