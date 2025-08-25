import { FanUser } from './userModels';

// Generate mock fan users
export const mockFans: FanUser[] = [
  {
    id: 'fan-001',
    email: 'michael.johnson@example.com',
    username: 'mjohnson',
    displayName: 'Michael Johnson',
    avatarUrl: '/assets/avatars/michael.jpg',
    createdAt: '2024-02-15T14:30:00Z',
    registrationDate: '2024-02-15T14:30:00Z',
    lastLogin: '2025-07-02T18:45:22Z',
    isActive: true,
    role: 'fan',
    notificationPreferences: {
      email: {
        contestUpdates: true,
        resultAnnouncements: true,
        newContests: true,
        platformUpdates: false,
        marketing: false
      },
      push: {
        contestUpdates: true,
        resultAnnouncements: true,
        newContests: true,
        platformUpdates: false
      },
      sms: {
        contestUpdates: false,
        resultAnnouncements: true
      }
    },
    privacySettings: {
      profileVisibility: 'public',
      hideVotingHistory: false,
      showFavorites: true,
      allowTagging: true,
      allowDirectMessages: true,
      dataSharing: true
    },
    fanProfile: {
      bio: 'Passionate basketball fan and youth coach. Love supporting local teams!',
      interests: ['Basketball', 'Football', 'Coaching'],
      location: 'Chicago, IL',
      joinDate: '2024-02-15T14:30:00Z',
      totalVotes: 187,
      contestsVoted: 24,
      favoriteCategories: ['Basketball', 'Youth Sports', 'College Sports'],
      level: 8,
      points: 2450
    },
    votingHistory: [
      {
        id: 'vote-001',
        contestId: 'contest-001',
        contestTitle: 'Chicago Youth Basketball MVP',
        contestantId: 'contestant-005',
        contestantName: 'Marcus Williams',
        date: '2025-06-28T15:30:45Z',
        voteCount: 5,
        paymentAmount: 5.00
      },
      {
        id: 'vote-002',
        contestId: 'contest-002',
        contestTitle: 'College Basketball Player of the Month',
        contestantId: 'contestant-012',
        contestantName: 'James Rodriguez',
        date: '2025-06-15T10:22:33Z',
        voteCount: 10,
        paymentAmount: 10.00
      },
      {
        id: 'vote-003',
        contestId: 'contest-003',
        contestTitle: 'High School Basketball Tournament MVP',
        contestantId: 'contestant-023',
        contestantName: 'Tyler Johnson',
        date: '2025-05-20T14:15:10Z',
        voteCount: 3,
        paymentAmount: 3.00
      }
    ],
    favoriteContests: ['contest-001', 'contest-002', 'contest-005', 'contest-008'],
    badges: [
      {
        id: 'badge-001',
        name: 'Super Voter',
        description: 'Cast over 100 votes across all contests',
        iconUrl: '/assets/badges/super-voter.png',
        category: 'voting',
        dateEarned: '2025-04-10T09:15:22Z'
      },
      {
        id: 'badge-002',
        name: 'Basketball Fan',
        description: 'Voted in 10+ basketball contests',
        iconUrl: '/assets/badges/basketball-fan.png',
        category: 'loyalty',
        dateEarned: '2025-03-22T16:45:30Z'
      },
      {
        id: 'badge-003',
        name: 'Early Supporter',
        description: 'One of the first 1000 users on VoteStash',
        iconUrl: '/assets/badges/early-supporter.png',
        category: 'special',
        dateEarned: '2024-02-15T14:30:00Z'
      }
    ],
    socialConnections: [
      {
        userId: 'fan-002',
        username: 'sarahp',
        displayName: 'Sarah Parker',
        avatarUrl: '/assets/avatars/sarah.jpg',
        connectionDate: '2024-03-10T11:22:45Z',
        type: 'friend'
      },
      {
        userId: 'fan-003',
        username: 'davidw',
        displayName: 'David Wilson',
        avatarUrl: '/assets/avatars/david.jpg',
        connectionDate: '2024-04-05T09:30:15Z',
        type: 'friend'
      },
      {
        userId: 'fan-004',
        username: 'jennyk',
        displayName: 'Jenny Kim',
        avatarUrl: '/assets/avatars/jenny.jpg',
        connectionDate: '2024-05-12T14:45:30Z',
        type: 'following'
      }
    ]
  },
  {
    id: 'fan-002',
    email: 'sarah.parker@example.com',
    username: 'sarahp',
    displayName: 'Sarah Parker',
    avatarUrl: '/assets/avatars/sarah.jpg',
    createdAt: '2023-05-10T09:15:00Z',
    registrationDate: '2023-05-10T09:15:00Z',
    lastLogin: '2023-06-18T11:20:00Z',
    isActive: true,
    role: 'fan',
    notificationPreferences: {
      email: {
        contestUpdates: true,
        resultAnnouncements: true,
        newContests: false,
        platformUpdates: false,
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
      profileVisibility: 'friends',
      hideVotingHistory: true,
      showFavorites: true,
      allowTagging: true,
      allowDirectMessages: true,
      dataSharing: false
    },
    fanProfile: {
      bio: 'Soccer enthusiast and youth league volunteer. Supporting women in sports!',
      interests: ['Soccer', 'Women\'s Sports', 'Youth Development'],
      location: 'Portland, OR',
      joinDate: '2023-05-10T09:15:00Z',
      totalVotes: 142,
      contestsVoted: 18,
      favoriteCategories: ['Soccer', 'Women\'s Sports', 'Youth Sports'],
      level: 6,
      points: 1850
    },
    votingHistory: [
      {
        id: 'vote-004',
        contestId: 'contest-004',
        contestTitle: 'Women\'s Soccer Player of the Year',
        contestantId: 'contestant-034',
        contestantName: 'Emma Rodriguez',
        date: '2025-06-30T11:45:22Z',
        voteCount: 15,
        paymentAmount: 15.00
      },
      {
        id: 'vote-005',
        contestId: 'contest-005',
        contestTitle: 'Youth Soccer Coach of the Season',
        contestantId: 'contestant-041',
        contestantName: 'Carlos Mendez',
        date: '2025-06-10T16:30:45Z',
        voteCount: 5,
        paymentAmount: 5.00
      }
    ],
    favoriteContests: ['contest-004', 'contest-005', 'contest-010'],
    badges: [
      {
        id: 'badge-004',
        name: 'Soccer Supporter',
        description: 'Voted in 10+ soccer contests',
        iconUrl: '/assets/badges/soccer-supporter.png',
        category: 'loyalty',
        dateEarned: '2025-05-15T10:22:33Z'
      },
      {
        id: 'badge-005',
        name: 'Women\'s Sports Advocate',
        description: 'Supported women\'s sports contests',
        iconUrl: '/assets/badges/womens-sports.png',
        category: 'special',
        dateEarned: '2025-04-08T14:15:10Z'
      }
    ],
    socialConnections: [
      {
        userId: 'fan-001',
        username: 'mjohnson',
        displayName: 'Michael Johnson',
        avatarUrl: '/assets/avatars/michael.jpg',
        connectionDate: '2024-03-10T11:22:45Z',
        type: 'friend'
      },
      {
        userId: 'fan-005',
        username: 'alexr',
        displayName: 'Alex Rodriguez',
        avatarUrl: '/assets/avatars/alex.jpg',
        connectionDate: '2024-04-22T15:30:00Z',
        type: 'following'
      }
    ]
  },
  {
    id: 'fan-003',
    email: 'david.wilson@example.com',
    username: 'davidw',
    displayName: 'David Wilson',
    avatarUrl: '/assets/avatars/david.jpg',
    createdAt: '2023-03-15T10:30:00Z',
    registrationDate: '2023-03-15T10:30:00Z',
    lastLogin: '2023-06-20T14:45:00Z',
    isActive: true,
    role: 'fan',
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
      hideVotingHistory: false,
      showFavorites: true,
      allowTagging: true,
      allowDirectMessages: true,
      dataSharing: true
    },
    fanProfile: {
      bio: 'Tennis player and fan. Love following professional and amateur tournaments.',
      interests: ['Tennis', 'Swimming', 'Athletics'],
      location: 'Miami, FL',
      joinDate: '2024-03-05T16:45:00Z',
      totalVotes: 256,
      contestsVoted: 32,
      favoriteCategories: ['Tennis', 'Professional Sports', 'Olympics'],
      level: 10,
      points: 3200
    },
    votingHistory: [
      {
        id: 'vote-006',
        contestId: 'contest-006',
        contestTitle: 'Tennis Player of the Month',
        contestantId: 'contestant-052',
        contestantName: 'Rafael Gomez',
        date: '2025-06-25T09:30:15Z',
        voteCount: 20,
        paymentAmount: 20.00
      },
      {
        id: 'vote-007',
        contestId: 'contest-007',
        contestTitle: 'Swimming Championship MVP',
        contestantId: 'contestant-063',
        contestantName: 'Michael Chen',
        date: '2025-06-05T14:45:30Z',
        voteCount: 10,
        paymentAmount: 10.00
      },
      {
        id: 'vote-008',
        contestId: 'contest-008',
        contestTitle: 'Athletics Meet Performer of the Week',
        contestantId: 'contestant-075',
        contestantName: 'Usain Thompson',
        date: '2025-05-22T11:15:45Z',
        voteCount: 15,
        paymentAmount: 15.00
      }
    ],
    favoriteContests: ['contest-006', 'contest-007', 'contest-008', 'contest-012', 'contest-015'],
    badges: [
      {
        id: 'badge-006',
        name: 'Power Voter',
        description: 'Cast over 250 votes across all contests',
        iconUrl: '/assets/badges/power-voter.png',
        category: 'voting',
        dateEarned: '2025-06-01T10:22:33Z',
        level: 2
      },
      {
        id: 'badge-007',
        name: 'Tennis Enthusiast',
        description: 'Voted in 15+ tennis contests',
        iconUrl: '/assets/badges/tennis-fan.png',
        category: 'loyalty',
        dateEarned: '2025-05-10T14:15:10Z'
      },
      {
        id: 'badge-008',
        name: 'Big Spender',
        description: 'Spent over $200 on votes',
        iconUrl: '/assets/badges/big-spender.png',
        category: 'special',
        dateEarned: '2025-04-15T09:30:45Z'
      }
    ],
    socialConnections: [
      {
        userId: 'fan-001',
        username: 'mjohnson',
        displayName: 'Michael Johnson',
        avatarUrl: '/assets/avatars/michael.jpg',
        connectionDate: '2024-04-05T09:30:15Z',
        type: 'friend'
      },
      {
        userId: 'fan-004',
        username: 'jennyk',
        displayName: 'Jenny Kim',
        avatarUrl: '/assets/avatars/jenny.jpg',
        connectionDate: '2024-05-20T14:45:30Z',
        type: 'friend'
      },
      {
        userId: 'fan-005',
        username: 'alexr',
        displayName: 'Alex Rodriguez',
        avatarUrl: '/assets/avatars/alex.jpg',
        connectionDate: '2024-06-10T11:15:45Z',
        type: 'friend'
      }
    ]
  }
];

