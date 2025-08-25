import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingCart, 
  Trash2, 
  Tag, 
  X, 
  Check,
  CreditCard,
  ArrowRight
} from 'lucide-react';
import { ShoppingCart as ShoppingCartType, PromotionalCode } from '../../data/paymentModels';

interface ShoppingCartComponentProps {
  selectedPackage: any | null;
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
  onCheckout: () => Promise<void>;
  onClearCart: () => void;
  isProcessing: boolean;
  currentVoteBalance: number;
  // Added missing props
  cart: ShoppingCartType;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onApplyPromoCode: (code: string) => void;
  onRemovePromoCode: () => void;
  promotionalCodes?: PromotionalCode[];
  contestNames: Record<string, string>;
  contestantNames: Record<string, string>;
}

const ShoppingCartComponent: React.FC<ShoppingCartComponentProps> = ({
  selectedPackage,
  quantity,
  onQuantityChange,
  onCheckout,
  onClearCart,
  isProcessing,
  currentVoteBalance,
  // Add missing props
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromoCode,
  onRemovePromoCode,
  promotionalCodes = [],
  contestNames,
  contestantNames
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null);

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    onUpdateQuantity(itemId, newQuantity);
  };

  const handleRemoveItem = (itemId: string) => {
    onRemoveItem(itemId);
  };

  const handleApplyPromoCode = () => {
    if (!promoCode.trim()) {
      setPromoError('Please enter a promotional code');
      return;
    }

    // Check if the promo code is valid (if we have the list)
    if (promotionalCodes) {
      const validPromo = promotionalCodes.find(
        (p: PromotionalCode) => p.code.toLowerCase() === promoCode.trim().toLowerCase() && p.isActive
      );

      if (!validPromo) {
        setPromoError('Invalid or expired promotional code');
        setPromoSuccess(null);
        return;
      }
    }

    onApplyPromoCode(promoCode.trim());
    setPromoSuccess('Promotional code applied successfully!');
    setPromoError(null);
    setPromoCode('');

    // Clear success message after 3 seconds
    setTimeout(() => {
      setPromoSuccess(null);
    }, 3000);
  };

  const handleRemovePromoCode = () => {
    onRemovePromoCode();
    setPromoCode('');
    setPromoError(null);
    setPromoSuccess(null);
  };

  const getTotalVotes = () => {
    return cart.items.reduce((total: number, item) => {
      return total + (item.quantity * item.voteCount) + (item.bonusVotes || 0);
    }, 0);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100">
      {/* Cart Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center">
            <ShoppingCart size={20} className="mr-2 text-amber-500" />
            Your Shopping Cart
          </h2>
          <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
            {cart.items.length} {cart.items.length === 1 ? 'item' : 'items'}
          </span>
        </div>
      </div>

      {/* Empty Cart State */}
      {cart.items.length === 0 && (
        <div className="p-10 text-center">
          <div className="flex justify-center mb-4">
            <ShoppingCart size={48} className="text-gray-300" />
          </div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">Your cart is empty</h3>
          <p className="text-gray-500 mb-6">
            Add vote packages to your cart to support your favorite contestants.
          </p>
          <button className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600">
            Browse Contests
          </button>
        </div>
      )}

      {/* Cart Items */}
      {cart.items.length > 0 && (
        <div className="divide-y divide-gray-100">
          {cart.items.map((item) => (
            <div key={item.id} className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex-grow">
                  <h3 className="text-lg font-medium text-gray-800">
                    {contestantNames[item.contestantId] || 'Contestant'}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {contestNames[item.contestId] || 'Contest'}
                  </p>
                  
                  <div className="mt-3 flex flex-wrap gap-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {item.quantity * (item.totalPrice / item.unitPrice)} votes
                    </span>
                    
                    {item.bonusVotes > 0 && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        +{item.bonusVotes} bonus votes
                      </span>
                    )}
                    
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      ${item.unitPrice.toFixed(2)} per package
                    </span>
                  </div>
                </div>
                
                <div className="mt-4 md:mt-0 flex items-center space-x-4">
                  <div className="flex items-center">
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      className="p-1 border border-gray-300 rounded-l-md hover:bg-gray-100"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                      className="p-1 w-12 text-center border-t border-b border-gray-300 focus:outline-none"
                    />
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      className="p-1 border border-gray-300 rounded-r-md hover:bg-gray-100"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  
                  <div className="text-right min-w-[80px]">
                    <p className="font-semibold text-gray-900">${item.totalPrice.toFixed(2)}</p>
                  </div>
                  
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Promo Code Section */}
      {cart.items.length > 0 && (
        <div className="p-6 bg-gray-50 border-t border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center">
              <Tag size={18} className="text-amber-500 mr-2" />
              <h3 className="text-lg font-medium text-gray-800">Promotional Code</h3>
            </div>
            
            {!cart.appliedPromotionalCode ? (
              <div className="mt-3 md:mt-0 flex flex-col md:flex-row md:items-center gap-2">
                <div className="relative">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code"
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 w-full md:w-auto"
                  />
                  {promoError && (
                    <p className="absolute text-xs text-red-500 mt-1">{promoError}</p>
                  )}
                  {promoSuccess && (
                    <p className="absolute text-xs text-green-500 mt-1">{promoSuccess}</p>
                  )}
                </div>
                <button
                  onClick={handleApplyPromoCode}
                  className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600"
                >
                  Apply
                </button>
              </div>
            ) : (
              <div className="mt-3 md:mt-0 flex items-center">
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-md flex items-center">
                  <Check size={16} className="mr-1" />
                  <span className="font-medium">{cart.appliedPromotionalCode}</span>
                  <span className="ml-2 text-sm">
                    (-${cart.discountAmount.toFixed(2)})
                  </span>
                </div>
                <button
                  onClick={handleRemovePromoCode}
                  className="ml-2 text-gray-400 hover:text-red-500"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cart Summary */}
      {cart.items.length > 0 && (
        <div className="p-6 border-t border-gray-100">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium text-gray-800">${cart.subtotal.toFixed(2)}</span>
            </div>
            
            {cart.discountAmount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Discount</span>
                <span className="font-medium text-green-600">-${cart.discountAmount.toFixed(2)}</span>
              </div>
            )}
            
            <div className="flex justify-between text-lg font-semibold pt-3 border-t border-gray-100">
              <span className="text-gray-800">Total</span>
              <span className="text-gray-900">${cart.total.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between text-sm text-gray-600">
              <span>Total Votes</span>
              <span>{getTotalVotes()} votes</span>
            </div>
          </div>
          
          <div className="mt-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onCheckout}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 text-white rounded-md hover:bg-amber-600 font-medium"
            >
              <CreditCard size={18} />
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </motion.button>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              By proceeding, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShoppingCartComponent;
