import { useState } from 'react';
import { Search, Trophy, Users, TrendingUp, Filter } from 'lucide-react';

interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  username: string;
  avatar: string;
  score: number;
  votesUsed: number;
  contestsParticipated: number;
  winRate: number;
}

export default function LeaderboardsPage() {
  const [activeTab, setActiveTab] = useState('weekly');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Sample leaderboard data
  const leaderboardData: Record<string, LeaderboardEntry[]> = {
    weekly: [
      { id: '1', rank: 1, name: 'Alex Johnson', username: 'alexj', avatar: 'https://i.pravatar.cc/150?img=1', score: 2450, votesUsed: 980, contestsParticipated: 12, winRate: 75 },
      { id: '2', rank: 2, name: 'Maria Garcia', username: 'mgarcia', avatar: 'https://i.pravatar.cc/150?img=5', score: 2320, votesUsed: 870, contestsParticipated: 10, winRate: 70 },
      { id: '3', rank: 3, name: 'John Smith', username: 'jsmith', avatar: 'https://i.pravatar.cc/150?img=3', score: 2180, votesUsed: 920, contestsParticipated: 14, winRate: 64 },
      { id: '4', rank: 4, name: 'Sarah Williams', username: 'swilliams', avatar: 'https://i.pravatar.cc/150?img=10', score: 2050, votesUsed: 780, contestsParticipated: 9, winRate: 67 },
      { id: '5', rank: 5, name: 'David Lee', username: 'dlee', avatar: 'https://i.pravatar.cc/150?img=4', score: 1980, votesUsed: 850, contestsParticipated: 11, winRate: 55 },
      { id: '6', rank: 6, name: 'Emma Wilson', username: 'ewilson', avatar: 'https://i.pravatar.cc/150?img=9', score: 1920, votesUsed: 720, contestsParticipated: 8, winRate: 63 },
      { id: '7', rank: 7, name: 'Michael Brown', username: 'mbrown', avatar: 'https://i.pravatar.cc/150?img=6', score: 1870, votesUsed: 690, contestsParticipated: 7, winRate: 71 },
      { id: '8', rank: 8, name: 'Sophia Martinez', username: 'smartinez', avatar: 'https://i.pravatar.cc/150?img=8', score: 1790, votesUsed: 640, contestsParticipated: 9, winRate: 56 },
      { id: '9', rank: 9, name: 'James Taylor', username: 'jtaylor', avatar: 'https://i.pravatar.cc/150?img=7', score: 1740, votesUsed: 610, contestsParticipated: 8, winRate: 50 },
      { id: '10', rank: 10, name: 'Olivia Davis', username: 'odavis', avatar: 'https://i.pravatar.cc/150?img=2', score: 1690, votesUsed: 580, contestsParticipated: 6, winRate: 67 },
    ],
    monthly: [
      { id: '5', rank: 1, name: 'David Lee', username: 'dlee', avatar: 'https://i.pravatar.cc/150?img=4', score: 9850, votesUsed: 3200, contestsParticipated: 42, winRate: 62 },
      { id: '1', rank: 2, name: 'Alex Johnson', username: 'alexj', avatar: 'https://i.pravatar.cc/150?img=1', score: 9340, votesUsed: 3100, contestsParticipated: 38, winRate: 68 },
      { id: '8', rank: 3, name: 'Sophia Martinez', username: 'smartinez', avatar: 'https://i.pravatar.cc/150?img=8', score: 8970, votesUsed: 2950, contestsParticipated: 36, winRate: 64 },
      { id: '2', rank: 4, name: 'Maria Garcia', username: 'mgarcia', avatar: 'https://i.pravatar.cc/150?img=5', score: 8740, votesUsed: 2800, contestsParticipated: 34, winRate: 59 },
      { id: '3', rank: 5, name: 'John Smith', username: 'jsmith', avatar: 'https://i.pravatar.cc/150?img=3', score: 8320, votesUsed: 2750, contestsParticipated: 35, winRate: 57 },
      { id: '7', rank: 6, name: 'Michael Brown', username: 'mbrown', avatar: 'https://i.pravatar.cc/150?img=6', score: 7980, votesUsed: 2600, contestsParticipated: 32, winRate: 63 },
      { id: '4', rank: 7, name: 'Sarah Williams', username: 'swilliams', avatar: 'https://i.pravatar.cc/150?img=10', score: 7650, votesUsed: 2500, contestsParticipated: 30, winRate: 60 },
      { id: '9', rank: 8, name: 'James Taylor', username: 'jtaylor', avatar: 'https://i.pravatar.cc/150?img=7', score: 7320, votesUsed: 2400, contestsParticipated: 29, winRate: 55 },
      { id: '6', rank: 9, name: 'Emma Wilson', username: 'ewilson', avatar: 'https://i.pravatar.cc/150?img=9', score: 7150, votesUsed: 2350, contestsParticipated: 28, winRate: 54 },
      { id: '10', rank: 10, name: 'Olivia Davis', username: 'odavis', avatar: 'https://i.pravatar.cc/150?img=2', score: 6980, votesUsed: 2300, contestsParticipated: 27, winRate: 52 },
    ],
    allTime: [
      { id: '3', rank: 1, name: 'John Smith', username: 'jsmith', avatar: 'https://i.pravatar.cc/150?img=3', score: 42650, votesUsed: 15800, contestsParticipated: 187, winRate: 64 },
      { id: '5', rank: 2, name: 'David Lee', username: 'dlee', avatar: 'https://i.pravatar.cc/150?img=4', score: 38970, votesUsed: 14200, contestsParticipated: 165, winRate: 61 },
      { id: '1', rank: 3, name: 'Alex Johnson', username: 'alexj', avatar: 'https://i.pravatar.cc/150?img=1', score: 36540, votesUsed: 13500, contestsParticipated: 152, winRate: 59 },
      { id: '2', rank: 4, name: 'Maria Garcia', username: 'mgarcia', avatar: 'https://i.pravatar.cc/150?img=5', score: 34280, votesUsed: 12800, contestsParticipated: 143, winRate: 57 },
      { id: '8', rank: 5, name: 'Sophia Martinez', username: 'smartinez', avatar: 'https://i.pravatar.cc/150?img=8', score: 32150, votesUsed: 11900, contestsParticipated: 138, winRate: 55 },
      { id: '7', rank: 6, name: 'Michael Brown', username: 'mbrown', avatar: 'https://i.pravatar.cc/150?img=6', score: 29870, votesUsed: 11200, contestsParticipated: 129, winRate: 53 },
      { id: '4', rank: 7, name: 'Sarah Williams', username: 'swilliams', avatar: 'https://i.pravatar.cc/150?img=10', score: 27540, votesUsed: 10500, contestsParticipated: 118, winRate: 52 },
      { id: '9', rank: 8, name: 'James Taylor', username: 'jtaylor', avatar: 'https://i.pravatar.cc/150?img=7', score: 25320, votesUsed: 9800, contestsParticipated: 112, winRate: 51 },
      { id: '6', rank: 9, name: 'Emma Wilson', username: 'ewilson', avatar: 'https://i.pravatar.cc/150?img=9', score: 23180, votesUsed: 9100, contestsParticipated: 103, winRate: 49 },
      { id: '10', rank: 10, name: 'Olivia Davis', username: 'odavis', avatar: 'https://i.pravatar.cc/150?img=2', score: 21950, votesUsed: 8700, contestsParticipated: 98, winRate: 48 },
    ]
  };
  
  const filteredLeaderboard = leaderboardData[activeTab].filter(entry => 
    entry.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    entry.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center mb-4">
            <Trophy className="h-8 w-8 mr-3" />
            <h1 className="text-4xl font-bold">Leaderboards</h1>
          </div>
          <p className="text-xl text-amber-100 max-w-2xl">
            See who's leading the pack in our voting competitions. Will you make it to the top?
          </p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex space-x-4 mb-4 md:mb-0">
                <button 
                  className={`px-4 py-2 rounded-md ${activeTab === 'weekly' ? 'bg-amber-100 text-amber-800' : 'hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('weekly')}
                >
                  Weekly
                </button>
                <button 
                  className={`px-4 py-2 rounded-md ${activeTab === 'monthly' ? 'bg-amber-100 text-amber-800' : 'hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('monthly')}
                >
                  Monthly
                </button>
                <button 
                  className={`px-4 py-2 rounded-md ${activeTab === 'allTime' ? 'bg-amber-100 text-amber-800' : 'hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('allTime')}
                >
                  All Time
                </button>
              </div>
              
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rank
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <Trophy className="h-4 w-4 mr-1" />
                      Score
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <Filter className="h-4 w-4 mr-1" />
                      Votes Used
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      Contests
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      Win Rate
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredLeaderboard.map((entry) => (
                  <tr key={entry.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                        entry.rank === 1 ? 'bg-amber-100 text-amber-800' : 
                        entry.rank === 2 ? 'bg-gray-100 text-gray-800' : 
                        entry.rank === 3 ? 'bg-amber-50 text-amber-700' : 
                        'bg-white text-gray-500'
                      }`}>
                        {entry.rank}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img className="h-10 w-10 rounded-full" src={entry.avatar} alt={entry.name} />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{entry.name}</div>
                          <div className="text-sm text-gray-500">@{entry.username}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">{entry.score.toLocaleString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{entry.votesUsed.toLocaleString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{entry.contestsParticipated}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`text-sm font-medium ${
                        entry.winRate >= 65 ? 'text-green-600' : 
                        entry.winRate >= 50 ? 'text-amber-600' : 
                        'text-gray-600'
                      }`}>
                        {entry.winRate}%
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredLeaderboard.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No users found matching your search.</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-4 text-amber-600 hover:text-amber-800 font-medium"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-12 bg-amber-50 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">How Leaderboards Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-md shadow-sm">
              <div className="flex items-center mb-3">
                <Trophy className="h-5 w-5 text-amber-500 mr-2" />
                <h3 className="font-semibold">Scoring</h3>
              </div>
              <p className="text-sm text-gray-600">
                Points are awarded based on contest participation, voting accuracy, and engagement with winning entries.
              </p>
            </div>
            <div className="bg-white p-4 rounded-md shadow-sm">
              <div className="flex items-center mb-3">
                <TrendingUp className="h-5 w-5 text-amber-500 mr-2" />
                <h3 className="font-semibold">Ranking Periods</h3>
              </div>
              <p className="text-sm text-gray-600">
                Rankings are updated in real-time and reset weekly and monthly. All-time rankings are cumulative.
              </p>
            </div>
            <div className="bg-white p-4 rounded-md shadow-sm">
              <div className="flex items-center mb-3">
                <Users className="h-5 w-5 text-amber-500 mr-2" />
                <h3 className="font-semibold">Rewards</h3>
              </div>
              <p className="text-sm text-gray-600">
                Top-ranked users receive exclusive badges, bonus votes, and special access to premium features.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