// Badge categories for fan achievements
export const badgeCategories = [
  {
    id: 'voting',
    name: 'Voting Achievements',
    description: 'Badges earned through voting activity'
  },
  {
    id: 'engagement',
    name: 'Platform Engagement',
    description: 'Badges earned through active participation'
  },
  {
    id: 'loyalty',
    name: 'Sport Loyalty',
    description: 'Badges earned through supporting specific sports'
  },
  {
    id: 'special',
    name: 'Special Recognition',
    description: 'Special badges for unique achievements'
  }
];

// Available badges that fans can earn
export const availableBadges = [
  {
    id: 'badge-001',
    name: 'Super Voter',
    description: 'Cast over 100 votes across all contests',
    iconUrl: '/assets/badges/super-voter.png',
    category: 'voting'
  },
  {
    id: 'badge-006',
    name: 'Power Voter',
    description: 'Cast over 250 votes across all contests',
    iconUrl: '/assets/badges/power-voter.png',
    category: 'voting',
    level: 2
  },
  {
    id: 'badge-009',
    name: 'Voting Legend',
    description: 'Cast over 500 votes across all contests',
    iconUrl: '/assets/badges/voting-legend.png',
    category: 'voting',
    level: 3
  },
  {
    id: 'badge-002',
    name: 'Basketball Fan',
    description: 'Voted in 10+ basketball contests',
    iconUrl: '/assets/badges/basketball-fan.png',
    category: 'loyalty'
  },
  {
    id: 'badge-004',
    name: 'Soccer Supporter',
    description: 'Voted in 10+ soccer contests',
    iconUrl: '/assets/badges/soccer-supporter.png',
    category: 'loyalty'
  },
  {
    id: 'badge-007',
    name: 'Tennis Enthusiast',
    description: 'Voted in 15+ tennis contests',
    iconUrl: '/assets/badges/tennis-fan.png',
    category: 'loyalty'
  },
  {
    id: 'badge-010',
    name: 'Football Fanatic',
    description: 'Voted in 10+ football contests',
    iconUrl: '/assets/badges/football-fan.png',
    category: 'loyalty'
  },
  {
    id: 'badge-011',
    name: 'Social Butterfly',
    description: 'Connected with 10+ other fans',
    iconUrl: '/assets/badges/social-butterfly.png',
    category: 'engagement'
  },
  {
    id: 'badge-012',
    name: 'Contest Explorer',
    description: 'Voted in 5+ different sport categories',
    iconUrl: '/assets/badges/contest-explorer.png',
    category: 'engagement'
  },
  {
    id: 'badge-003',
    name: 'Early Supporter',
    description: 'One of the first 1000 users on VoteStash',
    iconUrl: '/assets/badges/early-supporter.png',
    category: 'special'
  },
  {
    id: 'badge-005',
    name: 'Women\'s Sports Advocate',
    description: 'Supported women\'s sports contests',
    iconUrl: '/assets/badges/womens-sports.png',
    category: 'special'
  },
  {
    id: 'badge-008',
    name: 'Big Spender',
    description: 'Spent over $200 on votes',
    iconUrl: '/assets/badges/big-spender.png',
    category: 'special'
  }
];
