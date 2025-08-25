import { useState } from 'react';
import { ArrowUp, ArrowDown, TrendingUp, TrendingDown, Minus, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { ContestAnalytics } from '../../data/analyticsData';

// Use the nested type from ContestAnalytics with additional properties needed by the component
type ContestPerformance = ContestAnalytics['contestantPerformance'][0] & {
  engagementRate: number;
  conversionRate: number;
  dailyVotes: number[];
  socialShares: number;
  comments: number;
  avgTimeSpent: number;
};

interface ContestantPerformanceTableProps {
  contestants: ContestPerformance[];
}

const ContestantPerformanceTable = ({ contestants }: ContestantPerformanceTableProps) => {
  const [sortField, setSortField] = useState<string>('votes');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [expandedContestant, setExpandedContestant] = useState<string | null>(null);
  
  // Handle sort
  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };
  
  // Sort contestants
  const sortedContestants = [...contestants].sort((a, b) => {
    let comparison = 0;
    
    switch (sortField) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'votes':
        comparison = a.votes - b.votes;
        break;
      case 'engagementRate':
        comparison = a.engagementRate - b.engagementRate;
        break;
      case 'conversionRate':
        comparison = a.conversionRate - b.conversionRate;
        break;
      default:
        comparison = a.votes - b.votes;
    }
    
    return sortDirection === 'asc' ? comparison : -comparison;
  });
  
  // Get trend icon
  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return <TrendingUp size={16} className="text-green-500" />;
    if (trend === 'down') return <TrendingDown size={16} className="text-red-500" />;
    return <Minus size={16} className="text-gray-400" />;
  };
  
  // Toggle expanded contestant
  const toggleExpanded = (contestantId: string) => {
    if (expandedContestant === contestantId) {
      setExpandedContestant(null);
    } else {
      setExpandedContestant(contestantId);
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th 
              scope="col" 
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              onClick={() => handleSort('name')}
            >
              <div className="flex items-center">
                Contestant
                {sortField === 'name' && (
                  sortDirection === 'asc' ? <ArrowUp size={14} className="ml-1" /> : <ArrowDown size={14} className="ml-1" />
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
                {sortField === 'votes' && (
                  sortDirection === 'asc' ? <ArrowUp size={14} className="ml-1" /> : <ArrowDown size={14} className="ml-1" />
                )}
              </div>
            </th>
            <th 
              scope="col" 
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              onClick={() => handleSort('engagementRate')}
            >
              <div className="flex items-center">
                Engagement
                {sortField === 'engagementRate' && (
                  sortDirection === 'asc' ? <ArrowUp size={14} className="ml-1" /> : <ArrowDown size={14} className="ml-1" />
                )}
              </div>
            </th>
            <th 
              scope="col" 
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              onClick={() => handleSort('conversionRate')}
            >
              <div className="flex items-center">
                Conversion
                {sortField === 'conversionRate' && (
                  sortDirection === 'asc' ? <ArrowUp size={14} className="ml-1" /> : <ArrowDown size={14} className="ml-1" />
                )}
              </div>
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Trend
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {sortedContestants.map((contestant) => (
            <>
              <tr 
                key={contestant.contestantId} 
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() => toggleExpanded(contestant.contestantId)}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{contestant.name}</div>
                      <div className="text-xs text-gray-500">ID: {contestant.contestantId}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{contestant.votes.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">{contestant.votesPercentage}% of total</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{contestant.engagementRate}%</div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                    <div 
                      className="bg-amber-500 h-1.5 rounded-full" 
                      style={{ width: `${contestant.engagementRate}%` }}
                    ></div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{contestant.conversionRate}%</div>
                  <div className="text-xs text-gray-500">View-to-vote</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {getTrendIcon(contestant.trend)}
                    <span className="text-sm ml-1 font-medium">
                      {contestant.trend === 'up' ? '+' : ''}
                      {contestant.trend === 'up' ? '5.2' : contestant.trend === 'down' ? '-3.8' : '0.0'}%
                    </span>
                  </div>
                </td>
              </tr>
              {expandedContestant === contestant.contestantId && (
                <tr>
                  <td colSpan={5} className="px-6 py-4 bg-gray-50">
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-4 rounded-lg border border-gray-200 bg-white">
                        <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                          <BarChart2 size={16} className="mr-2 text-amber-500" />
                          Daily Vote Trend
                        </h4>
                        <div className="flex items-end h-16 space-x-1">
                          {contestant.dailyVotes.map((vote: number, i: number) => {
                            const maxVote = Math.max(...contestant.dailyVotes);
                            const height = Math.max((vote / maxVote) * 100, 10); // Min 10% height
                            
                            return (
                              <div key={i} className="flex-1 flex flex-col items-center">
                                <div 
                                  className="w-full bg-amber-500 rounded-t"
                                  style={{ height: `${height}%` }}
                                />
                                <span className="text-xs text-gray-500 mt-1">{vote}</span>
                              </div>
                            );
                          })}
                        </div>
                        
                        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                          <div className="p-2 bg-gray-50 rounded-lg">
                            <div className="text-xs text-gray-500">Social Shares</div>
                            <div className="text-sm font-medium text-gray-900">{contestant.socialShares}</div>
                          </div>
                          <div className="p-2 bg-gray-50 rounded-lg">
                            <div className="text-xs text-gray-500">Comments</div>
                            <div className="text-sm font-medium text-gray-900">{contestant.comments}</div>
                          </div>
                          <div className="p-2 bg-gray-50 rounded-lg">
                            <div className="text-xs text-gray-500">Avg. Time Spent</div>
                            <div className="text-sm font-medium text-gray-900">{contestant.avgTimeSpent}s</div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ContestantPerformanceTable;
