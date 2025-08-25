import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  CreditCard, 
  Calendar, 
  AlertCircle, 
  ArrowRight,
  Award,
  TrendingUp
} from 'lucide-react';
import { SubscriptionPlan } from '../../data/userModels';
import { subscriptionPlans } from '../../data/mockOrganizationData';

interface SubscriptionPlansProps {
  currentPlan: SubscriptionPlan;
  onChangePlan?: (planId: string) => void;
  onRenewPlan?: (planId: string) => void;
  onCancelPlan?: (planId: string) => void;
}

const SubscriptionPlans: React.FC<SubscriptionPlansProps> = ({
  currentPlan,
  onChangePlan,
  onRenewPlan,
  onCancelPlan
}) => {
  const [showConfirmCancel, setShowConfirmCancel] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

  const handlePlanSelect = (planId: string) => {
    setSelectedPlanId(planId);
  };

  const handleChangePlan = () => {
    if (selectedPlanId && onChangePlan) {
      onChangePlan(selectedPlanId);
      setSelectedPlanId(null);
    }
  };

  const handleRenewPlan = () => {
    if (onRenewPlan) {
      onRenewPlan(currentPlan.planId);
    }
  };

  const handleCancelPlan = () => {
    if (onCancelPlan) {
      onCancelPlan(currentPlan.planId);
      setShowConfirmCancel(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const daysRemaining = () => {
    const endDate = new Date(currentPlan.endDate);
    const today = new Date();
    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getPlanStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-success-100 text-success-800';
      case 'canceled':
        return 'bg-danger-100 text-danger-800';
      case 'past_due':
        return 'bg-warning-100 text-warning-800';
      case 'trialing':
        return 'bg-info-100 text-info-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      {/* Current Plan Summary */}
      <div className="bg-white rounded-xl shadow-card border border-gray-100 p-6 transition-all duration-300 hover:shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 flex items-center">
              <Award size={20} className="mr-2 text-primary-500" />
              Current Subscription
            </h2>
            <div className="mt-4 flex items-center">
              <h3 className="text-2xl font-bold text-gray-900">{currentPlan.name} Plan</h3>
              <span className={`ml-3 px-2.5 py-0.5 rounded-full text-xs font-medium ${getPlanStatusColor(currentPlan.status)}`}>
                {currentPlan.status.replace('_', ' ').toUpperCase()}
              </span>
            </div>
            <p className="mt-2 text-gray-600">
              {currentPlan.price === 0 
                ? 'Free plan with basic features' 
                : `$${currentPlan.price.toFixed(2)}/${currentPlan.billingCycle}`}
            </p>
          </div>
          
          <div className="mt-4 md:mt-0 space-y-2">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar size={16} className="mr-2 text-primary-400" />
              <span>Renews on {formatDate(currentPlan.endDate)}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <TrendingUp size={16} className="mr-2 text-primary-400" />
              <span>{currentPlan.contestsRemaining} of {currentPlan.contestsLimit} contests remaining</span>
            </div>
            {daysRemaining() <= 30 && (
              <div className="flex items-center text-sm text-primary-600 font-medium">
                <AlertCircle size={16} className="mr-2" />
                <span>{daysRemaining()} days until renewal</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-6 border-t border-gray-100 pt-4">
          <div className="flex flex-wrap gap-2">
            {currentPlan.autoRenew ? (
              <button
                onClick={() => setShowConfirmCancel(true)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200 shadow-sm"
              >
                Cancel Subscription
              </button>
            ) : (
              <button
                onClick={handleRenewPlan}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-sm"
              >
                Renew Subscription
              </button>
            )}
          </div>
          
          {showConfirmCancel && (
            <div className="mt-4 p-4 bg-danger-50 rounded-lg shadow-sm transition-all duration-200">
              <div className="flex items-start">
                <AlertCircle size={20} className="text-danger-600 mr-3 mt-0.5" />
                <div>
                  <h4 className="text-danger-800 font-medium">Cancel Subscription?</h4>
                  <p className="text-sm text-danger-700 mt-1">
                    Your subscription will remain active until {formatDate(currentPlan.endDate)}. After that, you'll be downgraded to the Free plan.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => setShowConfirmCancel(false)}
                      className="px-3 py-1.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 text-sm transition-all duration-200 shadow-sm"
                    >
                      Keep Subscription
                    </button>
                    <button
                      onClick={handleCancelPlan}
                      className="px-3 py-1.5 bg-danger-600 text-white rounded-lg hover:bg-danger-700 text-sm transition-all duration-200 shadow-sm"
                    >
                      Confirm Cancellation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Available Plans */}
      <div className="bg-white rounded-xl shadow-card border border-gray-100 p-6 transition-all duration-300 hover:shadow-lg">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 transition-all duration-200">Available Plans</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subscriptionPlans.map((plan) => (
            <motion.div
              key={plan.id}
              whileHover={{ y: -5 }}
              className={`border rounded-lg overflow-hidden ${
                plan.recommended 
                  ? 'border-primary-500 shadow-md' 
                  : 'border-gray-200'
              } ${
                selectedPlanId === plan.id
                  ? 'ring-2 ring-primary-500'
                  : ''
              } ${
                currentPlan.name === plan.name
                  ? 'bg-primary-50'
                  : 'bg-white'
              }`}
            >
              {plan.recommended && (
                <div className="bg-primary-600 text-white text-center py-1 text-xs font-medium">
                  RECOMMENDED
                </div>
              )}
              
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
                <div className="mt-2">
                  <span className="text-2xl font-bold text-gray-900">${plan.price.toFixed(2)}</span>
                  <span className="text-gray-600">/{plan.billingCycle}</span>
                </div>
                
                <ul className="mt-4 space-y-2">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check size={16} className="text-success-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-6">
                  {currentPlan.name === plan.name ? (
                    <button
                      disabled
                      className="w-full py-2 bg-gray-100 text-gray-500 rounded-lg font-medium cursor-not-allowed transition-all duration-200"
                    >
                      Current Plan
                    </button>
                  ) : (
                    <button
                      onClick={() => handlePlanSelect(plan.id)}
                      className={`w-full py-2 rounded-lg font-medium transition-all duration-200 shadow-sm ${
                        selectedPlanId === plan.id
                          ? 'bg-primary-600 text-white'
                          : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                      }`}
                    >
                      Select Plan
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {selectedPlanId && (
          <div className="mt-8 flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleChangePlan}
              className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-sm"
            >
              <CreditCard size={18} />
              <span>Upgrade Subscription</span>
              <ArrowRight size={18} />
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionPlans;
