import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Award, 
  Clock, 
  AlertTriangle, 
  ChevronDown, 
  ChevronUp,
  Calendar,
  Filter,
  Search,
  CheckCircle,
  XCircle,
  ArrowRight
} from 'lucide-react';
import { VoteCreditBalance } from '../../data/paymentModels';

// Define the type based on the creditHistory array item type
type VoteCreditHistoryEntry = VoteCreditBalance['creditHistory'][0];

interface VoteCreditsBalanceProps {
  voteCreditBalance: VoteCreditBalance;
  onBuyMoreCredits: () => void;
}

const VoteCreditsBalance: React.FC<VoteCreditsBalanceProps> = ({
  voteCreditBalance,
  onBuyMoreCredits
}) => {
  const [showHistory, setShowHistory] = useState(false);
  const [historyFilter, setHistoryFilter] = useState<'all' | 'added' | 'used' | 'expired'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };
  
  const getFilteredHistory = () => {
    let filtered = voteCreditBalance.creditHistory;
    
    // Apply type filter
    if (historyFilter !== 'all') {
      // Map component filter values to data model types
      const typeMapping: Record<string, string[]> = {
        'added': ['purchase', 'bonus'],
        'used': ['usage'],
        'expired': ['expiration']
      };
      
      const mappedTypes = typeMapping[historyFilter] || [];
      filtered = filtered.filter(entry => mappedTypes.includes(entry.type));
    }
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(entry => 
        entry.description?.toLowerCase().includes(query) ||
        entry.contestName?.toLowerCase().includes(query) ||
        entry.contestantName?.toLowerCase().includes(query)
      );
    }
    
    return filtered;
  };
  
  const getEntryIcon = (entry: VoteCreditHistoryEntry) => {
    const getTypeIcon = (type: string) => {
      if (type === 'purchase' || type === 'bonus') {
        return <CheckCircle size={16} className="text-green-500" />;
      } else if (type === 'usage') {
        return <ArrowRight size={16} className="text-blue-500" />;
      } else if (type === 'expiration' || type === 'refund') {
        return <XCircle size={16} className="text-red-500" />;
      } else {
        return <Clock size={16} className="text-gray-500" />;
      }
    };
    return getTypeIcon(entry.type);
  };
  
  const getEntryColor = (entry: VoteCreditHistoryEntry) => {
    const getTypeLabel = (type: string) => {
      if (type === 'purchase') {
        return 'text-green-600';
      } else if (type === 'bonus') {
        return 'text-green-600';
      } else if (type === 'usage') {
        return 'text-blue-600';
      } else if (type === 'expiration') {
        return 'text-red-600';
      } else if (type === 'refund') {
        return 'text-red-600';
      } else {
        return 'text-gray-600';
      }
    };
    return getTypeLabel(entry.type);
  };
  
  const getEntryPrefix = (entry: VoteCreditHistoryEntry) => {
    return entry.type === 'purchase' || entry.type === 'bonus' ? '+' : '-';
  };
  
  const filteredHistory = getFilteredHistory();
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100">
      {/* Balance Header */}
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center">
          <Award size={20} className="mr-2 text-amber-500" />
          Vote Credit Balance
        </h2>
      </div>
      
      {/* Balance Cards */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Credits */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-amber-50 to-amber-100 p-4 rounded-lg border border-amber-200"
          >
            <p className="text-sm font-medium text-amber-700">Total Credits</p>
            <p className="text-2xl font-bold text-amber-800 mt-1">{voteCreditBalance.totalCredits}</p>
            <p className="text-xs text-amber-600 mt-1">Lifetime balance</p>
          </motion.div>
          
          {/* Available Credits */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200"
          >
            <p className="text-sm font-medium text-green-700">Available Credits</p>
            <p className="text-2xl font-bold text-green-800 mt-1">{voteCreditBalance.availableCredits}</p>
            <p className="text-xs text-green-600 mt-1">Ready to use</p>
          </motion.div>
          
          {/* Used Credits */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200"
          >
            <p className="text-sm font-medium text-blue-700">Used Credits</p>
            <p className="text-2xl font-bold text-blue-800 mt-1">{voteCreditBalance.usedCredits}</p>
            <p className="text-xs text-blue-600 mt-1">Votes cast</p>
          </motion.div>
          
          {/* Expired Credits */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg border border-gray-200"
          >
            <p className="text-sm font-medium text-gray-700">Expired Credits</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">{voteCreditBalance.expiredCredits}</p>
            <p className="text-xs text-gray-600 mt-1">No longer valid</p>
          </motion.div>
        </div>
        
        {/* Expiring Soon Warning */}
        {voteCreditBalance.expiringCredits > 0 && (
          <div className="mt-6 flex items-start bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <AlertTriangle size={20} className="text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-yellow-800">Credits Expiring Soon</h4>
              <p className="text-sm text-yellow-700 mt-1">
                You have <span className="font-semibold">{voteCreditBalance.expiringCredits} credits</span> expiring in the next 7 days. Use them before they expire!
              </p>
            </div>
          </div>
        )}
        
        {/* Buy More Credits Button */}
        <div className="mt-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onBuyMoreCredits}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 text-white rounded-md hover:bg-amber-600 font-medium"
          >
            <Award size={18} />
            <span>Buy More Vote Credits</span>
            <ArrowRight size={18} />
          </motion.button>
        </div>
        
        {/* Credit History Toggle */}
        <div className="mt-8">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="flex items-center justify-between w-full p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100"
          >
            <div className="flex items-center">
              <Clock size={18} className="text-gray-600 mr-2" />
              <span className="font-medium text-gray-800">Vote Credit History</span>
            </div>
            {showHistory ? (
              <ChevronUp size={18} className="text-gray-600" />
            ) : (
              <ChevronDown size={18} className="text-gray-600" />
            )}
          </button>
        </div>
      </div>
      
      {/* Credit History */}
      {showHistory && (
        <div className="p-6 border-t border-gray-100">
          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div className="flex items-center space-x-2">
              <Filter size={16} className="text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filter:</span>
              <div className="flex space-x-2">
                <button
                  onClick={() => setHistoryFilter('all')}
                  className={`px-3 py-1 text-xs rounded-full ${
                    historyFilter === 'all' 
                      ? 'bg-gray-800 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setHistoryFilter('added')}
                  className={`px-3 py-1 text-xs rounded-full ${
                    historyFilter === 'added' 
                      ? 'bg-green-600 text-white' 
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  Added
                </button>
                <button
                  onClick={() => setHistoryFilter('used')}
                  className={`px-3 py-1 text-xs rounded-full ${
                    historyFilter === 'used' 
                      ? 'bg-amber-600 text-white' 
                      : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                  }`}
                >
                  Used
                </button>
                <button
                  onClick={() => setHistoryFilter('expired')}
                  className={`px-3 py-1 text-xs rounded-full ${
                    historyFilter === 'expired' 
                      ? 'bg-red-600 text-white' 
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}
                >
                  Expired
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search history..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 w-full"
              />
            </div>
          </div>
          
          {/* History List */}
          {filteredHistory.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No history entries found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contest/Contestant
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Credits
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredHistory.map((entry) => (
                    <tr key={entry.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar size={14} className="mr-2 text-gray-400" />
                          {entry.date ? formatDate(entry.date) : formatDate(entry.createdAt)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getEntryIcon(entry)}
                          <span className="ml-2 text-sm text-gray-900">{entry.description}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {entry.contestName && entry.contestantName ? (
                          <span>
                            <span className="font-medium text-gray-700">{entry.contestantName}</span>
                            <span className="mx-1">in</span>
                            <span>{entry.contestName}</span>
                          </span>
                        ) : (
                          <span>—</span>
                        )}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium text-right ${getEntryColor(entry)}`}>
                        {getEntryPrefix(entry)}{entry.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default VoteCreditsBalance;
