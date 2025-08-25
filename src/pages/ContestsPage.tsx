import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Trophy, Calendar, ThumbsUp, ChevronDown } from 'lucide-react';
import { activeContests, Contest } from '../data/contestsData';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const ContestsPage = () => {
  const [contests, setContests] = useState<Contest[]>([]);
  const [filteredContests, setFilteredContests] = useState<Contest[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    sportType: '',
    contestType: '',
    isPaid: null as boolean | null,
    hasDivisions: null as boolean | null,
  });
  
  // Sport types derived from contests data
  const sportTypes = Array.from(new Set(activeContests.map(contest => contest.sportType)));
  
  useEffect(() => {
    // Simulate API fetch
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real app, this would be an API call
      setTimeout(() => {
        if (activeContests && activeContests.length > 0) {
          setContests(activeContests);
          setFilteredContests(activeContests);
          setIsLoading(false);
        } else {
          throw new Error('No contests found');
        }
      }, 800);
    } catch (err) {
      setError('Failed to load contests. Please try again later.');
      setIsLoading(false);
    }
  }, []);
  
  useEffect(() => {
    let result = [...contests];
    
    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(contest => 
        contest.title.toLowerCase().includes(query) || 
        contest.description.toLowerCase().includes(query)
      );
    }
    
    // Apply filters
    if (filters.sportType) {
      result = result.filter(contest => contest.sportType === filters.sportType);
    }
    
    if (filters.contestType) {
      result = result.filter(contest => contest.contestType === filters.contestType);
    }
    
    if (filters.isPaid !== null) {
      result = result.filter(contest => contest.isPaid === filters.isPaid);
    }
    
    if (filters.hasDivisions !== null) {
      result = result.filter(contest => contest.hasDivisions === filters.hasDivisions);
    }
    
    setFilteredContests(result);
  }, [contests, searchQuery, filters]);
  
  const resetFilters = () => {
    setFilters({
      sportType: '',
      contestType: '',
      isPaid: null,
      hasDivisions: null,
    });
    setSearchQuery('');
    setFilteredContests(contests);
  };
  
  const getTimeRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) {
      return `${days}d ${hours}h left`;
    }
    return `${hours}h left`;
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Hero section with search */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Vote on Your Favorite Sports Plays</h1>
        <p className="text-xl text-gray-600 mb-8">Discover amazing contests and support your favorite athletes</p>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6" role="alert">
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-2 text-sm font-medium text-red-700 hover:text-red-800 underline"
            >
              Try again
            </button>
          </div>
        )}
        
        {/* Search Bar */}
        <motion.div 
          className="relative max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Search contests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 py-3 pr-12 rounded-full text-gray-800 shadow-md focus:outline-none focus:ring-2 focus:ring-amber-300"
            />
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              <Search size={18} />
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Filters Section */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div className="flex items-center mb-4 md:mb-0">
            <h2 className="text-xl font-semibold text-gray-800 mr-2">Active Contests</h2>
            <span className="bg-amber-100 text-amber-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
              {filteredContests.length}
            </span>
          </div>
          
          <div className="flex flex-col md:flex-row gap-3">
            <Button 
              variant="outline" 
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center"
            >
              <Filter size={16} className="mr-2" />
              Filters
              <ChevronDown size={16} className={`ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </Button>
            
            {(filters.sportType || filters.contestType || filters.isPaid !== null || filters.hasDivisions !== null) && (
              <Button 
                variant="ghost" 
                onClick={resetFilters}
                className="text-amber-600 hover:text-amber-700"
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
        
        {/* Expanded Filters */}
        {showFilters && (
          <motion.div 
            className="bg-white rounded-lg shadow-sm p-4 mb-6"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sport Type</label>
                <select 
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                  value={filters.sportType}
                  onChange={(e) => setFilters({...filters, sportType: e.target.value})}
                >
                  <option value="">All Sports</option>
                  {sportTypes.map(sport => (
                    <option key={sport} value={sport}>{sport}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contest Type</label>
                <select 
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                  value={filters.contestType}
                  onChange={(e) => setFilters({...filters, contestType: e.target.value as any})}
                >
                  <option value="">All Types</option>
                  <option value="mvp">MVP Contest</option>
                  <option value="allstar">All-Star Selection</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Voting Type</label>
                <select 
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                  value={filters.isPaid === null ? '' : filters.isPaid ? 'paid' : 'free'}
                  onChange={(e) => {
                    const value = e.target.value;
                    setFilters({
                      ...filters, 
                      isPaid: value === '' ? null : value === 'paid'
                    });
                  }}
                >
                  <option value="">All</option>
                  <option value="free">Free Voting</option>
                  <option value="paid">Premium Voting</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Divisions</label>
                <select 
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                  value={filters.hasDivisions === null ? '' : filters.hasDivisions ? 'yes' : 'no'}
                  onChange={(e) => {
                    const value = e.target.value;
                    setFilters({
                      ...filters, 
                      hasDivisions: value === '' ? null : value === 'yes'
                    });
                  }}
                >
                  <option value="">All</option>
                  <option value="yes">With Divisions</option>
                  <option value="no">Single Division</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* Contest grid */}
        <div className="max-w-7xl mx-auto mt-12">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500 mb-4"></div>
              <p className="text-gray-600">Loading contests...</p>
            </div>
          ) : filteredContests.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-amber-500 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No contests found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your filters or search criteria</p>
              <Button onClick={resetFilters}>Reset Filters</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredContests.map((contest) => (
                <Link 
                  to={`/contests/${contest.id}`} 
                  key={contest.id}
                  className="block"
                >
                  <motion.div 
                    className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="relative">
                      <img 
                        src={contest.thumbnail} 
                        alt={contest.title} 
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-0 right-0 m-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          contest.isPaid 
                            ? 'bg-purple-100 text-purple-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {contest.isPaid ? 'Premium' : 'Free'}
                        </span>
                      </div>
                      {contest.featured && (
                        <div className="absolute top-0 left-0 m-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                            <Trophy size={12} className="mr-1" /> Featured
                          </span>
                        </div>
                      )}
                      <div className="absolute bottom-0 right-0 m-2">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-black/70 text-white">
                          <Calendar size={12} className="mr-1" />
                          {getTimeRemaining(contest.endDate)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-4">
                      <div className="flex items-center text-xs text-gray-500 mb-2">
                        <span className="bg-gray-100 rounded px-2 py-1">{contest.sportType}</span>
                        <span className="mx-2">•</span>
                        <span>{contest.contestType === 'mvp' ? 'MVP Contest' : 'All-Star Selection'}</span>
                      </div>
                      
                      <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{contest.title}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{contest.description}</p>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-amber-600">
                          <ThumbsUp size={14} className="mr-1" />
                          <span>{contest.totalVotes.toLocaleString()} votes</span>
                        </div>
                        <div className="text-gray-500">
                          {contest.contestants.length} contestants
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContestsPage;
