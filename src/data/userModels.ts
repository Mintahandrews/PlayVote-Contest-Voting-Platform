// User Management System Data Models

// Base User Interface
export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio?: string;
  createdAt: string;
  lastLogin: string;
  isActive: boolean;
  role: 'admin' | 'organization' | 'fan';
  notificationPreferences: NotificationPreferences;
  privacySettings: PrivacySettings;
}

// Organization User
export interface OrganizationUser extends User {
  role: 'organization';
  organizationProfile: OrganizationProfile;
  subscriptionPlan: SubscriptionPlan;
  paymentHistory: PaymentRecord[];
  teamMembers: TeamMember[];
  verificationStatus: VerificationStatus;
}

// Fan User
export interface FanUser extends User {
  role: 'fan';
  fanProfile: FanProfile;
  profile?: {
    sportsInterests?: string[];
    [key: string]: any;
  };
  registrationDate: string;
  votingHistory: VotingRecord[];
  favoriteContests: string[]; // Contest IDs
  badges: Badge[];
  socialConnections: SocialConnection[];
}

// Admin User
export interface AdminUser extends User {
  role: 'admin';
  adminPermissions: AdminPermissions;
  activityLog: AdminActivity[];
}

// Organization Profile
export interface OrganizationProfile {
  name: string;
  description: string;
  website: string;
  industry: string;
  size: 'small' | 'medium' | 'large' | 'enterprise';
  foundedYear: number;
  location: {
    address: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  contactEmail: string;
  contactPhone: string;
  socialLinks: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  logo: string;
  coverImage: string;
  contestsCreated: number;
  totalRevenue: number;
  platformFeesTotal: number;
  netRevenue: number;
}

// Subscription Plan
export interface SubscriptionPlan {
  planId: string;
  name: 'Free' | 'Basic' | 'Pro' | 'Enterprise';
  price: number;
  billingCycle: 'monthly' | 'annual';
  startDate: string;
  endDate: string;
  autoRenew: boolean;
  features: string[];
  contestsLimit: number;
  contestsRemaining: number;
  status: 'active' | 'canceled' | 'past_due' | 'trialing';
}

// Payment Record
export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  description: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  paymentMethod: {
    type: 'credit_card' | 'paypal' | 'bank_transfer';
    last4?: string;
    brand?: string;
  };
  invoice: string; // URL to invoice
}

// Team Member
export interface TeamMember {
  id: string;
  email: string;
  name: string;
  role: 'owner' | 'admin' | 'editor' | 'viewer';
  avatarUrl: string;
  dateAdded: string;
  status: 'active' | 'invited' | 'deactivated';
  permissions: {
    createContests: boolean;
    editContests: boolean;
    viewAnalytics: boolean;
    manageTeam: boolean;
    manageBilling: boolean;
  };
}

// Verification Status
export interface VerificationStatus {
  isVerified: boolean;
  status: 'unverified' | 'pending' | 'verified' | 'rejected';
  submittedDate?: string;
  verifiedDate?: string;
  rejectionReason?: string;
  documents: VerificationDocument[];
}

// Verification Document
export interface VerificationDocument {
  id: string;
  type: 'business_registration' | 'tax_id' | 'identity_proof' | 'address_proof' | 'sports_affiliation';
  name: string;
  fileUrl: string;
  uploadDate: string;
  status: 'pending' | 'approved' | 'rejected';
  notes?: string;
}

// Fan Profile
export interface FanProfile {
  bio: string;
  interests: string[];
  location: string;
  joinDate: string;
  totalVotes: number;
  contestsVoted: number;
  favoriteCategories: string[];
  level: number; // Fan engagement level
  points: number; // Points earned through platform activity
}

// Voting Record
export interface VotingRecord {
  id: string;
  contestId: string;
  contestTitle: string;
  contestantId: string;
  contestantName: string;
  date: string;
  voteCount: number;
  paymentAmount?: number; // If paid votes
}

// Badge
export interface Badge {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
  category: 'voting' | 'engagement' | 'loyalty' | 'special';
  dateEarned: string;
  level?: number; // For tiered badges
}

// Social Connection
export interface SocialConnection {
  userId: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  connectionDate: string;
  type: 'friend' | 'following';
}

// Notification Preferences
export interface NotificationPreferences {
  email: {
    contestUpdates: boolean;
    resultAnnouncements: boolean;
    newContests: boolean;
    platformUpdates: boolean;
    marketing: boolean;
  };
  push: {
    contestUpdates: boolean;
    resultAnnouncements: boolean;
    newContests: boolean;
    platformUpdates: boolean;
  };
  sms: {
    contestUpdates: boolean;
    resultAnnouncements: boolean;
  };
}

// Privacy Settings
export interface PrivacySettings {
  profileVisibility: 'public' | 'private' | 'friends';
  hideVotingHistory: boolean;
  showFavorites: boolean;
  allowTagging: boolean;
  allowDirectMessages: boolean;
  dataSharing: boolean; // For analytics and improvements
}

// Admin Permissions
export interface AdminPermissions {
  manageUsers: boolean;
  manageContests: boolean;
  manageVerifications: boolean;
  manageBilling: boolean;
  viewAnalytics: boolean;
  systemSettings: boolean;
  superAdmin: boolean;
}

// Admin Activity
export interface AdminActivity {
  id: string;
  action: string;
  targetType: 'user' | 'contest' | 'verification' | 'payment' | 'system';
  targetId: string;
  date: string;
  notes?: string;
}

// Platform Fee Calculation
export const calculatePlatformFee = (amount: number): number => {
  // 17.5% commission
  return amount * 0.175;
};

export const calculateNetRevenue = (amount: number): number => {
  return amount - calculatePlatformFee(amount);
};
