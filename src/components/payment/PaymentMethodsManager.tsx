import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  Trash2, 
  Check, 
  Plus,
  DollarSign,
  Wallet,
  Shield,
  Star,
  AlertCircle
} from 'lucide-react';
import { PaymentMethod, PaymentMethodType } from '../../data/paymentModels';

interface PaymentMethodsManagerProps {
  paymentMethods: PaymentMethod[];
  onAddPaymentMethod: (paymentMethod: Partial<PaymentMethod>) => Promise<void>;
  onRemovePaymentMethod: (paymentMethodId: string) => Promise<void>;
  onSetDefaultPaymentMethod: (paymentMethodId: string) => Promise<void>;
}

const PaymentMethodsManager: React.FC<PaymentMethodsManagerProps> = ({
  paymentMethods,
  onAddPaymentMethod,
  onRemovePaymentMethod,
  onSetDefaultPaymentMethod
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  
  // New payment method form state
  const [newPaymentMethod, setNewPaymentMethod] = useState({
    type: 'credit_card' as PaymentMethodType,
    cardNumber: '',
    cardholderName: '',
    expiryDate: '',
    cvv: '',
    isDefault: false,
    // Adding required fields for PaymentMethod interface
    id: `pm-${Date.now()}`,
    userId: 'current-user',
    createdAt: new Date().toISOString()
  });
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    
    setNewPaymentMethod({
      ...newPaymentMethod,
      [name]: type === 'checkbox' ? checked : value
    });
  };
  
  const handleAddPaymentMethod = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    
    // Basic validation
    if (newPaymentMethod.type === 'credit_card') {
      if (!newPaymentMethod.cardNumber.trim()) {
        setFormError('Please enter a valid card number');
        return;
      }
      
      if (!newPaymentMethod.cardholderName.trim()) {
        setFormError('Please enter the cardholder name');
        return;
      }
      
      if (!newPaymentMethod.expiryDate.trim() || !newPaymentMethod.expiryDate.includes('/')) {
        setFormError('Please enter a valid expiry date (MM/YY)');
        return;
      }
      
      if (!newPaymentMethod.cvv.trim() || newPaymentMethod.cvv.length < 3) {
        setFormError('Please enter a valid security code');
        return;
      }
    } else if (newPaymentMethod.type === 'paypal') {
      // PayPal validation would go here
    }
    
    try {
      setIsSubmitting(true);
      await onAddPaymentMethod(newPaymentMethod);
      
      // Reset form
      setNewPaymentMethod({
        type: 'credit_card' as PaymentMethodType,
        cardNumber: '',
        cardholderName: '',
        expiryDate: '',
        cvv: '',
        isDefault: false,
        // Adding required fields for PaymentMethod interface
        id: `pm-${Date.now()}`,
        userId: 'current-user',
        createdAt: new Date().toISOString()
      });
      
      setShowAddForm(false);
    } catch (error) {
      setFormError('Failed to add payment method. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleRemovePaymentMethod = async (id: string) => {
    try {
      await onRemovePaymentMethod(id);
    } catch (error) {
      // Handle error
    }
  };
  
  const handleSetDefaultPaymentMethod = async (id: string) => {
    try {
      await onSetDefaultPaymentMethod(id);
    } catch (error) {
      // Handle error
    }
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
        return <CreditCard size={20} className="text-blue-500" />;
      case 'paypal':
        return <DollarSign size={20} className="text-blue-600" />;
      case 'apple_pay':
        return <Wallet size={20} className="text-black" />;
      case 'google_pay':
        return <Wallet size={20} className="text-green-500" />;
      default:
        return <CreditCard size={20} className="text-gray-500" />;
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
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center">
            <CreditCard size={20} className="mr-2 text-amber-500" />
            Payment Methods
          </h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600"
          >
            <Plus size={16} />
            <span>Add New</span>
          </button>
        </div>
      </div>
      
      {/* Add Payment Method Form */}
      {showAddForm && (
        <div className="p-6 border-b border-gray-100 bg-gray-50">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Add New Payment Method</h3>
          
          <form onSubmit={handleAddPaymentMethod}>
            <div className="space-y-4">
              {/* Payment Method Type */}
              <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Method Type
                </label>
                <select
                  id="type"
                  name="type"
                  value={newPaymentMethod.type}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="credit_card">Credit Card</option>
                  <option value="paypal">PayPal</option>
                  <option value="apple_pay">Apple Pay</option>
                  <option value="google_pay">Google Pay</option>
                </select>
              </div>
              
              {/* Credit Card Fields */}
              {newPaymentMethod.type === 'credit_card' && (
                <>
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
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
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
                      />
                    </div>
                  </div>
                </>
              )}
              
              {/* PayPal Fields */}
              {newPaymentMethod.type === 'paypal' && (
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    PayPal Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your-email@example.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              )}
              
              {/* Set as Default */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isDefault"
                  name="isDefault"
                  checked={newPaymentMethod.isDefault}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-gray-300 rounded"
                />
                <label htmlFor="isDefault" className="ml-2 text-sm text-gray-700">
                  Set as default payment method
                </label>
              </div>
              
              {/* Error Message */}
              {formError && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-md flex items-start">
                  <AlertCircle size={18} className="text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700">{formError}</p>
                </div>
              )}
              
              {/* Form Buttons */}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 disabled:opacity-70 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                  ) : (
                    'Save Payment Method'
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
      
      {/* Payment Methods List */}
      <div className="p-6">
        {paymentMethods.length === 0 ? (
          <div className="text-center py-8">
            <CreditCard size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-700 mb-2">No Payment Methods</h3>
            <p className="text-gray-500 mb-6">
              You haven't added any payment methods yet.
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600"
            >
              Add Payment Method
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="border rounded-lg p-4 hover:bg-gray-50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {getPaymentMethodIcon(method.type)}
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900 flex items-center">
                        {getPaymentMethodName(method.type)}
                        {method.isDefault && (
                          <span className="ml-2 flex items-center text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                            <Star size={12} className="mr-1" />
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
                  
                  <div className="flex items-center space-x-2">
                    {!method.isDefault && (
                      <button
                        onClick={() => handleSetDefaultPaymentMethod(method.id)}
                        className="p-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-full"
                        title="Set as default"
                      >
                        <Star size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => handleRemovePaymentMethod(method.id)}
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full"
                      title="Remove payment method"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Security Notice */}
        <div className="mt-8 flex items-start bg-blue-50 p-4 rounded-lg border border-blue-100">
          <Shield size={20} className="text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-medium text-blue-800">Secure Payment Information</h4>
            <p className="text-sm text-blue-700 mt-1">
              Your payment information is encrypted and secure. We never store your full card details.
              All transactions are processed through our secure payment gateway.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodsManager;
