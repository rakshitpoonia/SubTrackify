import React, { useState, useEffect } from 'react';
import { Home, Package, Settings, LogOut, AlertCircle } from 'lucide-react';
import { clearAuthToken, getUserFromToken, isAuthenticated } from '../utils/auth';
import api from "../api/apiConfig";
import Spinner from './Spinner';


const Sidebar = () => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const handleSignOut = () => {
    clearAuthToken();
    window.location.reload();
  };


const [user, setUser] = useState(null);
const [error, setError] = useState(null);
const [loading, setLoading] = useState(true);

const fetchUser = async () => {
  try {
    setLoading(true);
    setError(null);
    
    // Check if user is authenticated first
    if (!isAuthenticated()) {
      setError("Please sign in to view your profile");
      setLoading(false);
      return;
    }
    
    const decoded = getUserFromToken();
    if (!decoded || !(decoded.id || decoded.userId)) {
      setError("Invalid token. Please sign in again.");
      setLoading(false);
      return;
    }

    const res = await api.get(`/users/${decoded.userId}`); // token auto-handled by middleware/interceptor
    setUser(res.data.data); // Backend returns { success: true, data: user }
    setError(null); // clear previous errors if any
  } catch (e) {
    console.error("Error in fetchUser:", e);
    if (e.response) {
      // Backend responded with an error (middleware rejection, etc.)
      if (e.response.status === 401) {
        setError("Session expired. Please sign in again.");
        clearAuthToken(); // Clear invalid token
      } else {
        setError(e.response.data?.message || "Authentication failed. Please sign in again.");
      }
    } else if (e.request) {
      // Request made but no response
      setError("No response from server. Check your connection.");
    } else {
      // Something else went wrong in setup
      setError(e.message || "Unexpected error occurred.");
    }
  } finally {
    setLoading(false);
  }
};

// Fetch user data on component mount
useEffect(() => {
  fetchUser();
}, []);

  const menuItems = [
    { name: 'Home', icon: Home, href: '/' },
    { name: 'Add Subscriptions', icon: Package, href: '/add-subscription' },
    { name: 'Settings', icon: Settings, href: '/settings' },
    { name: 'Sign Out', icon: LogOut, isSignOut: true },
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
                    onClick={fetchUser}
                    className="text-xs text-indigo-400 hover:text-indigo-300 underline hover:cursor-pointer"
                  >
                    Retry
                  </button>
                  {error.includes("sign in") && (
                    <button 
                      onClick={() => window.location.href = "/sign-in"}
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
                      index === 0 || index === arr.length - 1 ? word[0].toUpperCase() : null
                    )
                    .join("")
                  : "U"}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">
                  {user.name || 'User'}
                </h3>
                <p className="text-sm text-gray-400 break-words">
                  {user.email || 'No email'}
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
                          ? 'bg-indigo-500/10 text-white'
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${isHovered ? 'text-indigo-400' : ''}`} />
                      <span>{item.name}</span>
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      onMouseEnter={() => setHoveredItem(index)}
                      onMouseLeave={() => setHoveredItem(null)}
                      className={`flex items-center space-x-4 rounded-xl px-5 py-3.5 text-base font-medium transition-all duration-200 ${
                        isHovered
                          ? 'bg-indigo-500/10 text-white'
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${isHovered ? 'text-indigo-400' : ''}`} />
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
            SubTrackify v1.0.0
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;