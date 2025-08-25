import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Edit, Eye, MoreHorizontal, Users, BarChart } from 'lucide-react';
import { Trophy } from 'lucide-react';
import apiService from '../../services/ApiService';
import { Contest } from '../../services/OfflineDBService';

export default function ActiveContestsPage() {
  const [contests, setContests] = useState<Contest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  useEffect(() => {
    const fetchContests = async () => {
      try {
        const response = await apiService.getContests({ 
          perPage: 50,
          status: 'active' // Use the status parameter to get active contests
        });
        
        setContests(response.data);
      } catch (error) {
        console.error('Failed to fetch contests:', error);
        toast.error('Failed to load contests');
        
        // Fallback mock data
        setContests([
          {
            id: '1',
            title: 'Play of the Week',
            description: 'Vote for the best play from this week\'s matches',
            startDate: new Date().toISOString(),
            endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
            category: 'Football',
            totalVotes: 1245,
            contestants: [],
            organizerId: 'user123',
            organizerName: 'John Doe',
            isActive: true,
            votingType: 'standard',
            imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2936&auto=format&fit=crop',
            // Additional required properties
            thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2936&auto=format&fit=crop',
            contestType: 'mvp',
            mediaType: 'video',
            hasDivisions: false,
            isPaid: false,
            sportType: 'football',
            featured: true,
          },
          {
            id: '2',
            title: 'Goal of the Month',
            description: 'Vote for the most spectacular goal scored this month',
            startDate: new Date().toISOString(),
            endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
            category: 'Football',
            totalVotes: 3782,
            contestants: [],
            organizerId: 'user123',
            organizerName: 'John Doe',
            isActive: true,
            votingType: 'standard',
            imageUrl: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?q=80&w=2949&auto=format&fit=crop',
            // Additional required properties
            thumbnail: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?q=80&w=2949&auto=format&fit=crop',
            contestType: 'allstar',
            mediaType: 'photo',
            hasDivisions: false,
            isPaid: true,
            sportType: 'basketball',
            featured: false,
          },
          {
            id: '3',
            title: 'Team MVP',
            description: 'Who was the most valuable player in yesterday\'s match?',
            startDate: new Date().toISOString(),
            endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
            category: 'Basketball',
            totalVotes: 892,
            contestants: [],
            organizerId: 'user123',
            organizerName: 'John Doe',
            isActive: true,
            votingType: 'standard',
            imageUrl: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=2832&auto=format&fit=crop',
            // Additional required properties
            thumbnail: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=2832&auto=format&fit=crop',
            contestType: 'mvp',
            mediaType: 'photo',
            hasDivisions: true,
            divisions: [{ id: 'div-1', name: 'Junior Division' }, { id: 'div-2', name: 'Senior Division' }],
            isPaid: false,
            sportType: 'baseball',
            featured: true,
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchContests();
  }, []);
  
  const filteredContests = contests.filter(contest => {
    if (filter !== 'all' && contest.category !== filter) return false;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        contest.title.toLowerCase().includes(query) ||
        contest.description.toLowerCase().includes(query) ||
        contest.category.toLowerCase().includes(query)
      );
    }
    
    return true;
  });
  
  const categories = ['Football', 'Basketball', 'Baseball', 'Hockey', 'Tennis', 'Golf', 'Other'];
  
  return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Active Contests</h1>
          
          <Link 
            to="/dashboard/new-contest"
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create New Contest
          </Link>
        </div>
        
        {/* Filters and search */}
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-sm font-medium rounded-full ${
                filter === 'all' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-3 py-1.5 text-sm font-medium rounded-full ${
                  filter === category 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="relative">
            <input
              type="text"
              placeholder="Search contests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
        
        {/* Contest cards */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-blue-600 animate-spin"></div>
          </div>
        ) : filteredContests.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-500">No active contests found.</p>
            <Link 
              to="/dashboard/new-contest"
              className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create Your First Contest
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContests.map((contest) => (
              <div key={contest.id} className="bg-white rounded-lg shadow overflow-hidden">
                <div className="h-40 bg-gray-200 relative">
                  {contest.imageUrl ? (
                    <img 
                      src={contest.imageUrl} 
                      alt={contest.title} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-blue-100">
                      <Trophy className="h-12 w-12 text-blue-500" />
                    </div>
                  )}
                  <div className="absolute top-2 right-2">
                    <div className="bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded">
                      {contest.category}
                    </div>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1 truncate">{contest.title}</h3>
                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">{contest.description}</p>
                  
                  <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Users size={16} className="mr-1" />
                      {contest.totalVotes} votes
                    </div>
                    <div>
                      Ends {new Date(contest.endDate).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <div className="flex space-x-2">
                      <Link 
                        to={`/dashboard/contests/${contest.id}`}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                        title="View details"
                      >
                        <Eye size={18} />
                      </Link>
                      <Link 
                        to={`/dashboard/contests/${contest.id}/edit`}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                        title="Edit contest"
                      >
                        <Edit size={18} />
                      </Link>
                      <Link 
                        to={`/dashboard/contests/${contest.id}/analytics`}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                        title="View analytics"
                      >
                        <BarChart size={18} />
                      </Link>
                    </div>
                    
                    <div className="relative group">
                      <button className="p-2 text-gray-600 hover:bg-gray-100 rounded">
                        <MoreHorizontal size={18} />
                      </button>
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
                        <Link 
                          to={`/contests/${contest.id}`} 
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          View public page
                        </Link>
                        <Link 
                          to={`/dashboard/contests/${contest.id}/polls`} 
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Manage polls
                        </Link>
                        <button 
                          className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                          onClick={() => {
                            if (confirm('Are you sure you want to end this contest early?')) {
                              toast.success('Contest ended successfully');
                            }
                          }}
                        >
                          End contest early
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
  );
}
