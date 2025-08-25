import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { toast } from 'sonner';
import MainLayout from '../components/layout/MainLayout';

interface PricingTier {
  name: string;
  description: string;
  price: string;
  frequency: string;
  features: string[];
  cta: string;
  mostPopular?: boolean;
}

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  
  const pricingTiers: PricingTier[] = [
    {
      name: 'Free',
      description: 'Perfect for getting started with basic contests',
      price: billingCycle === 'monthly' ? '$0' : '$0',
      frequency: '/month',
      features: [
        'Create up to 3 contests',
        'Up to 100 votes per contest',
        'Basic analytics',
        'Email support',
        'Standard templates'
      ],
      cta: 'Start for free'
    },
    {
      name: 'Standard',
      description: 'For growing creators with more engagement',
      price: billingCycle === 'monthly' ? '$19' : '$15',
      frequency: '/month',
      features: [
        'Create up to 20 contests',
        'Up to 5,000 votes per contest',
        'Advanced analytics',
        'Priority email support',
        'Custom branding',
        'Export results',
        'Remove PlayVote branding'
      ],
      cta: 'Start free trial',
      mostPopular: true
    },
    {
      name: 'Premium',
      description: 'For professionals with large audiences',
      price: billingCycle === 'monthly' ? '$49' : '$39',
      frequency: '/month',
      features: [
        'Unlimited contests',
        'Unlimited votes',
        'Full analytics suite',
        'Priority phone support',
        'Custom branding',
        'API access',
        'Dedicated account manager',
        'SSO integration',
        'Custom domain'
      ],
      cta: 'Contact sales'
    }
  ];
  
  const handleSelectPlan = (planName: string) => {
    if (planName === 'Free') {
      toast.success('Free plan selected! You can start creating contests right away.');
    } else if (planName === 'Standard') {
      toast.success('Standard plan selected! Enjoy your 14-day free trial.');
    } else {
      toast.success('Our sales team will contact you shortly about the Premium plan.');
    }
  };
  
  return (
    <MainLayout>
      <div className="bg-white">
        {/* Hero section */}
        <div className="px-4 pt-16 pb-12 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="max-w-2xl mx-auto mt-5 text-xl text-gray-500">
            Choose the perfect plan for your audience engagement needs
          </p>
          
          {/* Toggle between monthly and yearly billing */}
          <div className="flex justify-center mt-12">
            <div className="relative p-0.5 flex rounded-lg bg-gray-100">
              <button
                type="button"
                className={`relative py-2 px-6 border-0 rounded-md text-sm font-medium whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-blue-500 focus:z-10 sm:w-auto sm:px-8 ${
                  billingCycle === 'monthly'
                    ? 'bg-white border-gray-200 text-gray-900 shadow-sm'
                    : 'border border-transparent text-gray-700'
                }`}
                onClick={() => setBillingCycle('monthly')}
              >
                Monthly
              </button>
              <button
                type="button"
                className={`relative py-2 px-6 border-0 rounded-md text-sm font-medium whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-blue-500 focus:z-10 sm:w-auto sm:px-8 ${
                  billingCycle === 'yearly'
                    ? 'bg-white border-gray-200 text-gray-900 shadow-sm'
                    : 'border border-transparent text-gray-700'
                }`}
                onClick={() => setBillingCycle('yearly')}
              >
                Yearly <span className="text-blue-600 font-medium">(Save 20%)</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Pricing tiers */}
        <div className="pb-24 bg-gray-50">
          <div className="px-4 pt-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-3">
              {pricingTiers.map((tier) => (
                <div 
                  key={tier.name}
                  className={`flex flex-col rounded-lg shadow-lg overflow-hidden ${
                    tier.mostPopular ? 'border-2 border-blue-500 transform scale-105' : 'border border-gray-200'
                  }`}
                >
                  <div className="px-6 py-8 bg-white">
                    {tier.mostPopular && (
                      <div className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 uppercase bg-blue-100 rounded-full">
                        Most Popular
                      </div>
                    )}
                    <h3 className="mt-2 text-lg font-medium text-gray-900">{tier.name}</h3>
                    <p className="mt-2 text-sm text-gray-500">{tier.description}</p>
                    <p className="flex items-baseline mt-6">
                      <span className="text-4xl font-extrabold text-gray-900">{tier.price}</span>
                      <span className="ml-1 text-xl font-medium text-gray-500">{tier.frequency}</span>
                    </p>
                    <button
                      onClick={() => handleSelectPlan(tier.name)}
                      className={`mt-8 w-full py-3 px-4 rounded-md shadow text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                        tier.mostPopular 
                          ? 'bg-blue-600 hover:bg-blue-700' 
                          : 'bg-blue-500 hover:bg-blue-600'
                      }`}
                    >
                      {tier.cta}
                    </button>
                  </div>
                  <div className="flex-1 px-6 pt-6 pb-8 bg-gray-50">
                    <h4 className="text-sm font-medium text-gray-900">What's included:</h4>
                    <ul className="mt-6 space-y-4">
                      {tier.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <div className="flex-shrink-0">
                            <Check className="w-5 h-5 text-green-500" />
                          </div>
                          <p className="ml-3 text-sm text-gray-700">{feature}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* FAQs */}
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-20 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center">
            Frequently asked questions
          </h2>
          <div className="mt-12">
            <dl className="space-y-10 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-12 md:space-y-0">
              {[
                {
                  question: 'What forms of payment do you accept?',
                  answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and in some regions, we support local payment methods. All payments are processed securely.'
                },
                {
                  question: 'Can I change plans later?',
                  answer: 'Yes, you can upgrade or downgrade your plan at any time. Upgrades take effect immediately, while downgrades will apply at the end of your current billing cycle.'
                },
                {
                  question: 'Is there a free trial?',
                  answer: 'Yes, we offer a 14-day free trial on our Standard and Premium plans. No credit card is required to start your trial.'
                },
                {
                  question: 'What happens if I exceed my plan limits?',
                  answer: 'If you approach your plan limits, we\'ll notify you so you can decide whether to upgrade. We won\'t automatically charge you for overages.'
                },
                {
                  question: 'Do you offer discounts for nonprofits or educational institutions?',
                  answer: 'Yes, we offer special pricing for qualified nonprofits, educational institutions, and community organizations. Please contact our sales team for more information.'
                },
                {
                  question: 'Can I cancel my subscription at any time?',
                  answer: 'Yes, you can cancel your subscription at any time from your account settings. You\'ll continue to have access to your plan features until the end of your current billing cycle.'
                },
              ].map((faq, index) => (
                <div key={index}>
                  <dt className="text-lg font-medium text-gray-900">{faq.question}</dt>
                  <dd className="mt-2 text-base text-gray-500">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        
        {/* CTA section */}
        <div className="bg-blue-700">
          <div className="max-w-2xl mx-auto py-16 px-4 text-center sm:py-20 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              <span className="block">Ready to get started?</span>
              <span className="block">Create your first contest today.</span>
            </h2>
            <p className="mt-4 text-lg leading-6 text-blue-200">
              Join thousands of creators, brands, and organizations who use PlayVote to engage their audience.
            </p>
            <div className="mt-8 flex justify-center">
              <div className="inline-flex rounded-md shadow">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-white hover:bg-blue-50"
                >
                  Sign up for free
                </Link>
              </div>
              <div className="ml-3 inline-flex">
                <Link
                  to="/how-it-works"
                  className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-800 hover:bg-blue-900"
                >
                  Learn more
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
