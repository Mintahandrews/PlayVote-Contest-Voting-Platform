import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, TrendingUp, BarChart3, PieChart, ThumbsUp, MessageSquare, Share2, Clock } from 'lucide-react';
// Import contest data from the appropriate service
import { Contest } from '../services/OfflineDBService';

// Mock function to get contest by ID
const getContestById = (id: string): Contest => {
  // Mock contest data
  return {
    id,
    title: 'Sample Contest',
    description: 'This is a sample contest',
    category: 'Entertainment',
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    organizerId: 'org-123',
    organizerName: 'Sample Organization',
    isActive: true,
    votingType: 'public',
    totalVotes: 0,
    contestants: [],
    thumbnail: '/images/sample-contest.jpg',
    contestType: 'mvp',
    mediaType: 'photo',
    hasDivisions: false,
    isPaid: false,
    sportType: 'basketball',
    featured: false
  };
};
import { generateContestAnalytics } from '../data/analyticsData';
import Button from '../components/ui/Button';
import ContestantResultsChart from '../components/results/ContestantResultsChart';
import VotingTrendChart from '../components/results/VotingTrendChart';
import SentimentPoll from '../components/results/SentimentPoll';
// Create placeholder components for now
const ResultsCountdownTimer = ({ endDate }: { endDate: string }) => (
  <div className="p-4 bg-gray-100 rounded-lg flex items-center justify-center">
    <Clock className="mr-2" />
    <span>Contest ends: {new Date(endDate).toLocaleString()}</span>
  </div>
);

const ShareButton = () => (
  <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md">
    <Share2 className="mr-2" /> Share Results
  </button>
);

const LiveVoteCounter = ({ count }: { count: number }) => (
  <div className="flex items-center text-green-600">
    <span className="font-bold">{count.toLocaleString()}</span>
    <span className="ml-1">live votes</span>
  </div>
);

