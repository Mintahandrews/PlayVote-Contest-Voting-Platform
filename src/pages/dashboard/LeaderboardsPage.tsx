import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Download, Medal, Share2, Trophy, Users } from 'lucide-react';
// Import service when needed
// import apiService from '../../services/ApiService';

interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  avatar?: string;
  score: number;
  change?: number;
  contestsWon?: number;
  totalVotes?: number;
}

export default function LeaderboardsPage() {
  const [loading, setLoading] = useState(true);
  const [leaderboardType, setLeaderboardType] = useState<'fans' | 'contestants' | 'contests'>('fans');
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'allTime'>('month');
  const [category, setCategory] = useState<string>('all');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  
  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setLoading(true);
        // In a real app, you'd call an API endpoint with the selected filters
        // const response = await apiService.getLeaderboard({ 
        //   type: leaderboardType,
        //   timeRange,
        //   category: category !== 'all' ? category : undefined
        // });
        // setEntries(response.data);
        
        // Mock data
        setTimeout(() => {
          // Generate different data based on selected leaderboard type
          let mockData: LeaderboardEntry[] = [];
          
          if (leaderboardType === 'fans') {
            mockData = [
              { id: '1', rank: 1, name: 'Michael Johnson', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', score: 12450, change: 0, totalVotes: 12450 },
              { id: '2', rank: 2, name: 'Sarah Williams', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', score: 10872, change: 1, totalVotes: 10872 },
              { id: '3', rank: 3, name: 'David Rodriguez', avatar: 'https://randomuser.me/api/portraits/men/67.jpg', score: 9654, change: -1, totalVotes: 9654 },
              { id: '4', rank: 4, name: 'Emma Thompson', avatar: 'https://randomuser.me/api/portraits/women/22.jpg', score: 8721, change: 2, totalVotes: 8721 },
              { id: '5', rank: 5, name: 'James Wilson', avatar: 'https://randomuser.me/api/portraits/men/52.jpg', score: 7845, change: 0, totalVotes: 7845 },
              { id: '6', rank: 6, name: 'Olivia Martinez', avatar: 'https://randomuser.me/api/portraits/women/89.jpg', score: 6932, change: 3, totalVotes: 6932 },
              { id: '7', rank: 7, name: 'Daniel Lee', avatar: 'https://randomuser.me/api/portraits/men/78.jpg', score: 5876, change: -2, totalVotes: 5876 },
              { id: '8', rank: 8, name: 'Sophia Anderson', avatar: 'https://randomuser.me/api/portraits/women/63.jpg', score: 4921, change: 1, totalVotes: 4921 },
              { id: '9', rank: 9, name: 'William Taylor', avatar: 'https://randomuser.me/api/portraits/men/91.jpg', score: 4567, change: -1, totalVotes: 4567 },
              { id: '10', rank: 10, name: 'Ava Brown', avatar: 'https://randomuser.me/api/portraits/women/12.jpg', score: 3982, change: 5, totalVotes: 3982 },
            ];
          } else if (leaderboardType === 'contestants') {
            mockData = [
              { id: '1', rank: 1, name: 'Lionel Messi', avatar: 'https://randomuser.me/api/portraits/men/45.jpg', score: 24, change: 0, contestsWon: 24 },
              { id: '2', rank: 2, name: 'Cristiano Ronaldo', avatar: 'https://randomuser.me/api/portraits/men/86.jpg', score: 21, change: 0, contestsWon: 21 },
              { id: '3', rank: 3, name: 'LeBron James', avatar: 'https://randomuser.me/api/portraits/men/55.jpg', score: 18, change: 2, contestsWon: 18 },
              { id: '4', rank: 4, name: 'Serena Williams', avatar: 'https://randomuser.me/api/portraits/women/65.jpg', score: 16, change: -1, contestsWon: 16 },
              { id: '5', rank: 5, name: 'Tom Brady', avatar: 'https://randomuser.me/api/portraits/men/33.jpg', score: 15, change: -1, contestsWon: 15 },
              { id: '6', rank: 6, name: 'Simone Biles', avatar: 'https://randomuser.me/api/portraits/women/37.jpg', score: 14, change: 1, contestsWon: 14 },
              { id: '7', rank: 7, name: 'Rafael Nadal', avatar: 'https://randomuser.me/api/portraits/men/42.jpg', score: 12, change: 0, contestsWon: 12 },
              { id: '8', rank: 8, name: 'Naomi Osaka', avatar: 'https://randomuser.me/api/portraits/women/51.jpg', score: 10, change: 3, contestsWon: 10 },
              { id: '9', rank: 9, name: 'Stephen Curry', avatar: 'https://randomuser.me/api/portraits/men/60.jpg', score: 9, change: -2, contestsWon: 9 },
              { id: '10', rank: 10, name: 'Alex Morgan', avatar: 'https://randomuser.me/api/portraits/women/29.jpg', score: 8, change: 2, contestsWon: 8 },
            ];
          } else {
            mockData = [
              { id: '1', rank: 1, name: 'Play of the Week', score: 45678, change: 0, totalVotes: 45678 },
              { id: '2', rank: 2, name: 'Goal of the Month', score: 38921, change: 1, totalVotes: 38921 },
              { id: '3', rank: 3, name: 'Team MVP', score: 32456, change: -1, totalVotes: 32456 },
              { id: '4', rank: 4, name: 'Best Dunk Contest', score: 28734, change: 0, totalVotes: 28734 },
              { id: '5', rank: 5, name: 'Player of the Season', score: 24567, change: 2, totalVotes: 24567 },
              { id: '6', rank: 6, name: 'Match Predictions', score: 19832, change: -1, totalVotes: 19832 },
              { id: '7', rank: 7, name: 'Rookie of the Year', score: 17654, change: 1, totalVotes: 17654 },
              { id: '8', rank: 8, name: 'Best Goal Celebration', score: 15432, change: 3, totalVotes: 15432 },
              { id: '9', rank: 9, name: 'Fan Favorite Player', score: 12876, change: -2, totalVotes: 12876 },
              { id: '10', rank: 10, name: 'Most Improved Player', score: 10543, change: 0, totalVotes: 10543 },
            ];
          }
          
          setEntries(mockData);
          setLoading(false);
        }, 800);
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
        toast.error('Failed to load leaderboard data');
        setLoading(false);
      }
    };
    
    fetchLeaderboard();
  }, [leaderboardType, timeRange, category]);
  
  const handleExport = () => {
    toast.success('Leaderboard data exported successfully');
  };
  
  const handleShare = () => {
    toast.success('Leaderboard shared successfully');
  };
  
  const categories = ['Football', 'Basketball', 'Baseball', 'Hockey', 'Tennis', 'Golf', 'Other'];
  
  return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-900">Leaderboards</h1>
          
          <div className="flex space-x-3">
            <button 
              onClick={handleShare}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center"
            >
              <Share2 size={16} className="mr-2" />
              Share
            </button>
            <button 
              onClick={handleExport}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center"
            >
              <Download size={16} className="mr-2" />
              Export
            </button>
          </div>
        </div>
        
        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Leaderboard Type</label>
              <div className="flex space-x-2">
                <button
                  onClick={() => setLeaderboardType('fans')}
                  className={`px-4 py-2 text-sm font-medium rounded-lg flex items-center ${
                    leaderboardType === 'fans'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Users size={16} className="mr-2" />
                  Top Fans
                </button>
                <button
                  onClick={() => setLeaderboardType('contestants')}
                  className={`px-4 py-2 text-sm font-medium rounded-lg flex items-center ${
                    leaderboardType === 'contestants'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Medal size={16} className="mr-2" />
                  Top Contestants
                </button>
                <button
                  onClick={() => setLeaderboardType('contests')}
                  className={`px-4 py-2 text-sm font-medium rounded-lg flex items-center ${
                    leaderboardType === 'contests'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Trophy size={16} className="mr-2" />
                  Top Contests
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time Period</label>
              <div className="relative">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value as 'week' | 'month' | 'allTime')}
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="allTime">All Time</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
        
        {/* Leaderboard */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-blue-600 animate-spin"></div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                      Rank
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {leaderboardType === 'fans' ? 'Fan' : leaderboardType === 'contestants' ? 'Contestant' : 'Contest'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {leaderboardType === 'fans' ? 'Total Votes' : 
                       leaderboardType === 'contestants' ? 'Contests Won' : 'Total Votes'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Change
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {entries.map((entry) => (
                    <tr key={entry.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                          entry.rank === 1 ? 'bg-yellow-100 text-yellow-800' : 
                          entry.rank === 2 ? 'bg-gray-100 text-gray-800' : 
                          entry.rank === 3 ? 'bg-amber-100 text-amber-800' : 
                          'bg-blue-50 text-blue-600'
                        }`}>
                          {entry.rank === 1 ? (
                            <Trophy size={16} />
                          ) : (
                            <span className="text-sm font-medium">{entry.rank}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {entry.avatar ? (
                            <img className="h-10 w-10 rounded-full" src={entry.avatar} alt="" />
                          ) : (
                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                              <Trophy size={16} className="text-blue-600" />
                            </div>
                          )}
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{entry.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {leaderboardType === 'contestants' ? 
                            `${entry.contestsWon} contests` : 
                            entry.totalVotes?.toLocaleString() + ' votes'
                          }
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {entry.change !== undefined && (
                          <div className={`flex items-center text-sm ${
                            entry.change > 0 ? 'text-green-600' : 
                            entry.change < 0 ? 'text-red-600' : 
                            'text-gray-500'
                          }`}>
                            {entry.change > 0 && '↑'}
                            {entry.change < 0 && '↓'}
                            {entry.change === 0 && '–'}
                            <span className="ml-1">
                              {entry.change !== 0 ? Math.abs(entry.change) : ''}
                            </span>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing top <span className="font-medium">10</span> {leaderboardType === 'fans' ? 'fans' : leaderboardType === 'contestants' ? 'contestants' : 'contests'}
                </div>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50" disabled>
                    Previous
                  </button>
                  <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
  );
}
