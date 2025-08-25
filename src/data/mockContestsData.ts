import { Contest } from '../services/OfflineDBService';

export const mockContestsData: Contest[] = [
  {
    id: '1',
    title: 'Soccer Goal of the Month',
    description: 'Vote for the best soccer goal scored this month across all leagues.',
    category: 'Soccer',
    startDate: '2025-06-01T00:00:00Z',
    endDate: '2025-07-15T23:59:59Z',
    organizerId: 'org-123',
    organizerName: 'VoteStash Sports',
    imageUrl: '/assets/images/contests/soccer-goal.jpg',
    thumbnail: '/assets/images/contests/soccer-goal-thumb.jpg',
    contestants: [],
    isActive: true,
    votingType: 'public',
    totalVotes: 1243,
    contestType: 'mvp',
    mediaType: 'video',
    hasDivisions: false,
    isPaid: false,
    sportType: 'soccer',
    featured: true
  },
  {
    id: '2',
    title: 'Basketball Play of the Week',
    description: 'Vote for the most impressive basketball play from this week\'s games.',
    category: 'Basketball',
    startDate: '2025-06-15T00:00:00Z',
    endDate: '2025-07-10T23:59:59Z',
    organizerId: 'org-123',
    organizerName: 'VoteStash Sports',
    imageUrl: '/assets/images/contests/basketball-play.jpg',
    thumbnail: '/assets/images/contests/basketball-play-thumb.jpg',
    contestants: [],
    isActive: true,
    votingType: 'public',
    totalVotes: 982,
    contestType: 'allstar',
    mediaType: 'video',
    hasDivisions: false,
    isPaid: false,
    sportType: 'basketball',
    featured: true
  },
  {
    id: '3',
    title: 'Tennis Shot of the Tournament',
    description: 'Vote for the most impressive tennis shot from the recent Grand Slam.',
    category: 'Tennis',
    startDate: '2025-06-10T00:00:00Z',
    endDate: '2025-07-05T23:59:59Z',
    organizerId: 'org-123',
    organizerName: 'VoteStash Sports',
    imageUrl: '/assets/images/contests/tennis-shot.jpg',
    thumbnail: '/assets/images/contests/tennis-shot-thumb.jpg',
    contestants: [],
    isActive: true,
    votingType: 'public',
    totalVotes: 756,
    contestType: 'mvp',
    mediaType: 'video',
    hasDivisions: false,
    isPaid: false,
    sportType: 'tennis',
    featured: false
  },
  {
    id: '4',
    title: 'Football Touchdown of the Week',
    description: 'Vote for the best touchdown from this week\'s NFL games.',
    category: 'Football',
    startDate: '2025-06-05T00:00:00Z',
    endDate: '2025-06-30T23:59:59Z',
    organizerId: 'org-123',
    organizerName: 'VoteStash Sports',
    imageUrl: '/assets/images/contests/football-touchdown.jpg',
    thumbnail: '/assets/images/contests/football-touchdown-thumb.jpg',
    contestants: [],
    isActive: false,
    votingType: 'public',
    totalVotes: 1102,
    contestType: 'mvp',
    mediaType: 'video',
    hasDivisions: false,
    isPaid: false,
    sportType: 'football',
    featured: false
  },
  {
    id: '5',
    title: 'Hockey Save of the Month',
    description: 'Vote for the most impressive hockey save from this month\'s games.',
    category: 'Hockey',
    startDate: '2025-05-15T00:00:00Z',
    endDate: '2025-06-15T23:59:59Z',
    organizerId: 'org-123',
    organizerName: 'VoteStash Sports',
    imageUrl: '/assets/images/contests/hockey-save.jpg',
    thumbnail: '/assets/images/contests/hockey-save-thumb.jpg',
    contestants: [],
    isActive: false,
    votingType: 'public',
    totalVotes: 845,
    contestType: 'mvp',
    mediaType: 'video',
    hasDivisions: false,
    isPaid: false,
    sportType: 'hockey',
    featured: false
  }
];

// Helper function to get active contests
export const getActiveContests = (): Contest[] => {
  return mockContestsData.filter(contest => contest.isActive);
};

// Helper function to get past contests
export const getPastContests = (): Contest[] => {
  return mockContestsData.filter(contest => !contest.isActive);
};
