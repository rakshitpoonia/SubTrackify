const Insights = () => {
    return (
      <div className="w-full">
        <h2 className="text-2xl font-bold text-white mb-6">Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border-2 border-slate-600 bg-slate-900/30 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Total Subscriptions</span>
                <span className="text-white font-bold text-xl">8</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Active</span>
                <span className="text-green-400 font-bold text-xl">3</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Expired</span>
                <span className="text-red-400 font-bold text-xl">2</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Upcoming Renewals</span>
                <span className="text-yellow-400 font-bold text-xl">3</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl border-2 border-slate-600 bg-slate-900/30 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Monthly Spend</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Total Monthly Cost</span>
                <span className="text-white font-bold text-xl">$198.97</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Average per Subscription</span>
                <span className="text-white font-bold text-xl">$24.87</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Highest Cost</span>
                <span className="text-white font-bold text-xl">$49.99</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
  export default Insights;  