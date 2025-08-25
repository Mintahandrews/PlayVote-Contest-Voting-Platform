// Removed unused import

// Payment method types
export type PaymentMethodType = 'credit_card' | 'paypal' | 'apple_pay' | 'google_pay' | 'bank_transfer';

// Payment status types
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded' | 'partially_refunded' | 'disputed';

// Payout status types
export type PayoutStatus = 'scheduled' | 'processing' | 'completed' | 'failed' | 'on_hold';

// Vote package types
export interface VotePackage {
  id: string;
  contestId: string;
  name: string;
  description: string;
  voteCount: number;
  price: number;
  isPopular?: boolean;
  features?: string[];
  isBestValue?: boolean;
  bonusVotes?: number;
  maxPurchaseLimit?: number; // Maximum number of packages a user can purchase
}

// Promotional code types
export interface PromotionalCode {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed_amount';
  discountValue: number; // Percentage or fixed amount
  minPurchaseAmount?: number;
  maxDiscountAmount?: number;
  validFrom: string; // ISO date string
  validUntil: string; // ISO date string
  usageLimit?: number;
  currentUsageCount: number;
  isActive: boolean;
  applicableContestIds?: string[]; // If empty, applies to all contests
  createdBy: string; // Organization ID
}

// Cart item interface
export interface CartItem {
  id: string;
  votePackageId: string;
  contestId: string;
  contestantId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  bonusVotes: number;
  voteCount: number; // Number of votes per item
}

// Shopping cart interface
export interface ShoppingCart {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  appliedPromotionalCode?: string;
  total: number;
  createdAt: string;
  updatedAt: string;
}

// Payment method interface
export interface PaymentMethod {
  id: string;
  userId: string;
  type: PaymentMethodType;
  isDefault: boolean;
  lastFourDigits?: string; // For credit cards
  expiryDate?: string; // For credit cards (MM/YY)
  cardBrand?: string; // Visa, Mastercard, etc.
  email?: string; // For PayPal
  billingAddress?: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  createdAt: string;
}

// Transaction interface
export interface Transaction {
  id: string;
  userId: string;
  contestId: string;
  contestantId?: string;
  votePackageId: string;
  amount: number;
  voteCount: number;
  bonusVotes: number;
  paymentMethodId: string;
  paymentMethodType: PaymentMethodType;
  status: PaymentStatus;
  platformFee: number; // 17.5% of amount
  organizationRevenue: number; // amount - platformFee
  refundedAmount?: number;
  refundReason?: string;
  promotionalCodeId?: string;
  discountAmount?: number;
  receiptUrl?: string;
  createdAt: string;
  updatedAt: string;
}

// Payout interface
export interface Payout {
  id: string;
  organizationId: string;
  amount: number;
  status: PayoutStatus;
  paymentMethod: {
    type: 'bank_transfer' | 'paypal' | 'check';
    accountLastFour?: string;
    email?: string;
  };
  // For display purposes in the UI
  paymentMethodType?: string; // Simple string representation of payment method
  date?: string; // Date for display (can be scheduledDate or processedDate)
  transactionIds: string[]; // IDs of transactions included in this payout
  scheduledDate: string;
  processedDate?: string;
  reference?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Revenue summary interface
export interface RevenueSummary {
  totalRevenue: number;
  platformFees: number;
  netRevenue: number;
  pendingPayouts: number;
  completedPayouts: number;
  refundedAmount: number;
  revenueGrowth: number; // Growth percentage compared to previous period
  totalVotes: number; // Total number of votes across all contests
  averageRevenuePerVote: number; // Average revenue per vote
  contestRevenue: {
    contestId: string;
    contestName: string;
    revenue: number;
    votes: number;
  }[];
  revenueByDay: {
    date: string;
    amount: number;
  }[];
}

// Vote credit balance interface
export interface VoteCreditBalance {
  userId: string;
  totalCredits: number;
  availableCredits: number;
  usedCredits: number;
  expiredCredits: number;
  expiringCredits: number;
  creditHistory: {
    id: string;
    amount: number;
    type: 'purchase' | 'usage' | 'expiration' | 'refund' | 'bonus';
    contestId?: string;
    contestantId?: string;
    transactionId?: string;
    createdAt: string;
    // Additional properties needed by VoteCreditsBalance component
    date?: string;
    description?: string;
    contestName?: string;
    contestantName?: string;
  }[];
}

// Platform fee calculation
export const calculatePlatformFee = (amount: number): number => {
  const platformFeePercentage = 0.175; // 17.5%
  return parseFloat((amount * platformFeePercentage).toFixed(2));
};

// Calculate organization revenue after platform fee
export const calculateOrganizationRevenue = (amount: number): number => {
  const platformFee = calculatePlatformFee(amount);
  return parseFloat((amount - platformFee).toFixed(2));
};

// Calculate discount amount
export const calculateDiscount = (
  amount: number,
  promoCode: PromotionalCode
): number => {
  if (!promoCode.isActive) return 0;
  
  const now = new Date();
  const validFrom = new Date(promoCode.validFrom);
  const validUntil = new Date(promoCode.validUntil);
  
  if (now < validFrom || now > validUntil) return 0;
  if (promoCode.usageLimit && promoCode.currentUsageCount >= promoCode.usageLimit) return 0;
  if (promoCode.minPurchaseAmount && amount < promoCode.minPurchaseAmount) return 0;
  
  let discountAmount = 0;
  
  if (promoCode.discountType === 'percentage') {
    discountAmount = amount * (promoCode.discountValue / 100);
  } else {
    discountAmount = promoCode.discountValue;
  }
  
  if (promoCode.maxDiscountAmount && discountAmount > promoCode.maxDiscountAmount) {
    discountAmount = promoCode.maxDiscountAmount;
  }
  
  return parseFloat(discountAmount.toFixed(2));
};

// Calculate bulk discount based on quantity
export const calculateBulkDiscount = (
  unitPrice: number,
  quantity: number
): { discountPercentage: number; discountedPrice: number } => {
  let discountPercentage = 0;
  
  if (quantity >= 100) {
    discountPercentage = 20; // 20% discount for 100+ votes
  } else if (quantity >= 50) {
    discountPercentage = 15; // 15% discount for 50+ votes
  } else if (quantity >= 25) {
    discountPercentage = 10; // 10% discount for 25+ votes
  } else if (quantity >= 10) {
    discountPercentage = 5; // 5% discount for 10+ votes
  }
  
  const discountedPrice = parseFloat((unitPrice * (1 - discountPercentage / 100)).toFixed(2));
  
  return {
    discountPercentage,
    discountedPrice
  };
};
