const UpcomingRenewals = () => {
    return (
      <div className="w-full">
        <h2 className="text-2xl font-bold text-white mb-6">Upcoming Renewals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="rounded-xl border-2 border-yellow-900/50 bg-yellow-950/20 p-6 hover:border-yellow-800 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-2">Subscription 6</h3>
            <p className="text-yellow-400 text-sm">Renews in 2 days • $29.99/month</p>
          </div>
          <div className="rounded-xl border-2 border-yellow-900/50 bg-yellow-950/20 p-6 hover:border-yellow-800 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-2">Subscription 7</h3>
            <p className="text-yellow-400 text-sm">Renews in 3 days • $49.99/month</p>
          </div>
          <div className="rounded-xl border-2 border-yellow-900/50 bg-yellow-950/20 p-6 hover:border-yellow-800 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-2">Subscription 8</h3>
            <p className="text-yellow-400 text-sm">Renews in 5 days • $19.99/month</p>
          </div>
        </div>
      </div>
    )
  }
  export default UpcomingRenewals;
  