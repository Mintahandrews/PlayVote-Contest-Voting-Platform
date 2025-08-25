import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  
  
  CheckCircle,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

import VotePackages from './VotePackages';
import ShoppingCartComponent from './ShoppingCartComponent';
import CheckoutComponent from './CheckoutComponent';
import PaymentConfirmation from './PaymentConfirmation';

import { 
  VotePackage as VotePackageModel, 
  ShoppingCart, 
  PaymentMethod, 
  Transaction,
  PromotionalCode
} from '../../data/paymentModels';

import { mockVotePackages, mockPromotionalCodes, mockPaymentMethods } from '../../data/mockPaymentData';

// Create a modified version of VotePackage that doesn't require contestId
type VotePackage = Omit<VotePackageModel, 'contestId'> & { contestId?: string };

import { calculateDiscount } from '../../data/paymentModels';

// Local utility functions
const calculateTotalPrice = (unitPrice: number, quantity: number): number => {
  return unitPrice * quantity;
};

interface PaymentFlowManagerProps {
  contestId?: string;
  contestantId?: string;
  contestName?: string;
  contestantName?: string;
  onComplete?: (transaction: Transaction) => void;
  onCancel?: () => void;
}

type PaymentStep = 'packages' | 'cart' | 'checkout' | 'confirmation';

