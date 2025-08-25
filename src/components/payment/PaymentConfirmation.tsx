import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  ChevronRight, 
  Download, 
  Mail, 
  ArrowRight,
  Award,
  Calendar
} from 'lucide-react';
import { Transaction, PaymentMethodType } from '../../data/paymentModels';

// Helper function to get payment method display text
const getPaymentMethodDisplay = (type: PaymentMethodType, lastFourDigits?: string): string => {
  switch (type) {
    case 'credit_card':
      return `Credit Card (•••• ${lastFourDigits || '****'})`;
    case 'paypal':
      return 'PayPal';
    case 'apple_pay':
      return 'Apple Pay';
    case 'google_pay':
      return 'Google Pay';
    case 'bank_transfer':
      return 'Bank Transfer';
    default:
      return 'Other';
  }
};

interface PaymentConfirmationProps {
  transaction: Transaction;
  contestName?: string;
  contestantName?: string;
  onViewReceipt: (transactionId: string) => void;
  onContinueShopping: () => void;
  onViewVoteCredits: () => void;
}

const PaymentConfirmation: React.FC<PaymentConfirmationProps> = ({
  transaction,
  contestName,
  contestantName,
  onViewReceipt,
  onContinueShopping,
  onViewVoteCredits
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 max-w-3xl mx-auto">
      {/* Confirmation Header */}
      <div className="p-6 border-b border-gray-100 bg-green-50 rounded-t-lg">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <CheckCircle size={64} className="text-green-500 mb-4" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h2>
          <p className="text-gray-600">
            Thank you for your purchase. Your vote credits have been added to your account.
          </p>
        </div>
      </div>

      {/* Transaction Details */}
      <div className="p-6">
        <div className="space-y-6">
          {/* Order Summary */}
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Order Summary</h3>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Transaction ID:</span>
                  <span className="font-mono text-gray-800">{transaction.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="text-gray-800">{formatDate(transaction.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="text-gray-800">
                    {getPaymentMethodDisplay(transaction.paymentMethodType, transaction.paymentMethodId.slice(-4))}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {transaction.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Vote Credits */}
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Vote Credits</h3>
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-700">Total Vote Credits:</p>
                  <p className="text-2xl font-bold text-amber-600">{transaction.voteCount} credits</p>
                  {transaction.bonusVotes > 0 && (
                    <p className="text-sm text-green-600">
                      (Includes {transaction.bonusVotes} bonus votes)
                    </p>
                  )}
                </div>
                <Award size={48} className="text-amber-400" />
              </div>
              
              {contestName && contestantName && (
                <div className="mt-4 pt-4 border-t border-amber-200">
                  <p className="text-sm text-gray-700">
                    These votes will be used for:
                  </p>
                  <p className="font-medium text-gray-800">
                    {contestantName} <span className="text-gray-500">in</span> {contestName}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Expiration Notice */}
          <div className="flex items-start bg-blue-50 p-4 rounded-lg border border-blue-100">
            <Calendar size={20} className="text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-blue-800">Vote Credit Expiration</h4>
              <p className="text-sm text-blue-700 mt-1">
                Your vote credits will expire in 30 days. Make sure to use them before they expire!
              </p>
            </div>
          </div>

          {/* Receipt and Actions */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onViewReceipt(transaction.id)}
                className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
              >
                <Download size={16} />
                <span>Download Receipt</span>
              </button>
              
              <button
                onClick={() => onViewVoteCredits()}
                className="flex items-center justify-center gap-2 px-4 py-2 border border-amber-500 text-amber-600 rounded-md hover:bg-amber-50"
              >
                <Award size={16} />
                <span>View Vote Credits</span>
              </button>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onContinueShopping}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 text-white rounded-md hover:bg-amber-600 font-medium"
            >
              <span>Continue Shopping</span>
              <ArrowRight size={18} />
            </motion.button>
          </div>

          {/* Email Confirmation */}
          <div className="text-center text-sm text-gray-600">
            <p className="flex items-center justify-center">
              <Mail size={14} className="mr-1" />
              A confirmation email has been sent to your registered email address.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentConfirmation;
