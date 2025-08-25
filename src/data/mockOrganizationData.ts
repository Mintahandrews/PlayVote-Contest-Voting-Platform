import { OrganizationUser } from './userModels';

// Generate mock organization users
export const mockOrganizations: OrganizationUser[] = [
  {
    id: 'org-001',
    email: 'contact@eaglessports.com',
    username: 'eaglessports',
    displayName: 'Eagles Sports Association',
    avatarUrl: '/assets/avatars/eagles-logo.png',
    createdAt: '2024-01-15T08:30:00Z',
    lastLogin: '2025-07-02T14:22:10Z',
    isActive: true,
    role: 'organization',
    notificationPreferences: {
      email: {
        contestUpdates: true,
        resultAnnouncements: true,
        newContests: false,
        platformUpdates: true,
        marketing: false
      },
      push: {
        contestUpdates: true,
        resultAnnouncements: true,
        newContests: false,
        platformUpdates: false
      },
      sms: {
        contestUpdates: false,
        resultAnnouncements: true
      }
    },
    privacySettings: {
      profileVisibility: 'public',
      hideVotingHistory: true,
      showFavorites: false,
      allowTagging: true,
      allowDirectMessages: true,
      dataSharing: true
    },
    organizationProfile: {
      name: 'Eagles Sports Association',
      description: 'Official organization for Eagles sports teams and events across the region.',
      website: 'https://eaglessports.org',
      industry: 'Sports & Recreation',
      size: 'medium',
      foundedYear: 1998,
      location: {
        address: '123 Stadium Way',
        city: 'Philadelphia',
        state: 'PA',
        country: 'USA',
        postalCode: '19019'
      },
      contactEmail: 'contact@eaglessports.com',
      contactPhone: '(215) 555-1234',
      socialLinks: {
        facebook: 'https://facebook.com/eaglessports',
        twitter: 'https://twitter.com/eaglessports',
        instagram: 'https://instagram.com/eaglessports',
        youtube: 'https://youtube.com/eaglessports'
      },
      logo: '/assets/logos/eagles-logo.png',
      coverImage: '/assets/covers/eagles-cover.jpg',
      contestsCreated: 24,
      totalRevenue: 87500,
      platformFeesTotal: 15312.50,
      netRevenue: 72187.50
    },
    subscriptionPlan: {
      planId: 'plan-pro-001',
      name: 'Pro',
      price: 99.99,
      billingCycle: 'monthly',
      startDate: '2025-01-15T00:00:00Z',
      endDate: '2025-08-15T00:00:00Z',
      autoRenew: true,
      features: [
        'Unlimited contests',
        'Advanced analytics',
        'Custom branding',
        'Priority support',
        'Team management'
      ],
      contestsLimit: 50,
      contestsRemaining: 26,
      status: 'active'
    },
    paymentHistory: [
      {
        id: 'payment-001',
        date: '2025-07-01T10:15:22Z',
        amount: 99.99,
        description: 'Pro Plan - Monthly Subscription',
        status: 'completed',
        paymentMethod: {
          type: 'credit_card',
          last4: '4242',
          brand: 'Visa'
        },
        invoice: '/invoices/inv-001.pdf'
      },
      {
        id: 'payment-002',
        date: '2025-06-01T09:12:45Z',
        amount: 99.99,
        description: 'Pro Plan - Monthly Subscription',
        status: 'completed',
        paymentMethod: {
          type: 'credit_card',
          last4: '4242',
          brand: 'Visa'
        },
        invoice: '/invoices/inv-002.pdf'
      },
      {
        id: 'payment-003',
        date: '2025-05-01T11:05:33Z',
        amount: 99.99,
        description: 'Pro Plan - Monthly Subscription',
        status: 'completed',
        paymentMethod: {
          type: 'credit_card',
          last4: '4242',
          brand: 'Visa'
        },
        invoice: '/invoices/inv-003.pdf'
      }
    ],
    teamMembers: [
      {
        id: 'team-001',
        email: 'john@eaglessports.com',
        name: 'John Reynolds',
        role: 'owner',
        avatarUrl: '/assets/avatars/john.jpg',
        dateAdded: '2024-01-15T08:30:00Z',
        status: 'active',
        permissions: {
          createContests: true,
          editContests: true,
          viewAnalytics: true,
          manageTeam: true,
          manageBilling: true
        }
      },
      {
        id: 'team-002',
        email: 'sarah@eaglessports.com',
        name: 'Sarah Johnson',
        role: 'admin',
        avatarUrl: '/assets/avatars/sarah.jpg',
        dateAdded: '2024-02-10T14:45:00Z',
        status: 'active',
        permissions: {
          createContests: true,
          editContests: true,
          viewAnalytics: true,
          manageTeam: true,
          manageBilling: false
        }
      },
      {
        id: 'team-003',
        email: 'mike@eaglessports.com',
        name: 'Mike Chen',
        role: 'editor',
        avatarUrl: '/assets/avatars/mike.jpg',
        dateAdded: '2024-03-22T09:15:00Z',
        status: 'active',
        permissions: {
          createContests: true,
          editContests: true,
          viewAnalytics: true,
          manageTeam: false,
          manageBilling: false
        }
      },
      {
        id: 'team-004',
        email: 'lisa@eaglessports.com',
        name: 'Lisa Garcia',
        role: 'viewer',
        avatarUrl: '/assets/avatars/lisa.jpg',
        dateAdded: '2024-05-05T11:30:00Z',
        status: 'active',
        permissions: {
          createContests: false,
          editContests: false,
          viewAnalytics: true,
          manageTeam: false,
          manageBilling: false
        }
      },
      {
        id: 'team-005',
        email: 'alex@example.com',
        name: 'Alex Thompson',
        role: 'editor',
        avatarUrl: '/assets/avatars/default.jpg',
        dateAdded: '2025-06-15T10:00:00Z',
        status: 'invited',
        permissions: {
          createContests: true,
          editContests: true,
          viewAnalytics: true,
          manageTeam: false,
          manageBilling: false
        }
      }
    ],
    verificationStatus: {
      isVerified: true,
      status: 'verified',
      submittedDate: '2024-01-16T14:22:10Z',
      verifiedDate: '2024-01-18T09:45:33Z',
      documents: [
        {
          id: 'doc-001',
          type: 'business_registration',
          name: 'Business Registration Certificate',
          fileUrl: '/documents/eagles-business-reg.pdf',
          uploadDate: '2024-01-16T14:20:10Z',
          status: 'approved'
        },
        {
          id: 'doc-002',
          type: 'sports_affiliation',
          name: 'Sports League Affiliation',
          fileUrl: '/documents/eagles-league-affiliation.pdf',
          uploadDate: '2024-01-16T14:21:45Z',
          status: 'approved'
        }
      ]
    }
  },
  {
    id: 'org-002',
    email: 'info@tigersleague.com',
    username: 'tigersleague',
    displayName: 'Tigers Youth League',
    avatarUrl: '/assets/avatars/tigers-logo.png',
    createdAt: '2024-03-10T11:45:00Z',
    lastLogin: '2025-07-01T16:30:22Z',
    isActive: true,
    role: 'organization',
    notificationPreferences: {
      email: {
        contestUpdates: true,
        resultAnnouncements: true,
        newContests: true,
        platformUpdates: true,
        marketing: true
      },
      push: {
        contestUpdates: true,
        resultAnnouncements: true,
        newContests: true,
        platformUpdates: true
      },
      sms: {
        contestUpdates: true,
        resultAnnouncements: true
      }
    },
    privacySettings: {
      profileVisibility: 'public',
      hideVotingHistory: true,
      showFavorites: false,
      allowTagging: true,
      allowDirectMessages: true,
      dataSharing: true
    },
    organizationProfile: {
      name: 'Tigers Youth League',
      description: 'Youth sports organization focused on developing young athletes in basketball and soccer.',
      website: 'https://tigersleague.org',
      industry: 'Youth Sports',
      size: 'small',
      foundedYear: 2010,
      location: {
        address: '456 Youth Center Drive',
        city: 'Chicago',
        state: 'IL',
        country: 'USA',
        postalCode: '60601'
      },
      contactEmail: 'info@tigersleague.com',
      contactPhone: '(312) 555-6789',
      socialLinks: {
        facebook: 'https://facebook.com/tigersleague',
        instagram: 'https://instagram.com/tigersleague',
        twitter: 'https://twitter.com/tigersleague'
      },
      logo: '/assets/logos/tigers-logo.png',
      coverImage: '/assets/covers/tigers-cover.jpg',
      contestsCreated: 12,
      totalRevenue: 24500,
      platformFeesTotal: 4287.50,
      netRevenue: 20212.50
    },
    subscriptionPlan: {
      planId: 'plan-basic-001',
      name: 'Basic',
      price: 29.99,
      billingCycle: 'monthly',
      startDate: '2025-03-10T00:00:00Z',
      endDate: '2025-08-10T00:00:00Z',
      autoRenew: true,
      features: [
        '15 contests per month',
        'Basic analytics',
        'Email support',
        'Standard branding'
      ],
      contestsLimit: 15,
      contestsRemaining: 3,
      status: 'active'
    },
    paymentHistory: [
      {
        id: 'payment-004',
        date: '2025-07-01T08:30:15Z',
        amount: 29.99,
        description: 'Basic Plan - Monthly Subscription',
        status: 'completed',
        paymentMethod: {
          type: 'credit_card',
          last4: '1234',
          brand: 'Mastercard'
        },
        invoice: '/invoices/inv-004.pdf'
      },
      {
        id: 'payment-005',
        date: '2025-06-01T08:45:22Z',
        amount: 29.99,
        description: 'Basic Plan - Monthly Subscription',
        status: 'completed',
        paymentMethod: {
          type: 'credit_card',
          last4: '1234',
          brand: 'Mastercard'
        },
        invoice: '/invoices/inv-005.pdf'
      }
    ],
    teamMembers: [
      {
        id: 'team-006',
        email: 'robert@tigersleague.com',
        name: 'Robert Williams',
        role: 'owner',
        avatarUrl: '/assets/avatars/robert.jpg',
        dateAdded: '2024-03-10T11:45:00Z',
        status: 'active',
        permissions: {
          createContests: true,
          editContests: true,
          viewAnalytics: true,
          manageTeam: true,
          manageBilling: true
        }
      },
      {
        id: 'team-007',
        email: 'jessica@tigersleague.com',
        name: 'Jessica Lee',
        role: 'admin',
        avatarUrl: '/assets/avatars/jessica.jpg',
        dateAdded: '2024-03-15T09:30:00Z',
        status: 'active',
        permissions: {
          createContests: true,
          editContests: true,
          viewAnalytics: true,
          manageTeam: true,
          manageBilling: false
        }
      }
    ],
    verificationStatus: {
      isVerified: true,
      status: 'verified',
      submittedDate: '2024-03-11T10:15:00Z',
      verifiedDate: '2024-03-13T14:30:45Z',
      documents: [
        {
          id: 'doc-003',
          type: 'business_registration',
          name: 'Non-Profit Registration',
          fileUrl: '/documents/tigers-nonprofit-reg.pdf',
          uploadDate: '2024-03-11T10:12:30Z',
          status: 'approved'
        },
        {
          id: 'doc-004',
          type: 'sports_affiliation',
          name: 'Youth Sports Association Membership',
          fileUrl: '/documents/tigers-association-membership.pdf',
          uploadDate: '2024-03-11T10:14:15Z',
          status: 'approved'
        }
      ]
    }
  },
  {
    id: 'org-003',
    email: 'contact@panthersathletics.com',
    username: 'panthersathletics',
    displayName: 'Panthers Athletics Club',
    avatarUrl: '/assets/avatars/panthers-logo.png',
    createdAt: '2025-06-05T13:20:00Z',
    lastLogin: '2025-07-02T09:15:45Z',
    isActive: true,
    role: 'organization',
    notificationPreferences: {
      email: {
        contestUpdates: true,
        resultAnnouncements: true,
        newContests: false,
        platformUpdates: true,
        marketing: false
      },
      push: {
        contestUpdates: true,
        resultAnnouncements: true,
        newContests: false,
        platformUpdates: false
      },
      sms: {
        contestUpdates: false,
        resultAnnouncements: false
      }
    },
    privacySettings: {
      profileVisibility: 'public',
      hideVotingHistory: true,
      showFavorites: false,
      allowTagging: true,
      allowDirectMessages: true,
      dataSharing: true
    },
    organizationProfile: {
      name: 'Panthers Athletics Club',
      description: 'Professional athletics club with teams in track and field, swimming, and gymnastics.',
      website: 'https://panthersathletics.com',
      industry: 'Professional Sports',
      size: 'medium',
      foundedYear: 2005,
      location: {
        address: '789 Olympic Blvd',
        city: 'Los Angeles',
        state: 'CA',
        country: 'USA',
        postalCode: '90001'
      },
      contactEmail: 'contact@panthersathletics.com',
      contactPhone: '(213) 555-9876',
      socialLinks: {
        facebook: 'https://facebook.com/panthersathletics',
        twitter: 'https://twitter.com/panthersath',
        instagram: 'https://instagram.com/panthersathletics',
        youtube: 'https://youtube.com/panthersathletics'
      },
      logo: '/assets/logos/panthers-logo.png',
      coverImage: '/assets/covers/panthers-cover.jpg',
      contestsCreated: 3,
      totalRevenue: 5200,
      platformFeesTotal: 910,
      netRevenue: 4290
    },
    subscriptionPlan: {
      planId: 'plan-free-001',
      name: 'Free',
      price: 0,
      billingCycle: 'monthly',
      startDate: '2025-06-05T00:00:00Z',
      endDate: '2026-06-05T00:00:00Z',
      autoRenew: true,
      features: [
        '3 contests per month',
        'Basic analytics',
        'Community support',
        'VoteStash branding'
      ],
      contestsLimit: 3,
      contestsRemaining: 0,
      status: 'active'
    },
    paymentHistory: [],
    teamMembers: [
      {
        id: 'team-008',
        email: 'david@panthersathletics.com',
        name: 'David Kim',
        role: 'owner',
        avatarUrl: '/assets/avatars/david.jpg',
        dateAdded: '2025-06-05T13:20:00Z',
        status: 'active',
        permissions: {
          createContests: true,
          editContests: true,
          viewAnalytics: true,
          manageTeam: true,
          manageBilling: true
        }
      }
    ],
    verificationStatus: {
      isVerified: false,
      status: 'pending',
      submittedDate: '2025-06-06T10:30:00Z',
      documents: [
        {
          id: 'doc-005',
          type: 'business_registration',
          name: 'Business License',
          fileUrl: '/documents/panthers-business-license.pdf',
          uploadDate: '2025-06-06T10:28:45Z',
          status: 'pending'
        },
        {
          id: 'doc-006',
          type: 'sports_affiliation',
          name: 'Athletics Federation Membership',
          fileUrl: '/documents/panthers-federation-membership.pdf',
          uploadDate: '2025-06-06T10:29:30Z',
          status: 'pending'
        }
      ]
    }
  }
];

// Subscription plan options
export const subscriptionPlans = [
  {
    id: 'plan-free',
    name: 'Free',
    price: 0,
    billingCycle: 'monthly',
    features: [
      '3 contests per month',
      'Basic analytics',
      'Community support',
      'VoteStash branding'
    ],
    contestsLimit: 3,
    recommended: false
  },
  {
    id: 'plan-basic',
    name: 'Basic',
    price: 29.99,
    billingCycle: 'monthly',
    features: [
      '15 contests per month',
      'Basic analytics',
      'Email support',
      'Standard branding'
    ],
    contestsLimit: 15,
    recommended: false
  },
  {
    id: 'plan-pro',
    name: 'Pro',
    price: 99.99,
    billingCycle: 'monthly',
    features: [
      'Unlimited contests',
      'Advanced analytics',
      'Custom branding',
      'Priority support',
      'Team management'
    ],
    contestsLimit: 50,
    recommended: true
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise',
    price: 299.99,
    billingCycle: 'monthly',
    features: [
      'Unlimited contests',
      'Premium analytics',
      'White-label solution',
      'Dedicated support',
      'API access',
      'Custom integrations'
    ],
    contestsLimit: 999,
    recommended: false
  }
];
