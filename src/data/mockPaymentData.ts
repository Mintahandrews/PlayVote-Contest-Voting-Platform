import { 
  VotePackage, 
  PromotionalCode, 
  ShoppingCart, 
  PaymentMethod, 
  Transaction, 
  Payout,
  RevenueSummary,
  VoteCreditBalance,
  calculatePlatformFee,
  calculateOrganizationRevenue
} from './paymentModels';

// Mock Vote Packages
export const mockVotePackages: VotePackage[] = [
  {
    id: 'vp-1',
    contestId: 'contest-123',
    name: 'Starter Pack',
    description: 'Get started with a small pack of votes',
    voteCount: 10,
    price: 4.99,
    bonusVotes: 0
  },
  {
    id: 'vp-2',
    contestId: 'contest-123',
    name: 'Popular Pack',
    description: 'Our most popular vote package',
    voteCount: 25,
    price: 9.99,
    isPopular: true,
    bonusVotes: 3
  },
  {
    id: 'vp-3',
    contestId: 'contest-123',
    name: 'Super Supporter',
    description: 'Show your support with a large vote package',
    voteCount: 50,
    price: 17.99,
    bonusVotes: 8
  },
  {
    id: 'vp-4',
    contestId: 'contest-123',
    name: 'Ultimate Fan',
    description: 'The best value for dedicated fans',
    voteCount: 100,
    price: 29.99,
    isBestValue: true,
    bonusVotes: 25
  },
  {
    id: 'vp-5',
    contestId: 'contest-123',
    name: 'Mega Supporter',
    description: 'Maximum support for your favorite contestant',
    voteCount: 250,
    price: 59.99,
    bonusVotes: 75
  }
];

// Mock Promotional Codes
export const mockPromotionalCodes: PromotionalCode[] = [
  {
    id: 'promo-1',
    code: 'WELCOME10',
    discountType: 'percentage',
    discountValue: 10,
    minPurchaseAmount: 5,
    validFrom: '2025-06-01T00:00:00Z',
    validUntil: '2025-08-31T23:59:59Z',
    usageLimit: 1000,
    currentUsageCount: 342,
    isActive: true,
    createdBy: 'org-123'
  },
  {
    id: 'promo-2',
    code: 'SUMMER2025',
    discountType: 'percentage',
    discountValue: 15,
    minPurchaseAmount: 10,
    validFrom: '2025-06-15T00:00:00Z',
    validUntil: '2025-09-15T23:59:59Z',
    usageLimit: 500,
    currentUsageCount: 127,
    isActive: true,
    createdBy: 'org-123'
  },
  {
    id: 'promo-3',
    code: 'FIVER',
    discountType: 'fixed_amount',
    discountValue: 5,
    minPurchaseAmount: 20,
    validFrom: '2025-07-01T00:00:00Z',
    validUntil: '2025-07-31T23:59:59Z',
    usageLimit: 200,
    currentUsageCount: 45,
    isActive: true,
    createdBy: 'org-123'
  },
  {
    id: 'promo-4',
    code: 'CONTEST123',
    discountType: 'percentage',
    discountValue: 20,
    minPurchaseAmount: 15,
    validFrom: '2025-06-01T00:00:00Z',
    validUntil: '2025-07-15T23:59:59Z',
    usageLimit: 300,
    currentUsageCount: 89,
    isActive: true,
    applicableContestIds: ['contest-123'],
    createdBy: 'org-123'
  }
];

// Mock Shopping Cart
export const mockShoppingCart: ShoppingCart = {
  id: 'cart-1',
  userId: 'user-123',
  items: [
    {
      id: 'item-1',
      votePackageId: 'vp-2',
      contestId: 'contest-123',
      contestantId: 'contestant-456',
      quantity: 1,
      unitPrice: 9.99,
      totalPrice: 9.99,
      bonusVotes: 3,
      voteCount: 10
    },
    {
      id: 'item-2',
      votePackageId: 'vp-4',
      contestId: 'contest-123',
      contestantId: 'contestant-789',
      quantity: 2,
      unitPrice: 19.99,
      totalPrice: 39.98,
      bonusVotes: 10,
      voteCount: 25
    }
  ],
  subtotal: 49.97,
  discountAmount: 0,
  appliedPromotionalCode: null,
  total: 49.97,
  createdAt: '2025-07-02T14:30:00Z',
  updatedAt: '2025-07-02T14:35:22Z'
};

