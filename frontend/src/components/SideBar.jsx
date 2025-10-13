import React, { useState } from 'react';
import { Home, Package, Settings, LogOut } from 'lucide-react';
import { clearAuthToken } from '../utils/auth';

const Sidebar = () => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const handleSignOut = () => {
    clearAuthToken();
    window.location.reload();
  };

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
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center overflow-hidden ring-2 ring-indigo-500/20">
              <span className="text-2xl font-bold text-white">JD</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white">Jhon Doe</h3>
              <p className="text-sm text-gray-400">jhondoe100@gmail.com</p>
            </div>
          </div>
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