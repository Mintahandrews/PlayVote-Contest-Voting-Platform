import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import socialFeaturesService, { LeaderboardEntry } from '../../services/SocialFeaturesService';

interface LeaderboardProps {
  contestId?: string;
  limit?: number;
  className?: string;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ 
  contestId,
  limit = 10,
  className = ''
}) => {
  const { t } = useLanguage();
  const { isDarkMode, animations } = useTheme();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeframe, setTimeframe] = useState<'weekly' | 'monthly' | 'allTime'>('weekly');
  
  // Animation settings based on user preference
  const animationEnabled = animations !== 'none';
  const reducedMotion = animations === 'reduced';
  
  // Load leaderboard data
  useEffect(() => {
    const loadLeaderboard = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const data = await socialFeaturesService.getFanLeaderboard(contestId, limit);
        setLeaderboard(data);
      } catch (err) {
        setError(t('leaderboard.load_error'));
        console.error('Error loading leaderboard:', err);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadLeaderboard();
  }, [contestId, limit, timeframe, t]);
  
  // Get medal emoji for top 3 ranks
  const getMedalEmoji = (rank: number): string => {
    switch (rank) {
      case 1:
        return '🥇';
      case 2:
        return '🥈';
      case 3:
        return '🥉';
      default:
        return '';
    }
  };
  
  return (
    <div className={`leaderboard ${className}`}>
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">
            {contestId ? t('leaderboard.contest_title') : t('leaderboard.global_title')}
          </h3>
          
          {/* Timeframe selector (only for global leaderboard) */}
          {!contestId && (
            <div className="flex space-x-2">
              <button
                onClick={() => setTimeframe('weekly')}
                className={`px-3 py-1 text-sm rounded-full ${
                  timeframe === 'weekly'
                    ? 'bg-blue-500 text-white'
                    : isDarkMode
                    ? 'bg-gray-700 text-gray-300'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {t('leaderboard.weekly')}
              </button>
              <button
                onClick={() => setTimeframe('monthly')}
                className={`px-3 py-1 text-sm rounded-full ${
                  timeframe === 'monthly'
                    ? 'bg-blue-500 text-white'
                    : isDarkMode
                    ? 'bg-gray-700 text-gray-300'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {t('leaderboard.monthly')}
              </button>
              <button
                onClick={() => setTimeframe('allTime')}
                className={`px-3 py-1 text-sm rounded-full ${
                  timeframe === 'allTime'
                    ? 'bg-blue-500 text-white'
                    : isDarkMode
                    ? 'bg-gray-700 text-gray-300'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {t('leaderboard.all_time')}
              </button>
            </div>
          )}
        </div>
        
        {/* Error message */}
        {error && (
          <div className="p-3 mb-4 bg-red-100 text-red-700 rounded-lg">
            {error}
          </div>
        )}
        
        {/* Leaderboard content */}
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : leaderboard.length > 0 ? (
          <div className={`rounded-lg overflow-hidden ${
            isDarkMode ? 'bg-gray-800' : 'bg-white border border-gray-200'
          }`}>
            {/* Leaderboard header */}
            <div className={`grid grid-cols-12 gap-2 p-4 ${
              isDarkMode ? 'bg-gray-700' : 'bg-gray-100'
            }`}>
              <div className="col-span-1 font-medium">{t('leaderboard.rank')}</div>
              <div className="col-span-5 font-medium">{t('leaderboard.user')}</div>
              <div className="col-span-2 font-medium text-right">{t('leaderboard.score')}</div>
              <div className="col-span-2 font-medium text-right">{t('leaderboard.votes')}</div>
              <div className="col-span-2 font-medium text-right">{t('leaderboard.badges')}</div>
            </div>
            
            {/* Leaderboard entries */}
            <AnimatePresence>
              {leaderboard.map((entry, index) => (
                <motion.div
                  key={entry.userId}
                  initial={animationEnabled ? { opacity: 0, y: 10 } : { opacity: 1 }}
                  animate={animationEnabled ? { opacity: 1, y: 0 } : { opacity: 1 }}
                  transition={{ 
                    duration: reducedMotion ? 0.1 : 0.2,
                    delay: reducedMotion ? 0 : index * 0.05
                  }}
                  className={`grid grid-cols-12 gap-2 p-4 ${
                    index % 2 === 0
                      ? isDarkMode ? 'bg-gray-800' : 'bg-white'
                      : isDarkMode ? 'bg-gray-750' : 'bg-gray-50'
                  } ${
                    entry.rank <= 3
                      ? isDarkMode
                        ? 'bg-opacity-90 border-l-4 border-yellow-500'
                        : 'bg-yellow-50 border-l-4 border-yellow-400'
                      : ''
                  }`}
                >
                  {/* Rank */}
                  <div className="col-span-1 flex items-center">
                    <span className="font-semibold flex items-center">
                      {entry.rank <= 3 ? (
                        <span className="text-lg mr-1">{getMedalEmoji(entry.rank)}</span>
                      ) : (
                        entry.rank
                      )}
                    </span>
                  </div>
                  
                  {/* User */}
                  <div className="col-span-5 flex items-center">
                    <div className="flex-shrink-0 mr-3">
                      {entry.userAvatar ? (
                        <img
                          src={entry.userAvatar}
                          alt={entry.userName}
                          className="w-8 h-8 rounded-full"
                        />
                      ) : (
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isDarkMode ? 'bg-blue-600' : 'bg-blue-500'
                        } text-white`}>
                          {entry.userName.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="font-medium">{entry.userName}</div>
                      <div className="text-xs text-gray-500">
                        {t('leaderboard.streak', { days: entry.votingStreak.toString() })}
                      </div>
                    </div>
                  </div>
                  
                  {/* Score */}
                  <div className="col-span-2 text-right font-semibold">
                    {entry.score.toLocaleString()}
                  </div>
                  
                  {/* Votes */}
                  <div className="col-span-2 text-right">
                    {entry.contestsVoted.toLocaleString()}
                  </div>
                  
                  {/* Badges */}
                  <div className="col-span-2 text-right">
                    {entry.badges.length > 0 ? (
                      <div className="flex justify-end">
                        {entry.badges.slice(0, 3).map((badge, i) => (
                          <div 
                            key={badge.id} 
                            className="w-6 h-6 rounded-full bg-gray-200 -ml-1 first:ml-0 flex items-center justify-center"
                            title={badge.name}
                            style={{ zIndex: 3 - i }}
                          >
                            <img 
                              src={badge.imageUrl} 
                              alt={badge.name} 
                              className="w-5 h-5"
                            />
                          </div>
                        ))}
                        {entry.badges.length > 3 && (
                          <div className="w-6 h-6 rounded-full bg-gray-200 -ml-1 flex items-center justify-center text-xs font-medium" style={{ zIndex: 0 }}>
                            +{entry.badges.length - 3}
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">{t('leaderboard.no_data')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