const PaymentFlowManager: React.FC<PaymentFlowManagerProps> = ({
  contestId,
  contestantId,
  contestName,
  contestantName,
  onComplete,
  onCancel
}) => {
  // Available vote packages
  const [votePackages, setVotePackages] = useState<VotePackage[]>(mockVotePackages);
  
  // User's payment methods
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(mockPaymentMethods);
  
  // Available promo codes
  const [promotionalCodes, setPromotionalCodes] = useState<PromotionalCode[]>(mockPromotionalCodes);
  
  // Current step in the payment flow
  const [currentStep, setCurrentStep] = useState<PaymentStep>('packages');
  
  // Shopping cart state
  const [cart, setCart] = useState<ShoppingCart>({
    id: `cart-${Date.now()}`,
    userId: 'current-user', // Assuming there's a current user ID available
    items: [],
    subtotal: 0,
    discountAmount: 0,
    total: 0,
    appliedPromotionalCode: undefined,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  
  // Completed transaction
  const [completedTransaction, setCompletedTransaction] = useState<Transaction | null>(null);
  
  // Update cart totals whenever items change
  useEffect(() => {
    if (cart.items.length === 0) {
      setCart({
        ...cart,
        subtotal: 0,
        discountAmount: 0,
        total: 0
      });
      return;
    }
    
    const subtotal = cart.items.reduce((sum, item) => sum + item.totalPrice, 0);
    
    // Calculate discount if promo code is applied
    let discountAmount = 0;
    if (cart.appliedPromotionalCode) {
      const promoCode = promotionalCodes.find(
        p => p.code === cart.appliedPromotionalCode && p.isActive
      );
      
      if (promoCode) {
        discountAmount = calculateDiscount(subtotal, promoCode);
      }
    }
    
    const total = Math.max(0, subtotal - discountAmount);
    
    setCart({
      ...cart,
      subtotal,
      discountAmount,
      total
    });
  }, [cart.items, cart.appliedPromotionalCode]);
  
  // Add a vote package to the cart
  const handleAddToCart = (votePackage: VotePackage, quantity: number) => {
    if (!votePackage) return;
    
    // Check if this package is already in the cart
    const existingItemIndex = cart.items.findIndex(item => item.votePackageId === votePackage.id);
    
    if (existingItemIndex >= 0) {
      // Update existing item
      const updatedItems = [...cart.items];
      const existingItem = updatedItems[existingItemIndex];
      
      updatedItems[existingItemIndex] = {
        ...existingItem,
        quantity: existingItem.quantity + quantity,
        totalPrice: calculateTotalPrice(votePackage.price, existingItem.quantity + quantity)
      };
      
      setCart({
        ...cart,
        items: updatedItems
      });
    } else {
      // Add new item
      const newItem = {
        id: `item-${Date.now()}`,
        votePackageId: votePackage.id,
        packageName: votePackage.name,
        contestId: votePackage.contestId || '',
        contestantId: '',
        quantity,
        unitPrice: votePackage.price,
        totalPrice: calculateTotalPrice(votePackage.price, quantity),
        bonusVotes: (votePackage.bonusVotes || 0) * quantity,
        voteCount: votePackage.voteCount || 0
      };
      
      setCart({
        ...cart,
        items: [...cart.items, newItem]
      });
    }
    
    // Move to cart step
    setCurrentStep('cart');
  };
  
  // Update item quantity in cart
  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    const updatedItems = cart.items.map(item => {
      if (item.id === itemId) {
        const votePackage = votePackages.find(pkg => pkg.id === item.votePackageId);
        
        if (!votePackage) return item;
        
        return {
          ...item,
          quantity,
          totalPrice: calculateTotalPrice(item.unitPrice, quantity),
          bonusVotes: (votePackage.bonusVotes || 0) * quantity
        };
      }
      return item;
    });
    
    setCart({
      ...cart,
      items: updatedItems
    });
  };
  
  // Remove item from cart
  const handleRemoveItem = (itemId: string) => {
    setCart(prevCart => {
      const updatedItems = prevCart.items.filter(item => item.id !== itemId);
      const newSubtotal = updatedItems.reduce((total, item) => total + (item.unitPrice * item.quantity), 0);
      
      return {
        ...prevCart,
        items: updatedItems,
        subtotal: newSubtotal,
        // Recalculate discount if promo code is applied
        discountAmount: prevCart.appliedPromotionalCode ? 
          calculateDiscount(newSubtotal, promotionalCodes.find(p => p.code === prevCart.appliedPromotionalCode) as PromotionalCode) : 0,
        total: newSubtotal - (prevCart.appliedPromotionalCode ? 
          calculateDiscount(newSubtotal, promotionalCodes.find(p => p.code === prevCart.appliedPromotionalCode) as PromotionalCode) : 0),
        updatedAt: new Date().toISOString()
      };
    });
  };
  
  // Clear the entire cart
  const handleClearCart = () => {
    // Reset cart to initial empty state
    setCart({
      id: `cart-${Date.now()}`,
      userId: 'current-user',
      items: [],
      subtotal: 0,
      discountAmount: 0,
      total: 0,
      appliedPromotionalCode: undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  };
  
  // Apply promotional code
  const handleApplyPromoCode = (code: string) => {
    const promoCode = promotionalCodes.find(
      p => p.code.toLowerCase() === code.toLowerCase() && p.isActive
    );
    
    if (promoCode) {
      setCart({
        ...cart,
        appliedPromotionalCode: promoCode.code
      });
    }
  };
  
  // Remove promotional code
  const handleRemovePromoCode = () => {
    setCart({
      ...cart,
      appliedPromotionalCode: undefined
    });
  };
  
  // Process payment
  const handlePaymentComplete = (paymentMethodId: string) => {
    // Find the payment method
    const paymentMethod = paymentMethods.find(pm => pm.id === paymentMethodId);
    
    if (!paymentMethod) return;
    
    // Calculate total votes
    const totalVotes = cart.items.reduce((sum, item) => {
      const votePackage = votePackages.find(pkg => pkg.id === item.votePackageId);
      if (!votePackage) return sum;
      
      const baseVotes = votePackage.voteCount * item.quantity;
      const bonusVotes = (votePackage.bonusVotes || 0) * item.quantity;
      
      return sum + baseVotes + bonusVotes;
    }, 0);
    
    // Calculate bonus votes
    const totalBonusVotes = cart.items.reduce((sum, item) => {
      return sum + item.bonusVotes;
    }, 0);
    
    // Create transaction
    const transaction: Transaction = {
      id: `txn-${Date.now()}`,
      userId: 'current-user', // Would come from auth context in a real app
      contestId: contestId || 'default-contest',
      contestantId: contestantId || 'default-contestant',
      amount: cart.total,
      voteCount: totalVotes,
      bonusVotes: totalBonusVotes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'completed',
      paymentMethodId: paymentMethod.id,
      paymentMethodType: paymentMethod.type,
      receiptUrl: '#',
      platformFee: cart.total * 0.175, // 17.5% platform fee
      organizationRevenue: cart.total * 0.825, // 82.5% goes to organization
      votePackageId: cart.items[0]?.votePackageId || 'default-package'
    };
    
    // Set completed transaction
    setCompletedTransaction(transaction);
    
    // Move to confirmation step
    setCurrentStep('confirmation');
    
    // Call onComplete callback if provided
    if (onComplete) {
      onComplete(transaction);
    }
  };
  
  // Add new payment method
  const handleAddPaymentMethod = async (paymentDetails: any): Promise<string> => {
    // In a real app, this would call an API to save the payment method
    const newPaymentMethod: PaymentMethod = {
      id: `pm-${Date.now()}`,
      userId: 'current-user', // Would come from auth context in a real app
      type: paymentDetails.type,
      lastFourDigits: paymentDetails.cardNumber.slice(-4),
      expiryDate: paymentDetails.expiryDate,
      isDefault: paymentDetails.saveCard,
      createdAt: new Date().toISOString(),
      billingAddress: {
        line1: '',
        line2: '',
        city: '',
        state: '',
        postalCode: '',
        country: ''
      }
    };
    
    // If this is set as default, update other payment methods
    if (newPaymentMethod.isDefault) {
      const updatedPaymentMethods = paymentMethods.map(pm => ({
        ...pm,
        isDefault: false
      }));
      
      setPaymentMethods([...updatedPaymentMethods, newPaymentMethod]);
    } else {
      setPaymentMethods([...paymentMethods, newPaymentMethod]);
    }
    
    return newPaymentMethod.id;
  };
  
  // Navigate to a specific step
  const navigateToStep = (step: PaymentStep) => {
    setCurrentStep(step);
  };
  
  // Handle continue shopping
  const handleContinueShopping = () => {
    // Reset cart and go back to packages step
    setCart({
      id: `cart-${Date.now()}`,
      userId: 'current-user', // Assuming there's a current user ID available
      items: [],
      subtotal: 0,
      discountAmount: 0,
      total: 0,
      appliedPromotionalCode: undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setCurrentStep('packages');
  };
  
  // Handle cancel
  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
  };
  
  // Render step indicator
  const renderStepIndicator = () => {
    const steps = [
      { key: 'packages', label: 'Select Votes' },
      { key: 'cart', label: 'Cart' },
      { key: 'checkout', label: 'Checkout' },
      { key: 'confirmation', label: 'Confirmation' }
    ];
    
    return (
      <div className="mb-8">
        <div className="flex items-center justify-center">
          {steps.map((step, index) => (
            <React.Fragment key={step.key}>
              {/* Step Circle */}
              <div 
                className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  currentStep === step.key
                    ? 'bg-amber-500 text-white'
                    : steps.findIndex(s => s.key === currentStep) > index
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                }`}
              >
                {steps.findIndex(s => s.key === currentStep) > index ? (
                  <CheckCircle size={16} />
                ) : (
                  index + 1
                )}
              </div>
              
              {/* Step Label */}
              <div className="hidden sm:block mx-2">
                <p 
                  className={`text-sm ${
                    currentStep === step.key
                      ? 'font-medium text-amber-600'
                      : steps.findIndex(s => s.key === currentStep) > index
                        ? 'font-medium text-green-600'
                        : 'text-gray-500'
                  }`}
                >
                  {step.label}
                </p>
              </div>
              
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div 
                  className={`flex-1 h-1 max-w-[50px] mx-1 ${
                    steps.findIndex(s => s.key === currentStep) > index
                      ? 'bg-green-500'
                      : 'bg-gray-200'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  };
  
  // Render current step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 'packages':
        return (
          <VotePackages
            votePackages={votePackages}
            packages={votePackages}
            onAddToCart={handleAddToCart}
            onSelectPackage={(pkg) => handleAddToCart(pkg, 1)}
            contestName={contestName}
            contestantName={contestantName}
          />
        );
      
      case 'cart':
        return (
          <ShoppingCartComponent
            cart={cart}
            promotionalCodes={promotionalCodes}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onApplyPromoCode={handleApplyPromoCode}
            onRemovePromoCode={handleRemovePromoCode}
            onCheckout={async () => navigateToStep('checkout')}
            selectedPackage={null}
            quantity={1}
            onQuantityChange={(newQuantity) => {}}
            onClearCart={() => handleClearCart()}
            isProcessing={false}
            currentVoteBalance={0}
            contestantNames={{ [contestantId || 'default-contestant']: contestantName || 'Contestant' }}
            contestNames={{ [contestId || 'default-contest']: contestName || 'Contest' }}
          />
        );
      
      case 'checkout':
        return (
          <CheckoutComponent
            cart={cart}
            savedPaymentMethods={paymentMethods}
            onPaymentComplete={handlePaymentComplete}
            onAddNewPaymentMethod={handleAddPaymentMethod}
            onCancel={() => navigateToStep('cart')}
          />
        );
      
      case 'confirmation':
        return completedTransaction ? (
          <PaymentConfirmation
            transaction={completedTransaction}
            contestName={contestName}
            contestantName={contestantName}
            onViewReceipt={(transactionId) => {
              // In a real app, this would open the receipt
              console.log('View receipt for transaction:', transactionId);
            }}
            onContinueShopping={handleContinueShopping}
            onViewVoteCredits={() => {
              // In a real app, this would navigate to vote credits page
              console.log('View vote credits');
            }}
          />
        ) : (
          <div className="text-center py-8">
            <p>Transaction not found. Please try again.</p>
            <button
              onClick={handleContinueShopping}
              className="mt-4 px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600"
            >
              Return to Shop
            </button>
          </div>
        );
      
      default:
        return null;
    }
  };
  
  // Navigation buttons
  const renderNavigation = () => {
    if (currentStep === 'packages' || currentStep === 'confirmation') {
      return null;
    }
    
    return (
      <div className="mt-8 flex justify-between">
        <button
          onClick={() => {
            if (currentStep === 'cart') {
              navigateToStep('packages');
            } else if (currentStep === 'checkout') {
              navigateToStep('cart');
            }
          }}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
        >
          <ArrowLeft size={16} />
          <span>
            {currentStep === 'cart' ? 'Continue Shopping' : 'Back to Cart'}
          </span>
        </button>
        
        {currentStep === 'cart' && cart.items.length > 0 && (
          <button
            onClick={() => navigateToStep('checkout')}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight size={16} />
          </button>
        )}
      </div>
    );
  };
  
  return (
    <div className="max-w-6xl mx-auto">
      {/* Step Indicator */}
      {renderStepIndicator()}
      
      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderStepContent()}
        </motion.div>
      </AnimatePresence>
      
      {/* Navigation */}
      {renderNavigation()}
    </div>
  );
};

export default PaymentFlowManager;
