import { Contest } from './contestsData';

// Types for analytics data
export interface VoteData {
  timestamp: string;
  count: number;
}

export interface RevenueData {
  date: string;
  amount: number;
}

export interface DemographicData {
  ageGroup: string;
  percentage: number;
}

export interface GeoData {
  region: string;
  count: number;
}

export interface DeviceData {
  device: string;
  percentage: number;
}

export interface SentimentData {
  sentiment: 'positive' | 'neutral' | 'negative';
  count: number;
}

export interface ContestPerformance {
  contestId: string;
  title: string;
  totalVotes: number;
  revenue: number;
  engagementRate: number;
  viewToVoteRatio: number;
}

export interface CategoryPerformance {
  category: string;
  contestCount: number;
  totalVotes: number;
  averageEngagement: number;
  growth: number;
}

export interface HourlyActivity {
  hour: number;
  votes: number;
}

export interface ContestAnalytics {
  contestId: string;
  title: string;
  startDate: string;
  endDate: string;
  totalVotes: number;
  uniqueVoters: number;
  totalRevenue: number;
  averageVotesPerUser: number;
  conversionRate: number;
  viewToVoteRatio: number;
  peakVotingTimes: HourlyActivity[];
  votesByDay: VoteData[];
  revenueByDay: RevenueData[];
  demographics: DemographicData[];
  geoDistribution: GeoData[];
  deviceDistribution: DeviceData[];
  sentimentAnalysis: SentimentData[];
  socialShares: number;
  referralSources: { source: string; count: number }[];
  contestantPerformance: {
    contestantId: string;
    name: string;
    votes: number;
    votesPercentage: number;
    trend: 'up' | 'down' | 'stable';
    recentVotes: number[];
  }[];
}

