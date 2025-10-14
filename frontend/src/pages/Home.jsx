import React, { useRef } from 'react';
import Layout from '../components/Layout';

const Home = () => {
  const footerRef = useRef(null);
  const scrollToFooter = () => {
    footerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Layout onAboutClick={scrollToFooter}>
      <div className="w-full h-full">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        
        {/* Dashboard content */}
        <div className="rounded-2xl border-2 border-slate-700/50 bg-slate-900/50 p-8 min-h-[400px]">
          <p className="text-gray-300">Your subscriptions will appear here.</p>
        </div>
      </div>
      <div ref={footerRef} />
    </Layout>
  );
};

export default Home;