// Mock Payment Methods
export const mockPaymentMethods: PaymentMethod[] = [
  {
    id: 'pm-1',
    userId: 'user-123',
    type: 'credit_card',
    isDefault: true,
    lastFourDigits: '4242',
    expiryDate: '05/27',
    cardBrand: 'Visa',
    billingAddress: {
      line1: '123 Main St',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94105',
      country: 'US'
    },
    createdAt: '2025-05-15T10:23:45Z'
  },
  {
    id: 'pm-2',
    userId: 'user-123',
    type: 'paypal',
    isDefault: false,
    email: 'user@example.com',
    createdAt: '2025-06-02T15:12:33Z'
  },
  {
    id: 'pm-3',
    userId: 'user-123',
    type: 'apple_pay',
    isDefault: false,
    createdAt: '2025-06-10T09:45:12Z'
  }
];

// Generate mock transactions
const generateMockTransactions = (): Transaction[] => {
  const transactions: Transaction[] = [];
  const statuses: Array<'completed' | 'refunded' | 'failed'> = ['completed', 'completed', 'completed', 'completed', 'refunded', 'failed'];
  const paymentTypes: Array<'credit_card' | 'paypal' | 'apple_pay'> = ['credit_card', 'credit_card', 'paypal', 'apple_pay'];
  const contestIds = ['contest-123', 'contest-456', 'contest-789'];
  const contestantIds = ['contestant-111', 'contestant-222', 'contestant-333', 'contestant-444'];
  const votePackageIds = ['vp-1', 'vp-2', 'vp-3', 'vp-4', 'vp-5'];
  const paymentMethodIds = ['pm-1', 'pm-2', 'pm-3'];
  
  // Generate 50 random transactions over the past 30 days
  for (let i = 0; i < 50; i++) {
    const amount = parseFloat((Math.random() * 50 + 4.99).toFixed(2));
    const platformFee = calculatePlatformFee(amount);
    const organizationRevenue = calculateOrganizationRevenue(amount);
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const voteCount = Math.floor(Math.random() * 100) + 5;
    const bonusVotes = Math.floor(voteCount * 0.2);
    
    const daysAgo = Math.floor(Math.random() * 30);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    
    const transaction: Transaction = {
      id: `tx-${i + 1}`,
      userId: `user-${Math.floor(Math.random() * 10) + 1}`,
      contestId: contestIds[Math.floor(Math.random() * contestIds.length)],
      contestantId: contestantIds[Math.floor(Math.random() * contestantIds.length)],
      votePackageId: votePackageIds[Math.floor(Math.random() * votePackageIds.length)],
      amount,
      voteCount,
      bonusVotes,
      paymentMethodId: paymentMethodIds[Math.floor(Math.random() * paymentMethodIds.length)],
      paymentMethodType: paymentTypes[Math.floor(Math.random() * paymentTypes.length)],
      status,
      platformFee,
      organizationRevenue,
      receiptUrl: `https://receipts.votestash.com/receipt-${i + 1}.pdf`,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString()
    };
    
    if (status === 'refunded') {
      transaction.refundedAmount = amount;
      transaction.refundReason = 'Customer requested refund';
    }
    
    transactions.push(transaction);
  }
  
  return transactions;
};

export const mockTransactions = generateMockTransactions();