// Generate mock data for a specific contest
export const generateContestAnalytics = (contestId: string, contest: Contest): ContestAnalytics => {
  const startDate = new Date(contest.startDate);
  const endDate = new Date(contest.endDate);
  const daysDiff = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  
  // Generate daily vote data
  const votesByDay: VoteData[] = [];
  const revenueByDay: RevenueData[] = [];
  
  for (let i = 0; i < daysDiff; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    
    // Generate more votes for middle days to create a bell curve
    let multiplier = 1;
    if (i > daysDiff * 0.2 && i < daysDiff * 0.8) {
      multiplier = 1.5;
    }
    
    const baseVotes = Math.floor(Math.random() * 500 + 100) * multiplier;
    votesByDay.push({
      timestamp: currentDate.toISOString().split('T')[0],
      count: baseVotes
    });
    
    // Generate revenue data if it's a paid contest
    if (contest.isPaid) {
      revenueByDay.push({
        date: currentDate.toISOString().split('T')[0],
        amount: baseVotes * (contest.pricePerVote || 1)
      });
    } else {
      revenueByDay.push({
        date: currentDate.toISOString().split('T')[0],
        amount: 0
      });
    }
  }
  
  // Generate hourly activity data
  const peakVotingTimes: HourlyActivity[] = [];
  for (let hour = 0; hour < 24; hour++) {
    // More activity during evening hours
    let hourlyMultiplier = 1;
    if (hour >= 17 && hour <= 22) {
      hourlyMultiplier = 2.5;
    } else if (hour >= 9 && hour <= 16) {
      hourlyMultiplier = 1.5;
    } else if (hour >= 0 && hour <= 5) {
      hourlyMultiplier = 0.3;
    }
    
    peakVotingTimes.push({
      hour,
      votes: Math.floor(Math.random() * 100 + 20) * hourlyMultiplier
    });
  }
  
  // Generate contestant performance data
  const contestantPerformance = contest.contestants.map(contestant => {
    const votes = Math.floor(Math.random() * 5000 + 500);
    const recentVotes = Array(7).fill(0).map(() => Math.floor(Math.random() * 100 + 10));
    
    // Determine trend based on recent votes
    let trend: 'up' | 'down' | 'stable' = 'stable';
    if (recentVotes[recentVotes.length - 1] > recentVotes[0] * 1.2) {
      trend = 'up';
    } else if (recentVotes[recentVotes.length - 1] < recentVotes[0] * 0.8) {
      trend = 'down';
    }
    
    return {
      contestantId: contestant.id,
      name: contestant.name,
      votes,
      votesPercentage: 0, // Will calculate after all contestants are processed
      trend,
      recentVotes
    };
  });
  
  // Calculate total votes and percentages
  const totalContestantVotes = contestantPerformance.reduce((sum, contestant) => sum + contestant.votes, 0);
  contestantPerformance.forEach(contestant => {
    contestant.votesPercentage = parseFloat(((contestant.votes / totalContestantVotes) * 100).toFixed(1));
  });
  
  // Generate demographic data
  const demographics: DemographicData[] = [
    { ageGroup: '18-24', percentage: Math.floor(Math.random() * 20 + 15) },
    { ageGroup: '25-34', percentage: Math.floor(Math.random() * 20 + 25) },
    { ageGroup: '35-44', percentage: Math.floor(Math.random() * 15 + 20) },
    { ageGroup: '45-54', percentage: Math.floor(Math.random() * 10 + 10) },
    { ageGroup: '55+', percentage: Math.floor(Math.random() * 10 + 5) }
  ];
  
  // Adjust percentages to sum to 100%
  const totalPercentage = demographics.reduce((sum, item) => sum + item.percentage, 0);
  demographics.forEach(item => {
    item.percentage = parseFloat(((item.percentage / totalPercentage) * 100).toFixed(1));
  });
  
  // Generate geo distribution data
  const geoDistribution: GeoData[] = [
    { region: 'North America', count: Math.floor(Math.random() * 5000 + 3000) },
    { region: 'Europe', count: Math.floor(Math.random() * 3000 + 1000) },
    { region: 'Asia', count: Math.floor(Math.random() * 2000 + 500) },
    { region: 'South America', count: Math.floor(Math.random() * 1000 + 300) },
    { region: 'Africa', count: Math.floor(Math.random() * 800 + 200) },
    { region: 'Oceania', count: Math.floor(Math.random() * 500 + 100) }
  ];
  
  // Generate device distribution data
  const deviceDistribution: DeviceData[] = [
    { device: 'Mobile', percentage: Math.floor(Math.random() * 20 + 50) },
    { device: 'Desktop', percentage: Math.floor(Math.random() * 20 + 20) },
    { device: 'Tablet', percentage: Math.floor(Math.random() * 10 + 5) },
    { device: 'Other', percentage: Math.floor(Math.random() * 5 + 1) }
  ];
  
  // Adjust device percentages to sum to 100%
  const totalDevicePercentage = deviceDistribution.reduce((sum, item) => sum + item.percentage, 0);
  deviceDistribution.forEach(item => {
    item.percentage = parseFloat(((item.percentage / totalDevicePercentage) * 100).toFixed(1));
  });
  
  // Generate sentiment analysis data
  const sentimentAnalysis: SentimentData[] = [
    { sentiment: 'positive', count: Math.floor(Math.random() * 500 + 300) },
    { sentiment: 'neutral', count: Math.floor(Math.random() * 300 + 100) },
    { sentiment: 'negative', count: Math.floor(Math.random() * 100 + 20) }
  ];
  
  // Generate referral sources
  const referralSources = [
    { source: 'Direct', count: Math.floor(Math.random() * 2000 + 1000) },
    { source: 'Social Media', count: Math.floor(Math.random() * 1500 + 800) },
    { source: 'Email', count: Math.floor(Math.random() * 1000 + 500) },
    { source: 'Search', count: Math.floor(Math.random() * 800 + 300) },
    { source: 'Referral', count: Math.floor(Math.random() * 500 + 200) }
  ];
  
  // Calculate total votes from daily data
  const totalVotes = votesByDay.reduce((sum, day) => sum + day.count, 0);
  
  // Calculate total revenue from daily data
  const totalRevenue = revenueByDay.reduce((sum, day) => sum + day.amount, 0);
  
  return {
    contestId,
    title: contest.title,
    startDate: contest.startDate,
    endDate: contest.endDate,
    totalVotes,
    uniqueVoters: Math.floor(totalVotes * (Math.random() * 0.3 + 0.5)), // 50-80% of votes are unique voters
    totalRevenue,
    averageVotesPerUser: parseFloat((totalVotes / (totalVotes * (Math.random() * 0.3 + 0.5))).toFixed(2)),
    conversionRate: parseFloat((Math.random() * 20 + 10).toFixed(1)), // 10-30%
    viewToVoteRatio: parseFloat((Math.random() * 0.3 + 0.1).toFixed(2)), // 10-40%
    peakVotingTimes,
    votesByDay,
    revenueByDay,
    demographics,
    geoDistribution,
    deviceDistribution,
    sentimentAnalysis,
    socialShares: Math.floor(Math.random() * 1000 + 500),
    referralSources,
    contestantPerformance
  };
};

