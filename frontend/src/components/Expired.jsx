const Expired = () => {
    return (
      <div className="w-full">
        <h2 className="text-2xl font-bold text-white mb-6">All Expired Subscriptions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="rounded-xl border-2 border-red-900/50 bg-red-950/20 p-6 hover:border-red-800 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-2">Subscription 4</h3>
            <p className="text-red-400 text-sm">Expired • 5 days ago</p>
          </div>
          <div className="rounded-xl border-2 border-red-900/50 bg-red-950/20 p-6 hover:border-red-800 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-2">Subscription 5</h3>
            <p className="text-red-400 text-sm">Expired • 12 days ago</p>
          </div>
        </div>
      </div>
    )
  }
  export default Expired;
  