const ContestResultsPage = () => {
  const { contestId } = useParams<{ contestId: string }>();
  const [isLoading, setIsLoading] = useState(true);
  const [contest, setContest] = useState<any>(null);
  const [analytics, setAnalytics] = useState<any>(null);
  const [showSentimentPoll, setShowSentimentPoll] = useState(false);
  const [sentimentSubmitted, setSentimentSubmitted] = useState(false);
  
  useEffect(() => {
    // Simulate data loading
    setIsLoading(true);
    
    setTimeout(() => {
      if (contestId) {
        const contestData = getContestById(contestId);
        if (contestData) {
          setContest(contestData);
          const analyticsData = generateContestAnalytics(contestId, contestData);
          setAnalytics(analyticsData);
        }
      }
      setIsLoading(false);
      
      // Show sentiment poll after 5 seconds if not already submitted
      if (!sentimentSubmitted) {
        const timer = setTimeout(() => {
          setShowSentimentPoll(true);
        }, 5000);
        
        return () => clearTimeout(timer);
      }
    }, 800);
  }, [contestId, sentimentSubmitted]);
  
  // Simulate real-time updates
  useEffect(() => {
    if (!analytics) return;
    
    const interval = setInterval(() => {
      setAnalytics((prev: any) => {
        if (!prev) return prev;
        
        // Update contestant votes with small random increments
        const updatedContestants = prev.contestantPerformance.map((contestant: any) => {
          const increment = Math.floor(Math.random() * 5);
          if (Math.random() > 0.7) { // 30% chance of vote increase
            return {
              ...contestant,
              votes: contestant.votes + increment,
              recentVotes: [...contestant.recentVotes.slice(1), contestant.recentVotes[contestant.recentVotes.length - 1] + increment]
            };
          }
          return contestant;
        });
        
        // Recalculate percentages
        const totalVotes = updatedContestants.reduce((sum: number, c: any) => sum + c.votes, 0);
        const contestantsWithPercentages = updatedContestants.map((c: any) => ({
          ...c,
          votesPercentage: parseFloat(((c.votes / totalVotes) * 100).toFixed(1))
        }));
        
        return {
          ...prev,
          totalVotes: prev.totalVotes + contestantsWithPercentages.reduce((sum: number, c: { id: string; contestantId: string; votes: number }) => {
            const prevContestant = prev.contestantPerformance.find((pc: any) => pc.contestantId === c.contestantId);
            return sum + c.votes - (prevContestant ? prevContestant.votes : 0);
          }, 0),
          contestantPerformance: contestantsWithPercentages
        };
      });
    }, 3000); // Update every 3 seconds
    
    return () => clearInterval(interval);
  }, [analytics]);
  
  const handleSentimentSubmit = (sentiment: string) => {
    setSentimentSubmitted(true);
    setShowSentimentPoll(false);
    // In a real app, this would send the sentiment data to the server
    console.log(`Sentiment submitted: ${sentiment}`);
  };
  
  const handleCloseSentimentPoll = () => {
    setShowSentimentPoll(false);
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading contest results...</p>
        </div>
      </div>
    );
  }
  
  if (!contest || !analytics) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
            Contest not found or results unavailable.
          </div>
          <Link to="/contests" className="mt-4 inline-flex items-center text-amber-600 hover:text-amber-700">
            <ArrowLeft size={16} className="mr-1" />
            Back to Contests
          </Link>
        </div>
      </div>
    );
  }
  
  const isContestActive = new Date(contest.endDate) > new Date();
  
  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-4">
            <Link to="/contests" className="inline-flex items-center text-white hover:text-amber-100">
              <ArrowLeft size={16} className="mr-1" />
              Back to Contests
            </Link>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold flex items-center">
                <Trophy className="mr-2" size={28} />
                {contest.title}
              </h1>
              <p className="mt-1 text-amber-100">
                {isContestActive ? 'Live Results' : 'Final Results'}
              </p>
            </div>
            
            {isContestActive && (
              <div className="mt-4 md:mt-0">
                <ResultsCountdownTimer endDate={contest.endDate} />
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Live Vote Counter */}
        <div className="mb-8">
          <LiveVoteCounter count={analytics.totalVotes} />
        </div>
        
        {/* Main Results */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Contestant Results */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl shadow-sm p-6 mb-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <BarChart3 className="mr-2 text-amber-500" size={24} />
                  {isContestActive ? 'Current Standings' : 'Final Results'}
                </h2>
                <div className="flex items-center">
                  <ShareButton />
                </div>
              </div>
              
              <ContestantResultsChart contestants={analytics.contestantPerformance} />
            </motion.div>
            
            {/* Voting Trend */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <TrendingUp className="mr-2 text-amber-500" size={24} />
                  Voting Trend
                </h2>
                <div className="text-sm text-gray-500 flex items-center">
                  <Clock size={14} className="mr-1" />
                  {isContestActive ? 'Live Updates' : 'Final Data'}
                </div>
              </div>
              
              <VotingTrendChart data={analytics.votesByDay} />
            </motion.div>
          </div>
          
          {/* Right Column - Stats and Info */}
          <div>
            {/* Contest Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm p-6 mb-6"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">Contest Info</h2>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="font-medium text-gray-900">{contest.category}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Duration</p>
                  <p className="font-medium text-gray-900">
                    {new Date(contest.startDate).toLocaleDateString()} - {new Date(contest.endDate).toLocaleDateString()}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Contestants</p>
                  <p className="font-medium text-gray-900">{contest.contestants.length}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Total Votes</p>
                  <div className="flex items-center">
                    <ThumbsUp size={16} className="text-amber-500 mr-2" />
                    <p className="font-medium text-gray-900">{analytics.totalVotes.toLocaleString()}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Unique Voters</p>
                  <p className="font-medium text-gray-900">{analytics.uniqueVoters.toLocaleString()}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Social Shares</p>
                  <div className="flex items-center">
                    <Share2 size={16} className="text-amber-500 mr-2" />
                    <p className="font-medium text-gray-900">{analytics.socialShares.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              
              {isContestActive && (
                <div className="mt-6">
                  <Link
                    to={`/contests/${contestId}`}
                    className="inline-block w-full px-4 py-2 text-center font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-sm"
                  >
                    Cast Your Vote
                  </Link>
                </div>
              )}
            </motion.div>
            
            {/* Sentiment Analysis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <PieChart className="mr-2 text-amber-500" size={24} />
                  Audience Sentiment
                </h2>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-500">Positive</span>
                  <span className="text-sm font-medium text-gray-900">
                    {analytics.sentimentAnalysis.find((s: any) => s.sentiment === 'positive').count} votes
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-green-500 h-2.5 rounded-full" 
                    style={{ 
                      width: `${(analytics.sentimentAnalysis.find((s: any) => s.sentiment === 'positive').count / 
                        analytics.sentimentAnalysis.reduce((sum: number, s: any) => sum + s.count, 0)) * 100}%` 
                    }}
                  ></div>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-500">Neutral</span>
                  <span className="text-sm font-medium text-gray-900">
                    {analytics.sentimentAnalysis.find((s: any) => s.sentiment === 'neutral').count} votes
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-blue-500 h-2.5 rounded-full" 
                    style={{ 
                      width: `${(analytics.sentimentAnalysis.find((s: any) => s.sentiment === 'neutral').count / 
                        analytics.sentimentAnalysis.reduce((sum: number, s: any) => sum + s.count, 0)) * 100}%` 
                    }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-500">Negative</span>
                  <span className="text-sm font-medium text-gray-900">
                    {analytics.sentimentAnalysis.find((s: any) => s.sentiment === 'negative').count} votes
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-red-500 h-2.5 rounded-full" 
                    style={{ 
                      width: `${(analytics.sentimentAnalysis.find((s: any) => s.sentiment === 'negative').count / 
                        analytics.sentimentAnalysis.reduce((sum: number, s: any) => sum + s.count, 0)) * 100}%` 
                    }}
                  ></div>
                </div>
              </div>
              
              {!sentimentSubmitted && isContestActive && (
                <div className="mt-6">
                  <Button
                    variant="outline"
                    onClick={() => setShowSentimentPoll(true)}
                    className="w-full"
                  >
                    <MessageSquare size={16} className="mr-2" />
                    Share Your Opinion
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Sentiment Poll Modal */}
      {showSentimentPoll && (
        <SentimentPoll 
          onSubmit={handleSentimentSubmit}
          onClose={handleCloseSentimentPoll}
        />
      )}
    </div>
  );
};

export default ContestResultsPage;
