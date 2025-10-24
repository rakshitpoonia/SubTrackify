import PropTypes from 'prop-types';

const SubscriptionCard = ({ 
  subscription, 
  status = 'active', 
  className = '',
  onClick 
}) => {
  // Define styling based on status
  const getStatusStyles = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return {
          container: 'border-slate-600 bg-slate-900/30 hover:border-slate-500',
          text: 'text-gray-400'
        };
      case 'expired':
        return {
          container: 'border-red-900/50 bg-red-950/20 hover:border-red-800',
          text: 'text-red-400'
        };
      case 'upcoming':
        return {
          container: 'border-yellow-900/50 bg-yellow-950/20 hover:border-yellow-800',
          text: 'text-yellow-400'
        };
      default:
        return {
          container: 'border-slate-600 bg-slate-900/30 hover:border-slate-500',
          text: 'text-gray-400'
        };
    }
  };

  // Generate status text based on subscription data and status
  const getStatusText = (subscription, status) => {
    if (!subscription) return 'Unknown status';
    
    const now = new Date();
    const renewalDate = new Date(subscription.renewalDate);
    const daysUntilRenewal = Math.ceil((renewalDate - now) / (1000 * 60 * 60 * 24));
    const daysSinceExpired = Math.ceil((now - renewalDate) / (1000 * 60 * 60 * 24));
    
    // Format currency based on subscription currency
    const formatPrice = (price, currency) => {
      if (!price) return '';
      
      switch (currency) {
        case 'USD':
          return `$${price.toFixed(2)}`;
        case 'EUR':
          return `€${price.toFixed(2)}`;
        case 'INR':
          return `₹${price.toFixed(2)}`;
        default:
          return `$${price.toFixed(2)}`;
      }
    };
    
    switch (status.toLowerCase()) {
      case 'active':
        if (daysUntilRenewal > 0) {
          return `Renews in ${daysUntilRenewal} days`;
        }
        return 'Active';
      case 'expired':
        if (daysSinceExpired > 0) {
          return `Expired • ${daysSinceExpired} days ago`;
        }
        return 'Expired';
      case 'upcoming':
        if (daysUntilRenewal > 0 && subscription.price) {
          const formattedPrice = formatPrice(subscription.price, subscription.currency);
          return `Renews in ${daysUntilRenewal} days • ${formattedPrice}/${subscription.frequency || 'month'}`;
        }
        return 'Upcoming renewal';
      default:
        return 'Unknown status';
    }
  };

  const styles = getStatusStyles(status);
  const statusText = getStatusText(subscription, status);

  return (
    <div 
      className={`rounded-xl border-2 ${styles.container} p-6 transition-colors cursor-pointer ${className}`}
      onClick={onClick}
    >
      <h3 className="text-lg font-semibold text-white mb-2">
        {subscription?.name || 'Subscription'}
      </h3>
      <p className={`${styles.text} text-sm`}>
        {statusText}
      </p>
    </div>
  );
};

SubscriptionCard.propTypes = {
  subscription: PropTypes.shape({
    id: PropTypes.string,
    _id: PropTypes.string,
    name: PropTypes.string,
    price: PropTypes.number,
    currency: PropTypes.string,
    frequency: PropTypes.string,
    category: PropTypes.string,
    paymentMethod: PropTypes.string,
    status: PropTypes.string,
    startDate: PropTypes.string,
    renewalDate: PropTypes.string,
    user: PropTypes.string
  }),
  status: PropTypes.oneOf(['active', 'expired', 'upcoming']),
  className: PropTypes.string,
  onClick: PropTypes.func
};

export default SubscriptionCard;
