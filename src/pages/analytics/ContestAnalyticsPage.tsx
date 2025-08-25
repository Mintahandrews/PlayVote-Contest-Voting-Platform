import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Calendar, Download, TrendingUp, BarChart3, PieChart, 
  Users, DollarSign, Activity, Clock, Share2, ThumbsUp, Eye, Map
} from 'lucide-react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import Button from '../../components/ui/Button';
import { generateContestAnalytics } from '../../data/analyticsData';
// Import Contest interface
import { Contest } from '../../services/OfflineDBService';

// Mock function to get contest by ID
const getContestById = (id: string): Contest => {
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
    imageUrl: '',
    thumbnail: '/images/sample-contest.jpg',
    contestType: 'mvp',
    mediaType: 'photo',
    hasDivisions: false,
    isPaid: false,
    sportType: 'basketball',
    featured: false
  };
};

// Placeholder chart components
// Removed unused data parameter
const ChartPlaceholder = ({ title, icon: Icon, height = 300 }: { title: string; icon: any; height?: number }) => (
  <div 
    className="bg-gray-100 rounded-lg flex flex-col items-center justify-center p-6" 
    style={{ height: `${height}px` }}
  >
    <Icon size={32} className="text-gray-400 mb-2" />
    <p className="text-gray-500 text-center">{title} chart will be displayed here</p>
  </div>
);

// Create placeholder components for all the missing charts
const ContestVotesChart = () => <ChartPlaceholder title="Contest Votes" icon={BarChart3} />;
const ContestRevenueChart = () => <ChartPlaceholder title="Revenue" icon={DollarSign} />;
// Removed unused ContestEngagementChart
const ContestDemographicsChart = () => <ChartPlaceholder title="Demographics" icon={Users} />;
const ContestDeviceChart = () => <ChartPlaceholder title="Device Usage" icon={Eye} />;
const ContestSentimentChart = () => <ChartPlaceholder title="Sentiment Analysis" icon={ThumbsUp} />;
const ContestHourlyActivityChart = () => <ChartPlaceholder title="Hourly Activity" icon={Clock} />;
const ContestReferralSourcesChart = () => <ChartPlaceholder title="Referral Sources" icon={Share2} />;
const ContestGeoMap = () => <ChartPlaceholder title="Geographic Distribution" icon={Map} />;
const ContestantPerformanceTable = () => <ChartPlaceholder title="Contestant Performance" icon={PieChart} />;

