import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Download, Filter, Mail, MoreHorizontal, Search, Users } from 'lucide-react';
// Import service when needed
// import apiService from '../../services/ApiService';

interface Fan {
  id: string;
  name: string;
  email: string;
  totalVotes: number;
  joinedDate: string;
  lastActive: string;
  contestsVoted: number;
  avatar?: string;
}

export default function FansPage() {
  const [fans, setFans] = useState<Fan[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'votes' | 'joined' | 'active'>('active');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedFans, setSelectedFans] = useState<string[]>([]);
  
  useEffect(() => {
    const fetchFans = async () => {
      try {
        // In a real app, you'd call an API endpoint to get fans data
        // const response = await apiService.getFans();
        // setFans(response.data);
        
        // Mock data
        setTimeout(() => {
          const mockFans: Fan[] = [
            {
              id: '1',
              name: 'John Smith',
              email: 'john.smith@example.com',
              totalVotes: 342,
              joinedDate: '2024-01-15T12:00:00Z',
              lastActive: '2024-07-02T14:30:00Z',
              contestsVoted: 8,
              avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
            },
            {
              id: '2',
              name: 'Emma Johnson',
              email: 'emma.j@example.com',
              totalVotes: 1205,
              joinedDate: '2023-11-22T09:15:00Z',
              lastActive: '2024-07-03T08:45:00Z',
              contestsVoted: 15,
              avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
            },
            {
              id: '3',
              name: 'Michael Brown',
              email: 'michael.b@example.com',
              totalVotes: 87,
              joinedDate: '2024-05-03T16:20:00Z',
              lastActive: '2024-06-28T19:10:00Z',
              contestsVoted: 3,
              avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
            },
            {
              id: '4',
              name: 'Sophia Williams',
              email: 'sophia.w@example.com',
              totalVotes: 563,
              joinedDate: '2023-09-18T11:30:00Z',
              lastActive: '2024-07-01T21:15:00Z',
              contestsVoted: 12,
              avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
            },
            {
              id: '5',
              name: 'James Wilson',
              email: 'james.w@example.com',
              totalVotes: 921,
              joinedDate: '2024-02-09T14:45:00Z',
              lastActive: '2024-07-03T10:20:00Z',
              contestsVoted: 9,
              avatar: 'https://randomuser.me/api/portraits/men/41.jpg',
            },
            {
              id: '6',
              name: 'Olivia Martinez',
              email: 'olivia.m@example.com',
              totalVotes: 1782,
              joinedDate: '2023-08-27T08:10:00Z',
              lastActive: '2024-06-30T16:40:00Z',
              contestsVoted: 21,
              avatar: 'https://randomuser.me/api/portraits/women/17.jpg',
            },
            {
              id: '7',
              name: 'William Taylor',
              email: 'william.t@example.com',
              totalVotes: 432,
              joinedDate: '2024-03-14T15:30:00Z',
              lastActive: '2024-06-25T09:05:00Z',
              contestsVoted: 7,
              avatar: 'https://randomuser.me/api/portraits/men/55.jpg',
            },
            {
              id: '8',
              name: 'Ava Anderson',
              email: 'ava.a@example.com',
              totalVotes: 276,
              joinedDate: '2024-04-22T10:15:00Z',
              lastActive: '2024-07-02T18:30:00Z',
              contestsVoted: 5,
              avatar: 'https://randomuser.me/api/portraits/women/63.jpg',
            },
          ];
          
          setFans(mockFans);
          setLoading(false);
        }, 800);
      } catch (error) {
        console.error('Failed to fetch fans:', error);
        toast.error('Failed to load fans data');
        setLoading(false);
      }
    };
    
    fetchFans();
  }, []);
  
  const handleSort = (sortKey: 'name' | 'votes' | 'joined' | 'active') => {
    if (sortBy === sortKey) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(sortKey);
      setSortOrder('desc');
    }
  };
  
  const sortedFans = [...fans].sort((a, b) => {
    const multiplier = sortOrder === 'asc' ? 1 : -1;
    
    switch (sortBy) {
      case 'name':
        return multiplier * a.name.localeCompare(b.name);
      case 'votes':
        return multiplier * (a.totalVotes - b.totalVotes);
      case 'joined':
        return multiplier * (new Date(a.joinedDate).getTime() - new Date(b.joinedDate).getTime());
      case 'active':
        return multiplier * (new Date(a.lastActive).getTime() - new Date(b.lastActive).getTime());
      default:
        return 0;
    }
  });
  
  const filteredFans = sortedFans.filter(fan => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      fan.name.toLowerCase().includes(query) ||
      fan.email.toLowerCase().includes(query)
    );
  });
  
  const toggleSelectAll = () => {
    if (selectedFans.length === filteredFans.length) {
      setSelectedFans([]);
    } else {
      setSelectedFans(filteredFans.map(fan => fan.id));
    }
  };
  
  const toggleSelectFan = (id: string) => {
    if (selectedFans.includes(id)) {
      setSelectedFans(selectedFans.filter(fanId => fanId !== id));
    } else {
      setSelectedFans([...selectedFans, id]);
    }
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };
  
  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else if (diffDays < 30) {
      return `${Math.floor(diffDays / 7)} weeks ago`;
    } else {
      return formatDate(dateString);
    }
  };
  
  return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Fans & Voters</h1>
          
          <div className="flex space-x-2">
            <button 
              className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center"
              onClick={() => toast.success('Fans data exported successfully')}
            >
              <Download size={16} className="mr-1" />
              Export
            </button>
            <button 
              className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center"
              onClick={() => {
                if (selectedFans.length > 0) {
                  toast.success(`Email campaign created for ${selectedFans.length} fans`);
                } else {
                  toast.error('Please select at least one fan');
                }
              }}
              disabled={selectedFans.length === 0}
            >
              <Mail size={16} className="mr-1" />
              Email Selected
            </button>
          </div>
        </div>
        
        {/* Search and filters */}
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search fans..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
          </div>
          
          <button className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Filter size={16} className="mr-1" />
            Filters
          </button>
        </div>
        
        {/* Fans table */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-blue-600 animate-spin"></div>
          </div>
        ) : filteredFans.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-500">No fans found matching your search criteria.</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                          checked={selectedFans.length === filteredFans.length && filteredFans.length > 0}
                          onChange={toggleSelectAll}
                        />
                      </div>
                    </th>
                    <th 
                      scope="col" 
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort('name')}
                    >
                      <div className="flex items-center">
                        Fan
                        {sortBy === 'name' && (
                          <span className="ml-1">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                        )}
                      </div>
                    </th>
                    <th 
                      scope="col" 
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort('votes')}
                    >
                      <div className="flex items-center">
                        Total Votes
                        {sortBy === 'votes' && (
                          <span className="ml-1">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                        )}
                      </div>
                    </th>
                    <th 
                      scope="col" 
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort('joined')}
                    >
                      <div className="flex items-center">
                        Joined
                        {sortBy === 'joined' && (
                          <span className="ml-1">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                        )}
                      </div>
                    </th>
                    <th 
                      scope="col" 
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort('active')}
                    >
                      <div className="flex items-center">
                        Last Active
                        {sortBy === 'active' && (
                          <span className="ml-1">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                        )}
                      </div>
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contests
                    </th>
                    <th scope="col" className="relative px-6 py-3">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredFans.map((fan) => (
                    <tr key={fan.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                          checked={selectedFans.includes(fan.id)}
                          onChange={() => toggleSelectFan(fan.id)}
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 flex-shrink-0">
                            {fan.avatar ? (
                              <img className="h-10 w-10 rounded-full" src={fan.avatar} alt="" />
                            ) : (
                              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                <Users size={16} className="text-gray-500" />
                              </div>
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{fan.name}</div>
                            <div className="text-sm text-gray-500">{fan.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{fan.totalVotes.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(fan.joinedDate)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatTimeAgo(fan.lastActive)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{fan.contestsVoted}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="relative inline-block text-left group">
                          <button className="text-gray-500 hover:text-gray-700">
                            <MoreHorizontal size={16} />
                          </button>
                          <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10 hidden group-hover:block">
                            <div className="py-1">
                              <button 
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                onClick={() => toast.success(`Email sent to ${fan.name}`)}
                              >
                                Send email
                              </button>
                              <button 
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                onClick={() => toast.success(`${fan.name}'s voting history viewed`)}
                              >
                                View voting history
                              </button>
                              <button 
                                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                onClick={() => toast.success(`${fan.name} removed from fans list`)}
                              >
                                Remove fan
                              </button>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing <span className="font-medium">{filteredFans.length}</span> of <span className="font-medium">{fans.length}</span> fans
                </div>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50" disabled>
                    Previous
                  </button>
                  <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50" disabled>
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
