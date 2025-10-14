import React from 'react';
import Sidebar from './SideBar';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children, showHeader = true, showFooter = true, onAboutClick }) => {
  return (
    <div className="flex min-h-screen bg-slate-900">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-h-screen">
        {/* Header */}
        {showHeader && <Header onAboutClick={onAboutClick} />}
        
        {/* Main Content */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 bg-gray-900/10">
          {children}
        </main>
        
        {/* Footer */}
        {showFooter && <Footer />}
      </div>
    </div>
  );
};

export default Layout;
