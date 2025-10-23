import React, { useRef, useState } from "react";
import Layout from "../components/Layout";
import Active from "../components/Active";
import Expired from "../components/Expired";
import UpcomingRenewals from "../components/UpcomingRenewals";
import Insights from "../components/Insights";

const Home = () => {
  const [activeTab, setActiveTab] = useState("active");
  const tabs = [
    { id: "active", label: "Active", component: Active },
    { id: "expired", label: "Expired", component: Expired },
    { id: "upcoming", label: "Upcoming Renewals", component: UpcomingRenewals },
    { id: "insights", label: "Insights", component: Insights },
  ];

  const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component;

  const footerRef = useRef(null);
  const scrollToFooter = () => {
    footerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Layout onAboutClick={scrollToFooter}>
      <div className="w-full h-full">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>

        {/* Tab Navigation */}
        <div className="rounded-2xl border-2 border-slate-700/50 bg-slate-900/50 p-8 mb-8">
          <div className="flex flex-wrap gap-4 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 rounded-lg border-2 font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? "border-white bg-slate-800 text-white shadow-lg shadow-white/20"
                    : "border-slate-600 bg-transparent text-gray-300 hover:border-slate-500 hover:text-white hover:cursor-pointer"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="rounded-2xl border-2 border-slate-700/50 bg-slate-900/30 p-8 min-h-[400px] animate-fadeIn">
            {ActiveComponent && <ActiveComponent />}
          </div>
        </div>
      </div>
      <div ref={footerRef} />
    </Layout>
  );
};

export default Home;
