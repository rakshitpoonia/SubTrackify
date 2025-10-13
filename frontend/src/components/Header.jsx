import React from 'react';

const Header = ({ onAboutClick }) => {
  return (
    <header className="bg-gray-900 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between rounded-2xl border-2 border-white/20 bg-gray-900 px-6 py-4 sm:px-8 sm:py-5">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-indigo-400 sm:text-3xl">
              SubTrackify
            </h1>
          </div>

          {/* About Button */}
          <button onClick={onAboutClick} className="rounded-lg border-2 border-white/20 px-6 py-2 text-sm font-medium text-white transition-all hover:bg-white/5 sm:px-8 sm:text-base hover:cursor-pointer">
            About
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;