// Mock Payouts
export const mockPayouts: Payout[] = [
  {
    id: 'payout-1',
    organizationId: 'org-123',
    amount: 1250.75,
    status: 'completed',
    paymentMethod: {
      type: 'bank_transfer',
      accountLastFour: '9876'
    },
    transactionIds: ['tx-1', 'tx-2', 'tx-3', 'tx-4', 'tx-5'],
    scheduledDate: '2025-06-15T00:00:00Z',
    processedDate: '2025-06-15T14:23:45Z',
    reference: 'VS-PO-20250615-001',
    createdAt: '2025-06-10T00:00:00Z',
    updatedAt: '2025-06-15T14:23:45Z'
  },
  {
    id: 'payout-2',
    organizationId: 'org-123',
    amount: 875.50,
    status: 'scheduled',
    paymentMethod: {
      type: 'bank_transfer',
      accountLastFour: '9876'
    },
    transactionIds: ['tx-6', 'tx-7', 'tx-8', 'tx-9'],
    scheduledDate: '2025-07-15T00:00:00Z',
    createdAt: '2025-07-01T00:00:00Z',
    updatedAt: '2025-07-01T00:00:00Z'
  },
  {
    id: 'payout-3',
    organizationId: 'org-123',
    amount: 450.25,
    status: 'processing',
    paymentMethod: {
      type: 'paypal',
      email: 'org@example.com'
    },
    transactionIds: ['tx-10', 'tx-11', 'tx-12'],
    scheduledDate: '2025-07-05T00:00:00Z',
    createdAt: '2025-07-01T00:00:00Z',
    updatedAt: '2025-07-05T10:15:22Z'
  }
];

// Mock Revenue Summary
export const mockRevenueSummary: RevenueSummary = {
  totalRevenue: 3500.75,
  platformFees: 612.63,
  netRevenue: 2888.12,
  pendingPayouts: 1325.75,
  completedPayouts: 1250.75,
  refundedAmount: 125.50,
  revenueGrowth: 12.5, // Growth percentage compared to previous period
  totalVotes: 7850, // Total number of votes across all contests
  averageRevenuePerVote: 0.45, // Average revenue per vote
  contestRevenue: [
    {
      contestId: 'contest-123',
      contestName: 'Summer Basketball Tournament',
      revenue: 1850.25,
      votes: 4250
    },
    {
      contestId: 'contest-456',
      contestName: 'Regional Football Championship',
      revenue: 1125.50,
      votes: 2750
    },
    {
      contestId: 'contest-789',
      contestName: 'Local Tennis Tournament',
      revenue: 525.00,
      votes: 1200
    }
  ],
  revenueByDay: Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return {
      date: date.toISOString().split('T')[0],
      amount: parseFloat((Math.random() * 150 + 50).toFixed(2))
    };
  })
};

// Mock Vote Credit Balance
export const mockVoteCreditBalance: VoteCreditBalance = {
  userId: 'user-123',
  totalCredits: 500,
  availableCredits: 325,
  usedCredits: 150,
  expiredCredits: 25,
  expiringCredits: 50,
  creditHistory: [
    {
      id: 'credit-1',
      amount: 100,
      type: 'purchase',
      transactionId: 'tx-1',
      createdAt: '2025-06-15T10:23:45Z'
    },
    {
      id: 'credit-2',
      amount: 25,
      type: 'bonus',
      transactionId: 'tx-1',
      createdAt: '2025-06-15T10:23:45Z'
    },
    {
      id: 'credit-3',
      amount: -50,
      type: 'usage',
      contestId: 'contest-123',
      contestantId: 'contestant-456',
      createdAt: '2025-06-20T14:30:12Z'
    },
    {
      id: 'credit-4',
      amount: 200,
      type: 'purchase',
      transactionId: 'tx-5',
      createdAt: '2025-06-25T09:15:30Z'
    },
    {
      id: 'credit-5',
      amount: 50,
      type: 'bonus',
      transactionId: 'tx-5',
      createdAt: '2025-06-25T09:15:30Z'
    },
    {
      id: 'credit-6',
      amount: -100,
      type: 'usage',
      contestId: 'contest-456',
      contestantId: 'contestant-789',
      createdAt: '2025-06-28T16:45:22Z'
    },
    {
      id: 'credit-7',
      amount: -25,
      type: 'expiration',
      createdAt: '2025-07-01T00:00:00Z'
    },
    {
      id: 'credit-8',
      amount: 150,
      type: 'purchase',
      transactionId: 'tx-10',
      createdAt: '2025-07-02T11:33:45Z'
    }
  ]
};