const ContestAnalyticsPage = () => {
  const { contestId } = useParams<{ contestId: string }>();
  const [isLoading, setIsLoading] = useState(true);
  const [analytics, setAnalytics] = useState<any>(null);
  const [dateRange, setDateRange] = useState<'all' | '7days' | '30days'>('all');
  
  useEffect(() => {
    // Simulate data loading
    setIsLoading(true);
    
    setTimeout(() => {
      if (contestId) {
        const contest = getContestById(contestId);
        if (contest) {
          const analyticsData = generateContestAnalytics(contestId, contest);
          setAnalytics(analyticsData);
        }
      }
      setIsLoading(false);
    }, 800);
  }, [contestId, dateRange]);
  
  const handleExportData = () => {
    // In a real app, this would generate and download a CSV/Excel file
    alert('Contest analytics data export started. Your file will be ready for download shortly.');
  };
  
  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
        </div>
      </DashboardLayout>
    );
  }
  
  if (!analytics) {
    return (
      <DashboardLayout>
        <div className="p-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
            Contest not found or analytics data unavailable.
          </div>
          <Link to="/dashboard/analytics" className="mt-4 inline-flex items-center text-amber-600 hover:text-amber-700">
            <ArrowLeft size={16} className="mr-1" />
            Back to Analytics Dashboard
          </Link>
        </div>
      </DashboardLayout>
    );
  }
  
  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="mb-6">
          <Link to="/dashboard/analytics" className="inline-flex items-center text-amber-600 hover:text-amber-700">
            <ArrowLeft size={16} className="mr-1" />
            Back to Analytics Dashboard
          </Link>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {analytics.title}
            </h1>
            <p className="text-gray-600 mt-1 flex items-center">
              <Calendar size={16} className="mr-1" />
              {new Date(analytics.startDate).toLocaleDateString()} - {new Date(analytics.endDate).toLocaleDateString()}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
            <div className="flex rounded-md shadow-sm">
              <button
                onClick={() => setDateRange('7days')}
                className={`px-4 py-2 text-sm font-medium rounded-l-md ${
                  dateRange === '7days'
                    ? 'bg-amber-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } border border-gray-300`}
              >
                7 Days
              </button>
              <button
                onClick={() => setDateRange('30days')}
                className={`px-4 py-2 text-sm font-medium ${
                  dateRange === '30days'
                    ? 'bg-amber-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } border-t border-b border-gray-300`}
              >
                30 Days
              </button>
              <button
                onClick={() => setDateRange('all')}
                className={`px-4 py-2 text-sm font-medium rounded-r-md ${
                  dateRange === 'all'
                    ? 'bg-amber-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } border border-gray-300`}
              >
                All Time
              </button>
            </div>
            
            <Button 
              onClick={handleExportData}
              className="flex items-center justify-center"
            >
              <Download size={16} className="mr-2" />
              Export Report
            </Button>
          </div>
        </div>
        
        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-lg shadow-sm p-5 border-l-4 border-amber-500"
          >
            <div className="flex justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Votes</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{analytics.totalVotes.toLocaleString()}</h3>
              </div>
              <div className="p-3 bg-amber-50 rounded-full">
                <ThumbsUp size={24} className="text-amber-500" />
              </div>
            </div>
            <div className="mt-2 text-sm text-green-600 flex items-center">
              <TrendingUp size={14} className="mr-1" />
              +{Math.floor(Math.random() * 10 + 5)}% from previous period
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-white rounded-lg shadow-sm p-5 border-l-4 border-blue-500"
          >
            <div className="flex justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Unique Voters</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{analytics.uniqueVoters.toLocaleString()}</h3>
              </div>
              <div className="p-3 bg-blue-50 rounded-full">
                <Users size={24} className="text-blue-500" />
              </div>
            </div>
            <div className="mt-2 text-sm text-green-600 flex items-center">
              <TrendingUp size={14} className="mr-1" />
              +{Math.floor(Math.random() * 8 + 3)}% from previous period
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="bg-white rounded-lg shadow-sm p-5 border-l-4 border-green-500"
          >
            <div className="flex justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Revenue</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">
                  ${analytics.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h3>
              </div>
              <div className="p-3 bg-green-50 rounded-full">
                <DollarSign size={24} className="text-green-500" />
              </div>
            </div>
            <div className="mt-2 text-sm text-green-600 flex items-center">
              <TrendingUp size={14} className="mr-1" />
              +{Math.floor(Math.random() * 12 + 8)}% from previous period
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="bg-white rounded-lg shadow-sm p-5 border-l-4 border-purple-500"
          >
            <div className="flex justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Engagement Rate</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{analytics.conversionRate}%</h3>
              </div>
              <div className="p-3 bg-purple-50 rounded-full">
                <Activity size={24} className="text-purple-500" />
              </div>
            </div>
            <div className="mt-2 text-sm text-green-600 flex items-center">
              <TrendingUp size={14} className="mr-1" />
              +{Math.floor(Math.random() * 6 + 2)}% from previous period
            </div>
          </motion.div>
        </div>
        
        {/* Additional Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="bg-white rounded-lg shadow-sm p-4"
          >
            <div className="flex items-center">
              <div className="p-2 bg-cyan-50 rounded-full mr-3">
                <Eye size={18} className="text-cyan-500" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">View-to-Vote Ratio</p>
                <h4 className="text-lg font-semibold text-gray-900">{analytics.viewToVoteRatio * 100}%</h4>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="bg-white rounded-lg shadow-sm p-4"
          >
            <div className="flex items-center">
              <div className="p-2 bg-orange-50 rounded-full mr-3">
                <Share2 size={18} className="text-orange-500" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">Social Shares</p>
                <h4 className="text-lg font-semibold text-gray-900">{analytics.socialShares.toLocaleString()}</h4>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            className="bg-white rounded-lg shadow-sm p-4"
          >
            <div className="flex items-center">
              <div className="p-2 bg-pink-50 rounded-full mr-3">
                <Users size={18} className="text-pink-500" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">Avg. Votes Per User</p>
                <h4 className="text-lg font-semibold text-gray-900">{analytics.averageVotesPerUser}</h4>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.7 }}
            className="bg-white rounded-lg shadow-sm p-4"
          >
            <div className="flex items-center">
              <div className="p-2 bg-indigo-50 rounded-full mr-3">
                <Clock size={18} className="text-indigo-500" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">Time Remaining</p>
                <h4 className="text-lg font-semibold text-gray-900">
                  {new Date(analytics.endDate) > new Date() 
                    ? `${Math.ceil((new Date(analytics.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days` 
                    : 'Ended'}
                </h4>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Main Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Voting Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-lg shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <Activity size={20} className="mr-2 text-amber-500" />
                Voting Trends
              </h2>
            </div>
            <ContestVotesChart />
          </motion.div>
          
          {/* Revenue Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-lg shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <DollarSign size={20} className="mr-2 text-amber-500" />
                Revenue Trends
              </h2>
            </div>
            <ContestRevenueChart />
          </motion.div>
        </div>
        
        {/* Contestant Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-lg shadow-sm p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <BarChart3 size={20} className="mr-2 text-amber-500" />
              Contestant Performance
            </h2>
          </div>
          <ContestantPerformanceTable />
        </motion.div>
        
        {/* Hourly Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-lg shadow-sm p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Clock size={20} className="mr-2 text-amber-500" />
              Hourly Voting Activity
            </h2>
            <div className="text-sm text-gray-500">
              Peak time: {analytics.peakVotingTimes.reduce((max: any, current: any) => 
                (max.votes > current.votes) ? max : current).hour}:00
            </div>
          </div>
          <ContestHourlyActivityChart />
        </motion.div>
        
        {/* Demographics, Devices, and Sentiment */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Demographics Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-lg shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <Users size={20} className="mr-2 text-amber-500" />
                Demographics
              </h2>
            </div>
            <ContestDemographicsChart />
          </motion.div>
          
          {/* Device Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white rounded-lg shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <PieChart size={20} className="mr-2 text-amber-500" />
                Device Distribution
              </h2>
            </div>
            <ContestDeviceChart />
          </motion.div>
          
          {/* Sentiment Analysis */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white rounded-lg shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <Activity size={20} className="mr-2 text-amber-500" />
                Sentiment Analysis
              </h2>
            </div>
            <ContestSentimentChart />
          </motion.div>
        </div>
        
        {/* Geo Distribution and Referral Sources */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Geo Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="bg-white rounded-lg shadow-sm p-6 lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <Map size={20} className="mr-2 text-amber-500" />
                Geographic Distribution
              </h2>
            </div>
            <ContestGeoMap />
          </motion.div>
          
          {/* Referral Sources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="bg-white rounded-lg shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <Share2 size={20} className="mr-2 text-amber-500" />
                Referral Sources
              </h2>
            </div>
            <ContestReferralSourcesChart />
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ContestAnalyticsPage;
