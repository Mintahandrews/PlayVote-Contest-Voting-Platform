import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import interactiveService from '../../services/InteractiveService';
import PollComponent from '../interactive/PollComponent';
import { Poll } from '../../services/OfflineDBService';
import PredictionGame, { Contestant } from '../interactive/PredictionGame';
import { Prediction } from '../../services/OfflineDBService';
import SwipeableCard from '../interactive/SwipeableCard';
import CommentSection from '../social/CommentSection';
import Leaderboard from '../social/Leaderboard';
import ShareButton from '../social/ShareButton';
import useGestureControls from '../../hooks/useGestureControls';

interface ContestData {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  categories: string[];
  contestants: Contestant[];
  votingEnabled: boolean;
  predictionEnabled: boolean;
  commentsEnabled: boolean;
  createdBy: {
    id: string;
    name: string;
    avatarUrl?: string;
  };
}

interface EnhancedContestDetailProps {
  contestId: string;
  onVote?: (contestId: string, contestantId: string) => void;
  className?: string;
}

const EnhancedContestDetail: React.FC<EnhancedContestDetailProps> = ({
  contestId,
  onVote,
  className = ''
}) => {
  const { t } = useLanguage();
  const { isDarkMode, animations } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // State
  const [contest, setContest] = useState<ContestData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'polls' | 'predictions' | 'comments' | 'leaderboard'>('details');
  const [polls, setPolls] = useState<Poll[]>([]);
  const [userPredictions, setUserPredictions] = useState<Prediction[]>([]);
  const [currentContestantIndex, setCurrentContestantIndex] = useState(0);
  
  // Animation settings based on user preference
  const animationEnabled = animations !== 'none';
  const reducedMotion = animations === 'reduced';
  
  // Set up gesture controls for tab navigation
  useGestureControls(containerRef, {
    onSwipeLeft: () => {
      const tabs: Array<'details' | 'polls' | 'predictions' | 'comments' | 'leaderboard'> = 
        ['details', 'polls', 'predictions', 'comments', 'leaderboard'];
      const currentIndex = tabs.indexOf(activeTab);
      if (currentIndex < tabs.length - 1) {
        setActiveTab(tabs[currentIndex + 1]);
      }
    },
    onSwipeRight: () => {
      const tabs: Array<'details' | 'polls' | 'predictions' | 'comments' | 'leaderboard'> = 
        ['details', 'polls', 'predictions', 'comments', 'leaderboard'];
      const currentIndex = tabs.indexOf(activeTab);
      if (currentIndex > 0) {
        setActiveTab(tabs[currentIndex - 1]);
      }
    }
  });
  
  // Fetch contest data
  useEffect(() => {
    const fetchContestData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Fetch contest details
        const response = await fetch(`/api/contests/${contestId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch contest details');
        }
        
        const contestData = await response.json();
        setContest(contestData);
        
        // Fetch polls
        const pollsData = await interactiveService.getPolls(contestId);
        setPolls(pollsData);
        
        // Fetch user predictions
        const userId = 'current-user'; // Would come from auth context in a real app
        const predictionsData = await interactiveService.getUserPredictions(userId, contestId);
        setUserPredictions(predictionsData);
      } catch (err) {
        console.error('Error fetching contest data:', err);
        setError('Failed to load contest data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchContestData();
  }, [contestId]);
  
  // Handle poll vote
  const handlePollVote = async (pollId: string, optionId: string) => {
    try {
      const updatedPoll = await interactiveService.submitPollVote(pollId, optionId);
      
      if (updatedPoll) {
        // Update polls state
        setPolls(prevPolls => 
          prevPolls.map(poll => 
            poll.id === pollId ? updatedPoll : poll
          )
        );
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error submitting poll vote:', error);
      return false;
    }
  };
  
  // Handle prediction submission
  const handlePredictionSubmit = async (prediction: Omit<Prediction, 'id' | 'createdAt' | 'points'>) => {
    try {
      const newPrediction = await interactiveService.submitPrediction(prediction);
      
      if (newPrediction) {
        // Update user predictions state
        setUserPredictions(prev => [...prev, newPrediction]);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error submitting prediction:', error);
      return false;
    }
  };
  
  // Handle contestant voting (swipe card)
  const handleContestantVote = (contestantId: string) => {
    if (onVote) {
      onVote(contestId, contestantId);
    }
    
    // Move to next contestant
    if (contest && currentContestantIndex < contest.contestants.length - 1) {
      setCurrentContestantIndex(prev => prev + 1);
    }
  };
  
  // Handle contestant skip
  const handleContestantSkip = () => {
    // Move to next contestant
    if (contest && currentContestantIndex < contest.contestants.length - 1) {
      setCurrentContestantIndex(prev => prev + 1);
    }
  };
  
  // Loading state
  if (loading) {
    return (
      <div className={`enhanced-contest-detail ${className} p-4 flex justify-center items-center min-h-[300px]`}>
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mb-2"></div>
          <p>{t('common.loading')}</p>
        </div>
      </div>
    );
  }
  
  // Error state
  if (error || !contest) {
    return (
      <div className={`enhanced-contest-detail ${className} p-4`}>
        <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 p-4 rounded-lg">
          <h3 className="font-bold mb-2">{t('common.error')}</h3>
          <p>{error || t('contest.not_found')}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            {t('common.retry')}
          </button>
        </div>
      </div>
    );
  }
  
  // Current contestant for swipeable card
  const currentContestant = contest.contestants[currentContestantIndex];
  
  // Check if contest has ended
  const isContestEnded = new Date(contest.endDate) < new Date();
  
  return (
    <div 
      ref={containerRef}
      className={`enhanced-contest-detail ${className}`}
    >
      {/* Contest header */}
      <div className="relative">
        {contest.imageUrl ? (
          <div className="h-48 md:h-64 overflow-hidden">
            <img 
              src={contest.imageUrl} 
              alt={contest.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
        ) : (
          <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>
        )}
        
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">{contest.title}</h1>
              <div className="flex items-center mt-1">
                <span className="text-sm opacity-80">
                  {t('contest.by')} {contest.createdBy.name}
                </span>
                
                {/* Contest status badge */}
                <span className={`ml-3 px-2 py-0.5 text-xs rounded-full ${
                  isContestEnded
                    ? 'bg-red-500'
                    : contest.isActive
                      ? 'bg-green-500'
                      : 'bg-yellow-500'
                }`}>
                  {isContestEnded
                    ? t('contest.ended')
                    : contest.isActive
                      ? t('contest.active')
                      : t('contest.upcoming')
                  }
                </span>
              </div>
            </div>
            
            {/* Share button */}
            <ShareButton 
              title={contest.title}
              description={contest.description}
              url={`/contests/${contest.id}`}
              size="sm"
            />
          </div>
        </div>
      </div>
      
      {/* Tab navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveTab('details')}
            className={`px-4 py-3 font-medium text-sm whitespace-nowrap ${
              activeTab === 'details'
                ? 'border-b-2 border-blue-500 text-blue-500'
                : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            {t('contest.details')}
          </button>
          
          <button
            onClick={() => setActiveTab('polls')}
            className={`px-4 py-3 font-medium text-sm whitespace-nowrap ${
              activeTab === 'polls'
                ? 'border-b-2 border-blue-500 text-blue-500'
                : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            {t('contest.polls')}
            {polls.length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-xs rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                {polls.length}
              </span>
            )}
          </button>
          
          {contest.predictionEnabled && (
            <button
              onClick={() => setActiveTab('predictions')}
              className={`px-4 py-3 font-medium text-sm whitespace-nowrap ${
                activeTab === 'predictions'
                  ? 'border-b-2 border-blue-500 text-blue-500'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              {t('contest.predictions')}
            </button>
          )}
          
          {contest.commentsEnabled && (
            <button
              onClick={() => setActiveTab('comments')}
              className={`px-4 py-3 font-medium text-sm whitespace-nowrap ${
                activeTab === 'comments'
                  ? 'border-b-2 border-blue-500 text-blue-500'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              {t('contest.comments')}
            </button>
          )}
          
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`px-4 py-3 font-medium text-sm whitespace-nowrap ${
              activeTab === 'leaderboard'
                ? 'border-b-2 border-blue-500 text-blue-500'
                : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            {t('contest.leaderboard')}
          </button>
        </nav>
      </div>
      
      {/* Tab content */}
      <div className="p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={animationEnabled ? { opacity: 0, y: 10 } : undefined}
            animate={animationEnabled ? { opacity: 1, y: 0 } : undefined}
            exit={animationEnabled ? { opacity: 0, y: -10 } : undefined}
            transition={{ duration: reducedMotion ? 0.1 : 0.2 }}
          >
            {/* Details tab */}
            {activeTab === 'details' && (
              <div>
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2">{t('contest.about')}</h2>
                  <p className="text-gray-600 dark:text-gray-300">{contest.description}</p>
                  
                  {/* Contest dates */}
                  <div className="mt-4 flex flex-wrap gap-4">
                    <div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{t('contest.start_date')}</div>
                      <div>{new Date(contest.startDate).toLocaleDateString()}</div>
                    </div>
                    
                    <div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{t('contest.end_date')}</div>
                      <div>{new Date(contest.endDate).toLocaleDateString()}</div>
                    </div>
                    
                    {/* Categories */}
                    <div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{t('contest.categories')}</div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {contest.categories.map(category => (
                          <span 
                            key={category}
                            className="px-2 py-0.5 text-xs rounded-full bg-gray-100 dark:bg-gray-700"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Voting section */}
                {contest.votingEnabled && !isContestEnded && (
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">{t('contest.vote_now')}</h2>
                    
                    {currentContestant ? (
                      <div className="max-w-md mx-auto">
                        <SwipeableCard
                          id={currentContestant.id}
                          title={currentContestant.name}
                          content={currentContestant.description || ''}
                          imageUrl={currentContestant.imageUrl}
                          onSwipeLeft={handleContestantSkip}
                          onSwipeRight={() => handleContestantVote(currentContestant.id)}
                          leftActionText={t('contest.skip')}
                          rightActionText={t('contest.vote')}
                        />
                        
                        <div className="text-center text-sm text-gray-500 mt-3">
                          {currentContestantIndex + 1} / {contest.contestants.length}
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-6">
                        <p>{t('contest.no_more_contestants')}</p>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Contestants list */}
                <div>
                  <h2 className="text-xl font-semibold mb-4">{t('contest.contestants')}</h2>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {contest.contestants.map(contestant => (
                      <div 
                        key={contestant.id}
                        className={`rounded-lg overflow-hidden border ${
                          isDarkMode ? 'border-gray-700' : 'border-gray-200'
                        }`}
                      >
                        {contestant.imageUrl ? (
                          <div className="h-32 bg-gray-200 dark:bg-gray-700">
                            <img 
                              src={contestant.imageUrl} 
                              alt={contestant.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="h-32 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                            <span className="text-gray-400 dark:text-gray-500">
                              {t('common.no_image')}
                            </span>
                          </div>
                        )}
                        
                        <div className="p-3">
                          <h3 className="font-medium">{contestant.name}</h3>
                          {contestant.description && (
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                              {contestant.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {/* Polls tab */}
            {activeTab === 'polls' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">{t('contest.polls')}</h2>
                
                {polls.length > 0 ? (
                  <div className="space-y-6">
                    {polls.map(poll => (
                      <PollComponent
                        key={poll.id}
                        poll={poll}
                        onVote={handlePollVote}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">📊</div>
                    <p className="text-gray-500 dark:text-gray-400">
                      {t('contest.no_polls')}
                    </p>
                  </div>
                )}
              </div>
            )}
            
            {/* Predictions tab */}
            {activeTab === 'predictions' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">{t('contest.predictions')}</h2>
                
                <div className="space-y-6">
                  {/* Winner prediction */}
                  <PredictionGame
                    contestId={contest.id}
                    contestants={contest.contestants}
                    predictionType="winner"
                    endDate={contest.endDate}
                    userPrediction={userPredictions.find(p => p.predictionType === 'winner')}
                    onSubmitPrediction={handlePredictionSubmit}
                  />
                  
                  {/* Runner-up prediction */}
                  <PredictionGame
                    contestId={contest.id}
                    contestants={contest.contestants}
                    predictionType="runnerUp"
                    endDate={contest.endDate}
                    userPrediction={userPredictions.find(p => p.predictionType === 'runnerUp')}
                    onSubmitPrediction={handlePredictionSubmit}
                  />
                  
                  {/* Custom prediction */}
                  <PredictionGame
                    contestId={contest.id}
                    contestants={contest.contestants}
                    predictionType="custom"
                    customPrompt={t('prediction.custom_prompt')}
                    endDate={contest.endDate}
                    userPrediction={userPredictions.find(p => p.predictionType === 'custom')}
                    onSubmitPrediction={handlePredictionSubmit}
                  />
                </div>
              </div>
            )}
            
            {/* Comments tab */}
            {activeTab === 'comments' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">{t('contest.comments')}</h2>
                
                <CommentSection
                  contestId={contest.id}
                />
              </div>
            )}
            
            {/* Leaderboard tab */}
            {activeTab === 'leaderboard' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">{t('contest.leaderboard')}</h2>
                
                <Leaderboard
                  contestId={contest.id}
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default EnhancedContestDetail;
