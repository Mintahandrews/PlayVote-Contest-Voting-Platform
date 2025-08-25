import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ContestantResult {
  contestantId: string;
  name: string;
  votes: number;
  votesPercentage: number;
  trend: 'up' | 'down' | 'stable';
  recentVotes: number[];
}

interface ContestantResultsChartProps {
  contestants: ContestantResult[];
}

const ContestantResultsChart = ({ contestants }: ContestantResultsChartProps) => {
  const [selectedContestant, setSelectedContestant] = useState<string | null>(null);
  
  // Sort contestants by votes (descending)
  const sortedContestants = [...contestants].sort((a, b) => b.votes - a.votes);
  
  // Get trend icon based on trend value
  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp size={16} className="text-green-500" />;
      case 'down':
        return <TrendingDown size={16} className="text-red-500" />;
      default:
        return <Minus size={16} className="text-gray-400" />;
    }
  };
  
  // Get color based on position
  const getBarColor = (index: number) => {
    switch (index) {
      case 0: return 'bg-amber-500'; // 1st place
      case 1: return 'bg-gray-400';  // 2nd place
      case 2: return 'bg-amber-700'; // 3rd place
      default: return 'bg-gray-300'; // Others
    }
  };
  
  // Get text color based on position
  const getTextColor = (index: number) => {
    switch (index) {
      case 0: return 'text-amber-500'; // 1st place
      case 1: return 'text-gray-500';  // 2nd place
      case 2: return 'text-amber-700'; // 3rd place
      default: return 'text-gray-500'; // Others
    }
  };
  
  // Get rank label
  const getRankLabel = (index: number) => {
    switch (index) {
      case 0: return '1st';
      case 1: return '2nd';
      case 2: return '3rd';
      default: return `${index + 1}th`;
    }
  };

  return (
    <div className="space-y-6">
      {sortedContestants.map((contestant, index) => (
        <motion.div 
          key={contestant.contestantId}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="relative"
        >
          <div 
            className="flex items-center mb-2 cursor-pointer"
            onClick={() => setSelectedContestant(
              selectedContestant === contestant.contestantId ? null : contestant.contestantId
            )}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${index < 3 ? 'bg-amber-50' : 'bg-gray-50'} ${getTextColor(index)}`}>
              {getRankLabel(index)}
            </div>
            <div className="ml-3 flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <h3 className="text-sm font-medium text-gray-900">{contestant.name}</h3>
                  <div className="ml-2">{getTrendIcon(contestant.trend)}</div>
                </div>
                <div className="text-sm font-bold text-gray-900">{contestant.votesPercentage}%</div>
              </div>
              
              <div className="mt-2 relative h-6 bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                  className={`absolute left-0 top-0 h-full ${getBarColor(index)}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${contestant.votesPercentage}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
                <div className="absolute left-2 top-0 h-full flex items-center">
                  <span className="text-xs font-medium text-white">
                    {contestant.votes.toLocaleString()} votes
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <AnimatePresence>
            {selectedContestant === contestant.contestantId && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-2">Recent voting activity</p>
                  <div className="flex items-end h-16 space-x-1">
                    {contestant.recentVotes.map((vote, i) => {
                      const maxVote = Math.max(...contestant.recentVotes);
                      const height = Math.max((vote / maxVote) * 100, 10); // Min 10% height
                      
                      return (
                        <div key={i} className="flex-1 flex flex-col items-center">
                          <div 
                            className={`w-full ${getBarColor(index)} rounded-t`}
                            style={{ height: `${height}%` }}
                          />
                          <span className="text-xs text-gray-500 mt-1">{vote}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
};

export default ContestantResultsChart;
