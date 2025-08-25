import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import offlineDBService, { Poll, PollOption } from '../../services/OfflineDBService';

// Extend PollOption to include color for UI
interface UIPollOption extends PollOption {
  color?: string;
}

// Extend Poll interface for UI-specific props
interface UIPoll extends Omit<Poll, 'options'> {
  options: UIPollOption[];
  userVoted?: string; // ID of the option user voted for
}

interface PollComponentProps {
  poll: UIPoll;
  onVote?: (pollId: string, optionId: string) => void;
  className?: string;
}

const PollComponent: React.FC<PollComponentProps> = ({ poll, onVote, className = '' }) => {
  const { t } = useLanguage();
  const { isDarkMode, animations } = useTheme();
  const [localPoll, setLocalPoll] = useState<UIPoll>({
    ...poll,
    options: poll.options.map(opt => ({
      ...opt,
      color: (opt as UIPollOption).color
    }))
  });
  
  const [selectedOption, setSelectedOption] = useState<string | null>(poll.userVoted || null);
  const [isVoting, setIsVoting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState<boolean>(!!poll.userVoted);
  
  // Animation settings based on user preference
  const animationEnabled = animations !== 'none';
  const reducedMotion = animations === 'reduced';
  
  // Default colors for poll options
  const defaultColors = [
    '#3B82F6', // blue
    '#10B981', // green
    '#F59E0B', // amber
    '#8B5CF6', // purple
    '#EF4444', // red
    '#EC4899', // pink
    '#06B6D4', // cyan
    '#F97316'  // orange
  ];
  
  // Update local poll when prop changes
  useEffect(() => {
    setLocalPoll(poll);
    setSelectedOption(poll.userVoted || null);
    setShowResults(!!poll.userVoted);
  }, [poll]);
  
  // Calculate time remaining if poll has end date
  const getTimeRemaining = (): string => {
    if (!localPoll.endDate) return '';
    
    const now = new Date();
    const end = new Date(localPoll.endDate);
    const diffMs = end.getTime() - now.getTime();
    
    if (diffMs <= 0) return t('poll.ended');
    
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (diffDays > 0) {
      return `${diffDays} ${diffDays === 1 ? t('time.day') : t('time.days')}`;
    } else if (diffHours > 0) {
      return `${diffHours} ${diffHours === 1 ? t('time.hour') : t('time.hours')}`;
    } else {
      return `${diffMinutes} ${diffMinutes === 1 ? t('time.minute') : t('time.minutes')}`;
    }
  };
  
  // Handle vote submission
  const handleVote = async () => {
    if (!selectedOption || !localPoll.isActive) return;
    
    setIsVoting(true);
    setError(null);
    
    try {
      // Check if online
      if (navigator.onLine) {
        // Try to submit vote to server
        const response = await fetch(`/api/polls/${localPoll.id}/vote`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ optionId: selectedOption })
        });
        
        if (!response.ok) {
          throw new Error('Failed to submit vote');
        }
        
        const updatedPoll = await response.json();
        setLocalPoll(updatedPoll);
      } else {
        // Store vote offline
        const updatedOptions = localPoll.options.map(option => 
          option.id === selectedOption 
            ? { ...option, votes: option.votes + 1 }
            : option
        );
        
        const updatedPoll = {
          ...localPoll,
          options: updatedOptions,
          totalVotes: localPoll.totalVotes + 1,
          userVoted: selectedOption
        };
        
        // Save to offline storage
        // Using a hardcoded userId for now, should be replaced with actual user ID in production
        await offlineDBService.savePollVote(localPoll.id, selectedOption, 'current-user');
        
        // Update local state
        setLocalPoll(updatedPoll);
      }
      
      // Show results after voting
      setShowResults(true);
      
      // Call onVote callback if provided
      if (onVote) {
        onVote(localPoll.id, selectedOption);
      }
    } catch (err) {
      console.error('Error submitting vote:', err);
      setError(t('poll.vote_error'));
    } finally {
      setIsVoting(false);
    }
  };
  
  // Calculate percentage for an option
  const calculatePercentage = (votes: number): number => {
    if (localPoll.totalVotes === 0) return 0;
    return Math.round((votes / localPoll.totalVotes) * 100);
  };
  
  return (
    <div className={`poll-component ${className} ${
      isDarkMode ? 'bg-gray-800' : 'bg-white'
    } rounded-lg shadow p-4`}>
      {/* Poll question */}
      <h3 className="text-lg font-semibold mb-2">{localPoll.question}</h3>
      
      {/* Poll metadata */}
      <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
        <div>
          {localPoll.totalVotes} {t('poll.votes')}
        </div>
        {localPoll.endDate && (
          <div className={`${
            !localPoll.isActive ? 'text-red-500 dark:text-red-400' : ''
          }`}>
            {localPoll.isActive 
              ? `${t('poll.ends_in')} ${getTimeRemaining()}`
              : t('poll.ended')
            }
          </div>
        )}
      </div>
      
      {/* Error message */}
      {error && (
        <div className="p-3 mb-4 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}
      
      {/* Poll options */}
      <div className="space-y-3 mb-4">
        {localPoll.options.map((option, index) => {
          const percentage = calculatePercentage(option.votes);
          const optionColor = option.color || defaultColors[index % defaultColors.length];
          
          return (
            <div key={option.id} className="relative">
              {showResults ? (
                <motion.div 
                  className={`p-3 rounded-lg relative overflow-hidden ${
                    option.id === localPoll.userVoted
                      ? isDarkMode ? 'bg-gray-700 border border-blue-500' : 'bg-blue-50 border border-blue-300'
                      : isDarkMode ? 'bg-gray-700' : 'bg-gray-100'
                  }`}
                >
                  {/* Progress bar */}
                  <motion.div 
                    initial={animationEnabled ? { width: 0 } : { width: `${percentage}%` }}
                    animate={animationEnabled ? { width: `${percentage}%` } : { width: `${percentage}%` }}
                    transition={{ duration: reducedMotion ? 0.3 : 1, ease: 'easeOut' }}
                    className="absolute top-0 left-0 bottom-0 opacity-20"
                    style={{ backgroundColor: optionColor }}
                  />
                  
                  {/* Option content */}
                  <div className="relative flex justify-between items-center">
                    <div className="flex items-center">
                      {option.id === localPoll.userVoted && (
                        <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                      <span>{option.text}</span>
                    </div>
                    <span className="font-semibold">{percentage}%</span>
                  </div>
                </motion.div>
              ) : (
                <button
                  onClick={() => setSelectedOption(option.id)}
                  disabled={!localPoll.isActive || isVoting}
                  className={`p-3 w-full text-left rounded-lg ${
                    selectedOption === option.id
                      ? `border-2 border-${optionColor.replace('#', '')} ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`
                      : isDarkMode ? 'bg-gray-700 hover:bg-gray-650' : 'bg-gray-100 hover:bg-gray-200'
                  } ${!localPoll.isActive ? 'opacity-60 cursor-not-allowed' : ''}`}
                >
                  <div className="flex items-center">
                    <div className={`w-4 h-4 mr-3 rounded-full border-2 ${
                      selectedOption === option.id
                        ? `border-${optionColor.replace('#', '')} bg-${optionColor.replace('#', '')}`
                        : 'border-gray-400'
                    }`}>
                      {selectedOption === option.id && (
                        <div className="w-full h-full rounded-full bg-white scale-50" />
                      )}
                    </div>
                    {option.text}
                  </div>
                </button>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Action buttons */}
      <div className="flex justify-between">
        {!showResults ? (
          <button
            onClick={handleVote}
            disabled={!selectedOption || !localPoll.isActive || isVoting}
            className={`px-4 py-2 rounded-lg font-medium ${
              selectedOption && localPoll.isActive && !isVoting
                ? 'bg-blue-500 hover:bg-blue-600 text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isVoting ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {t('poll.voting')}
              </span>
            ) : (
              t('poll.vote')
            )}
          </button>
        ) : (
          <button
            onClick={() => setShowResults(false)}
            className="text-blue-500 hover:text-blue-600"
            disabled={!localPoll.isActive || !!localPoll.userVoted}
          >
            {t('poll.back_to_options')}
          </button>
        )}
        
        {!showResults && (
          <button
            onClick={() => setShowResults(true)}
            className="text-gray-500 hover:text-gray-600"
          >
            {t('poll.view_results')}
          </button>
        )}
      </div>
    </div>
  );
};

export default PollComponent;
