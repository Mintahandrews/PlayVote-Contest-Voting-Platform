import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  Lock, 
  ChevronRight, 
  Check, 
  AlertCircle,
  CreditCard as CreditCardIcon,
  Wallet,
  DollarSign,
  Shield,
  ArrowLeft
} from 'lucide-react';
import { PaymentMethod, ShoppingCart } from '../../data/paymentModels';

interface CheckoutComponentProps {
  cart: ShoppingCart;
  savedPaymentMethods?: PaymentMethod[];
  onPaymentComplete: (paymentMethodId: string) => void;
  onAddNewPaymentMethod: (paymentDetails: any) => Promise<string>;
  onCancel: () => void;
}

const CheckoutComponent: React.FC<CheckoutComponentProps> = ({
  cart,
  savedPaymentMethods = [],
  onPaymentComplete,
  onAddNewPaymentMethod,
  onCancel
}) => {
  const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState<string | 'new'>(
    savedPaymentMethods.length > 0 ? savedPaymentMethods.find(pm => pm.isDefault)?.id || savedPaymentMethods[0].id : 'new'
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  
  // New payment method form state
  const [newPaymentMethod, setNewPaymentMethod] = useState({
    cardNumber: '',
    cardholderName: '',
    expiryDate: '',
    cvv: '',
    saveCard: true
  });
  
  const handlePaymentMethodChange = (id: string | 'new') => {
    setSelectedPaymentMethodId(id);
    setPaymentError(null);
  };
  
  const handleNewPaymentMethodChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setNewPaymentMethod({
      ...newPaymentMethod,
      [name]: type === 'checkbox' ? checked : value
    });
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);
    setIsProcessing(true);
    
    try {
      // If using a new payment method, add it first
      let paymentMethodId = selectedPaymentMethodId;
      
      if (selectedPaymentMethodId === 'new') {
        // Validate new payment method
        if (!validateNewPaymentMethod()) {
          setIsProcessing(false);
          return;
        }
        
        // Add new payment method
        paymentMethodId = await onAddNewPaymentMethod(newPaymentMethod);
      }
      
      // Process payment
      setTimeout(() => {
        onPaymentComplete(paymentMethodId as string);
        setIsProcessing(false);
      }, 1500); // Simulate payment processing
      
    } catch (error) {
      setPaymentError('Payment failed. Please try again.');
      setIsProcessing(false);
    }
  };
  
  const validateNewPaymentMethod = () => {
    // Basic validation
    if (!newPaymentMethod.cardNumber.trim()) {
      setPaymentError('Please enter a valid card number');
      return false;
    }
    
    if (!newPaymentMethod.cardholderName.trim()) {
      setPaymentError('Please enter the cardholder name');
      return false;
    }
    
    if (!newPaymentMethod.expiryDate.trim() || !newPaymentMethod.expiryDate.includes('/')) {
      setPaymentError('Please enter a valid expiry date (MM/YY)');
      return false;
    }
    
    if (!newPaymentMethod.cvv.trim() || newPaymentMethod.cvv.length < 3) {
      setPaymentError('Please enter a valid security code');
      return false;
    }
    
    return true;
  };
  
  const formatCardNumber = (value: string) => {
    // Remove all non-digit characters
    const digits = value.replace(/\D/g, '');
    
    // Add space after every 4 digits
    let formatted = '';
    for (let i = 0; i < digits.length; i += 4) {
      formatted += digits.slice(i, i + 4) + ' ';
    }
    
    return formatted.trim();
  };
  
  const formatExpiryDate = (value: string) => {
    // Remove all non-digit characters
    const digits = value.replace(/\D/g, '');
    
    // Format as MM/YY
    if (digits.length > 2) {
      return digits.slice(0, 2) + '/' + digits.slice(2, 4);
    }
    
    return digits;
  };
  
  const getPaymentMethodIcon = (type: string) => {
    switch (type) {
      case 'credit_card':
        return <CreditCardIcon size={20} className="text-blue-500" />;
      case 'paypal':
        return <DollarSign size={20} className="text-blue-600" />;
      case 'apple_pay':
        return <Wallet size={20} className="text-black" />;
      case 'google_pay':
        return <Wallet size={20} className="text-green-500" />;
      default:
        return <CreditCardIcon size={20} className="text-gray-500" />;
    }
  };
  
  const getPaymentMethodName = (type: string) => {
    switch (type) {
      case 'credit_card':
        return 'Credit Card';
      case 'paypal':
        return 'PayPal';
      case 'apple_pay':
        return 'Apple Pay';
      case 'google_pay':
        return 'Google Pay';
      default:
        return 'Payment Method';
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100">
      {/* Checkout Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center">
            <CreditCard size={20} className="mr-2 text-amber-500" />
            Secure Checkout
          </h2>
          <div className="flex items-center text-green-600">
            <Lock size={16} className="mr-1" />
            <span className="text-sm font-medium">Secure Payment</span>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Payment Form */}
          <div className="md:col-span-3">
            <form onSubmit={handleSubmit}>
              {/* Payment Method Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-800 mb-4">Payment Method</h3>
                
                {savedPaymentMethods.length > 0 && (
                  <div className="space-y-3 mb-4">
                    {savedPaymentMethods.map((method) => (
                      <label 
                        key={method.id}
                        className={`flex items-center p-4 border rounded-md cursor-pointer ${
                          selectedPaymentMethodId === method.id 
                            ? 'border-amber-500 bg-amber-50' 
                            : 'border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={selectedPaymentMethodId === method.id}
                          onChange={() => handlePaymentMethodChange(method.id)}
                          className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-gray-300"
                        />
                        <div className="ml-3 flex items-center justify-between w-full">
                          <div className="flex items-center">
                            {getPaymentMethodIcon(method.type)}
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">
                                {getPaymentMethodName(method.type)}
                                {method.isDefault && (
                                  <span className="ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                                    Default
                                  </span>
                                )}
                              </p>
                              {method.type === 'credit_card' && (
                                <p className="text-xs text-gray-500">
                                  •••• {method.lastFourDigits} | Expires {method.expiryDate}
                                </p>
                              )}
                              {method.type === 'paypal' && (
                                <p className="text-xs text-gray-500">{method.email}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </label>
                    ))}
                    
                    <label 
                      className={`flex items-center p-4 border rounded-md cursor-pointer ${
                        selectedPaymentMethodId === 'new' 
                          ? 'border-amber-500 bg-amber-50' 
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="new"
                        checked={selectedPaymentMethodId === 'new'}
                        onChange={() => handlePaymentMethodChange('new')}
                        className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-gray-300"
                      />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">Add new payment method</p>
                      </div>
                    </label>
                  </div>
                )}
                
                {/* New Payment Method Form */}
                {(selectedPaymentMethodId === 'new' || savedPaymentMethods.length === 0) && (
                  <div className="space-y-4 mt-4 p-4 border border-gray-200 rounded-md">
                    <div>
                      <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        value={newPaymentMethod.cardNumber}
                        onChange={(e) => {
                          const formatted = formatCardNumber(e.target.value);
                          setNewPaymentMethod({
                            ...newPaymentMethod,
                            cardNumber: formatted
                          });
                        }}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="cardholderName" className="block text-sm font-medium text-gray-700 mb-1">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        id="cardholderName"
                        name="cardholderName"
                        value={newPaymentMethod.cardholderName}
                        onChange={handleNewPaymentMethodChange}
                        placeholder="John Doe"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          id="expiryDate"
                          name="expiryDate"
                          value={newPaymentMethod.expiryDate}
                          onChange={(e) => {
                            const formatted = formatExpiryDate(e.target.value);
                            setNewPaymentMethod({
                              ...newPaymentMethod,
                              expiryDate: formatted
                            });
                          }}
                          placeholder="MM/YY"
                          maxLength={5}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">
                          Security Code (CVV)
                        </label>
                        <input
                          type="text"
                          id="cvv"
                          name="cvv"
                          value={newPaymentMethod.cvv}
                          onChange={(e) => {
                            const digits = e.target.value.replace(/\D/g, '');
                            setNewPaymentMethod({
                              ...newPaymentMethod,
                              cvv: digits
                            });
                          }}
                          placeholder="123"
                          maxLength={4}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="saveCard"
                        name="saveCard"
                        checked={newPaymentMethod.saveCard}
                        onChange={handleNewPaymentMethodChange}
                        className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-gray-300 rounded"
                      />
                      <label htmlFor="saveCard" className="ml-2 text-sm text-gray-700">
                        Save this card for future payments
                      </label>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Error Message */}
              {paymentError && (
                <div className="mb-6 p-3 bg-red-50 border border-red-100 rounded-md flex items-start">
                  <AlertCircle size={18} className="text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700">{paymentError}</p>
                </div>
              )}
              
              {/* Buttons */}
              <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                <button
                  type="button"
                  onClick={onCancel}
                  className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
                  disabled={isProcessing}
                >
                  <ArrowLeft size={16} />
                  <span>Return to Cart</span>
                </button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 font-medium disabled:opacity-70 disabled:cursor-not-allowed"
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock size={16} />
                      <span>Complete Payment</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </div>
          
          {/* Order Summary */}
          <div className="md:col-span-2">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Order Summary</h3>
              
              <div className="space-y-4">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.quantity} x Vote Package
                      <span className="block text-xs text-gray-500">
                        {item.quantity * (item.totalPrice / item.unitPrice)} votes
                        {item.bonusVotes > 0 && ` (+${item.bonusVotes} bonus)`}
                      </span>
                    </span>
                    <span className="font-medium text-gray-800">${item.totalPrice.toFixed(2)}</span>
                  </div>
                ))}
                
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium text-gray-800">${cart.subtotal.toFixed(2)}</span>
                  </div>
                  
                  {cart.discountAmount > 0 && (
                    <div className="flex justify-between text-sm mt-2">
                      <span className="text-gray-600">Discount</span>
                      <span className="font-medium text-green-600">-${cart.discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-lg font-semibold mt-4">
                    <span className="text-gray-800">Total</span>
                    <span className="text-gray-900">${cart.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-start">
                  <Shield size={18} className="text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">Secure Payment</p>
                    <p className="text-xs text-gray-600 mt-1">
                      Your payment information is encrypted and secure. We never store your full card details.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutComponent;