// Generate overall platform analytics
export const generatePlatformAnalytics = () => {
  // Generate data for the last 30 days
  const last30Days: string[] = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    last30Days.push(date.toISOString().split('T')[0]);
  }
  
  // Generate platform-wide vote data
  const platformVotes = last30Days.map(date => {
    // Weekends have more activity
    const dayOfWeek = new Date(date).getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const multiplier = isWeekend ? 1.5 : 1;
    
    return {
      date,
      votes: Math.floor((Math.random() * 5000 + 3000) * multiplier)
    };
  });
  
  // Generate platform-wide revenue data
  const platformRevenue = last30Days.map(date => {
    // Revenue correlates with votes
    const voteData = platformVotes.find(v => v.date === date);
    const baseRevenue = voteData ? voteData.votes * 0.5 : 2000;
    
    return {
      date,
      amount: parseFloat((baseRevenue * (Math.random() * 0.4 + 0.8)).toFixed(2))
    };
  });
  
  // Generate trending categories
  const trendingCategories: CategoryPerformance[] = [
    { category: 'Basketball', contestCount: 12, totalVotes: 45678, averageEngagement: 78.3, growth: 23.5 },
    { category: 'Football', contestCount: 15, totalVotes: 67890, averageEngagement: 82.1, growth: 15.7 },
    { category: 'Soccer', contestCount: 18, totalVotes: 78901, averageEngagement: 75.8, growth: 18.2 },
    { category: 'Baseball', contestCount: 10, totalVotes: 34567, averageEngagement: 71.5, growth: 12.3 },
    { category: 'Hockey', contestCount: 8, totalVotes: 23456, averageEngagement: 68.9, growth: 9.8 },
    { category: 'Tennis', contestCount: 6, totalVotes: 12345, averageEngagement: 65.4, growth: 7.6 },
    { category: 'Golf', contestCount: 5, totalVotes: 9876, averageEngagement: 62.7, growth: 5.4 },
    { category: 'MMA', contestCount: 7, totalVotes: 21098, averageEngagement: 79.2, growth: 25.8 }
  ];
  
  // Generate top performing contests
  const topContests: ContestPerformance[] = [
    { contestId: 'c1', title: 'NBA Slam Dunk Contest', totalVotes: 28456, revenue: 14228, engagementRate: 82.3, viewToVoteRatio: 0.38 },
    { contestId: 'c2', title: 'NFL Play of the Year', totalVotes: 35678, revenue: 17839, engagementRate: 85.7, viewToVoteRatio: 0.42 },
    { contestId: 'c3', title: 'World Cup Goals', totalVotes: 42901, revenue: 21450, engagementRate: 79.8, viewToVoteRatio: 0.35 },
    { contestId: 'c4', title: 'MLB Home Run Derby', totalVotes: 19567, revenue: 9783, engagementRate: 76.5, viewToVoteRatio: 0.32 },
    { contestId: 'c5', title: 'NHL Top Saves', totalVotes: 15456, revenue: 7728, engagementRate: 74.9, viewToVoteRatio: 0.29 }
  ];
  
  return {
    platformVotes,
    platformRevenue,
    trendingCategories,
    topContests,
    totalActiveContests: 45,
    totalCompletedContests: 132,
    totalVotes: 1234567,
    totalRevenue: 617283.5,
    totalUsers: 87654,
    averageContestDuration: 14, // days
    averageVotesPerContest: 27434,
    averageRevenuePerContest: 13717.41
  };
};

// Export mock data for use in components
export const platformAnalytics = generatePlatformAnalytics();
