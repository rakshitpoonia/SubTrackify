import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/SideBar';
import { useRef } from "react";


const Home = () => {
  const footerRef = useRef(null);
  const scrollToFooter = () => {
    footerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen bg-slate-900">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-h-screen">
        {/* Header */}
        <Header onAboutClick={scrollToFooter} />
        
        {/* Main Content - Dashboard Area */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 bg-slate-800">
          <div className="w-full h-full">
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            
            {/* Dashboard content */}
            <div className="rounded-2xl border-2 border-slate-700/50 bg-slate-900/50 p-8 min-h-[400px]">
              <p className="text-gray-300">Your subscriptions will appear here.</p>
            </div>
          </div>
        </main>
        
        {/* Footer */}
        <div ref={footerRef}>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Home;