import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/ApiService';

interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  isPopular?: boolean;
}

export default function SubscriptionManagementPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [cancelingSubscription, setCancelingSubscription] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'month' | 'year'>('month');
  
  useEffect(() => {
    const fetchSubscriptionPlans = async () => {
      try {
        const plansData = await apiService.getSubscriptionPlans();
        setPlans(plansData);
      } catch (error) {
        console.error('Failed to fetch subscription plans:', error);
        toast.error('Failed to load subscription plans');
      } finally {
        setLoading(false);
      }
    };
    
    fetchSubscriptionPlans();
  }, []);
  
  const handleSubscribe = async (planId: string) => {
    if (!user) {
      navigate('/auth/login', { state: { returnTo: '/subscription-management' } });
      return;
    }
    
    setProcessingId(planId);
    
    try {
      const { subscriptionId } = await apiService.createSubscription(planId);
      
      // In a real implementation, you would use Stripe.js to confirm the setup
      // For this example, we'll simulate a successful subscription
      
      // Simulate subscription confirmation
      setTimeout(() => {
        // Update user with new subscription info
        updateUser({
          subscription: {
            id: subscriptionId,
            status: 'active',
            planName: plans.find(p => p.id === planId)?.name || 'Premium Plan',
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
          }
        });
        
        toast.success('Subscription activated successfully!');
        setProcessingId(null);
      }, 2000);
      
    } catch (error) {
      console.error('Failed to create subscription:', error);
      toast.error('Failed to process subscription');
      setProcessingId(null);
    }
  };
  
  const handleCancelSubscription = async () => {
    if (!user?.subscription?.id) return;
    
    setCancelingSubscription(true);
    
    try {
      await apiService.cancelSubscription(user.subscription.id);
      
      // Update user with cancelled subscription
      updateUser({
        subscription: {
          ...user.subscription,
          status: 'cancelled',
        }
      });
      
      toast.success('Subscription cancelled successfully');
    } catch (error) {
      console.error('Failed to cancel subscription:', error);
      toast.error('Failed to cancel subscription');
    } finally {
      setCancelingSubscription(false);
    }
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-blue-600 animate-spin"></div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">Subscription Plans</h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Choose the perfect plan to enhance your voting experience with premium features and benefits.
          </p>
          
          {/* Billing cycle toggle */}
          <div className="mt-6 inline-flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
            <button
              onClick={() => setBillingCycle('month')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                billingCycle === 'month'
                  ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-300'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('year')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                billingCycle === 'year'
                  ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-300'
              }`}
            >
              Yearly <span className="text-green-500 text-xs ml-1">Save 20%</span>
            </button>
          </div>
        </div>
        
        {/* Subscription Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans
            .filter(plan => plan.interval === billingCycle)
            .map(plan => (
              <div
                key={plan.id}
                className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden border ${
                  plan.isPopular ? 'border-blue-500' : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                {plan.isPopular && (
                  <div className="bg-blue-500 text-white text-center py-1 text-sm font-medium">
                    Most Popular
                  </div>
                )}
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{plan.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-3xl font-bold">${plan.price}</span>
                    <span className="text-gray-500 dark:text-gray-400">/{plan.interval}</span>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg
                          className="w-5 h-5 text-green-500 mr-2 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                          ></path>
                        </svg>
                        <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button
                    onClick={() => handleSubscribe(plan.id)}
                    disabled={
                      processingId === plan.id ||
                      (user?.subscription?.status === 'active' &&
                        user?.subscription?.planName === plan.name)
                    }
                    className={`w-full py-3 rounded-md font-medium ${
                      user?.subscription?.status === 'active' &&
                      user?.subscription?.planName === plan.name
                        ? 'bg-green-100 text-green-800 cursor-default'
                        : plan.isPopular
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white'
                    }`}
                  >
                    {processingId === plan.id ? (
                      <span className="flex items-center justify-center">
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Processing...
                      </span>
                    ) : user?.subscription?.status === 'active' &&
                      user?.subscription?.planName === plan.name ? (
                      'Current Plan'
                    ) : (
                      'Subscribe'
                    )}
                  </button>
                </div>
              </div>
            ))}
        </div>
        
        {/* Current Subscription Info */}
        {user?.subscription && (
          <div className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Your Current Subscription</h2>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="font-medium">Plan:</span> {user.subscription.planName}
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="font-medium">Status:</span>{' '}
                  <span
                    className={
                      user.subscription.status === 'active'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }
                  >
                    {user.subscription.status.charAt(0).toUpperCase() +
                      user.subscription.status.slice(1)}
                  </span>
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="font-medium">Expires:</span>{' '}
                  {new Date(user.subscription.expiresAt).toLocaleDateString()}
                </p>
              </div>
              
              {user.subscription.status === 'active' && (
                <button
                  onClick={handleCancelSubscription}
                  disabled={cancelingSubscription}
                  className="mt-4 md:mt-0 bg-red-100 hover:bg-red-200 text-red-700 py-2 px-4 rounded-md font-medium"
                >
                  {cancelingSubscription ? 'Cancelling...' : 'Cancel Subscription'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
