import { useState } from 'react';
import { motion } from 'framer-motion';
import { Coins, DollarSign, Gift, Info, Shield, Wallet, Zap, Medal, Trophy } from 'lucide-react';
import Button from '../../ui/Button';

interface MonetizationStepProps {
  formData: any;
  updateFormData: (data: any) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const MonetizationStep = ({ 
  formData, 
  updateFormData, 
  nextStep, 
  prevStep 
}: MonetizationStepProps) => {
  const [monetizationType, setMonetizationType] = useState(formData.monetizationType || 'free');
  const [pricePerVote, setPricePerVote] = useState(formData.pricePerVote || 0.99);
  
  const handleContinue = () => {
    updateFormData({
      monetizationType,
      pricePerVote: monetizationType === 'paid' ? pricePerVote : 0,
    });
    nextStep();
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        <Coins className="inline-block mr-2 text-amber-500" size={24} />
        Fan Engagement Options
      </h2>
      <p className="text-gray-600 mb-6">
        Choose how sports fans will vote in your contest
      </p>
      
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`p-4 rounded-lg border-2 cursor-pointer ${
              monetizationType === 'free' 
                ? 'border-amber-600 bg-amber-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setMonetizationType('free')}
          >
            <div className="flex items-start">
              <div className={`p-2 rounded-full ${
                monetizationType === 'free' ? 'bg-amber-100' : 'bg-gray-100'
              }`}>
                <Medal size={20} className={monetizationType === 'free' ? 'text-amber-600' : 'text-gray-500'} />
              </div>
              <div className="ml-3">
                <h3 className={`text-base font-medium ${
                  monetizationType === 'free' ? 'text-amber-600' : 'text-gray-900'
                }`}>
                  Free Fan Voting
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Allow sports fans to vote for free
                </p>
              </div>
            </div>
            
            {monetizationType === 'free' && (
              <div className="mt-4 bg-amber-50 p-3 rounded-lg border border-amber-100">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start">
                    <Gift size={16} className="text-amber-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Higher fan participation rates</span>
                  </li>
                  <li className="flex items-start">
                    <Wallet size={16} className="text-amber-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>No revenue generation</span>
                  </li>
                </ul>
              </div>
            )}
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`p-4 rounded-lg border-2 cursor-pointer ${
              monetizationType === 'paid' 
                ? 'border-amber-600 bg-amber-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setMonetizationType('paid')}
          >
            <div className="flex items-start">
              <div className={`p-2 rounded-full ${
                monetizationType === 'paid' ? 'bg-amber-100' : 'bg-gray-100'
              }`}>
                <Trophy size={20} className={monetizationType === 'paid' ? 'text-amber-600' : 'text-gray-500'} />
              </div>
              <div className="ml-3">
                <h3 className={`text-base font-medium ${
                  monetizationType === 'paid' ? 'text-amber-600' : 'text-gray-900'
                }`}>
                  Premium Fan Voting
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Charge sports fans per vote
                </p>
              </div>
            </div>
            
            {monetizationType === 'paid' && (
              <div className="mt-4 bg-amber-50 p-3 rounded-lg border border-amber-100">
                <div className="mb-3">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Price per vote
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <DollarSign size={16} className="text-gray-500" />
                    </div>
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={pricePerVote}
                      onChange={(e) => setPricePerVote(parseFloat(e.target.value))}
                      className="pl-8 pr-3 py-2 w-full rounded-lg border border-gray-300 focus:ring-amber-500 focus:border-transparent focus:outline-none focus:ring-2 transition-all duration-200"
                    />
                  </div>
                </div>
                
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start">
                    <Coins size={16} className="text-amber-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Generate revenue from voting</span>
                  </li>
                  <li className="flex items-start">
                    <Shield size={16} className="text-amber-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Reduce spam/bot voting</span>
                  </li>
                </ul>
              </div>
            )}
          </motion.div>
        </div>
        
        <div className="bg-amber-50 p-4 rounded-lg border border-amber-100 flex">
          <div className="text-amber-500 mr-3 mt-1">
            <Info size={20} />
          </div>
          <div>
            <h4 className="font-medium text-amber-800">Revenue Sharing</h4>
            <p className="text-sm text-amber-700 mt-1">
              VoteStash charges a 10% platform fee on all paid voting revenue. 
              The remaining 90% is paid directly to your organization.
            </p>
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex justify-between">
        <Button type="button" variant="outline" onClick={prevStep}>
          Back
        </Button>
        <Button 
          type="button" 
          onClick={handleContinue}
          className="bg-amber-500 hover:bg-amber-600"
        >
          Continue to Preview
        </Button>
      </div>
    </div>
  );
};

export default MonetizationStep;
