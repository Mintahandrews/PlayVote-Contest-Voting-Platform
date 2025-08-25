import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Download, Filter, TrendingUp, BarChart3, PieChart, Map, Users, DollarSign, Activity } from 'lucide-react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { platformAnalytics } from '../../data/analyticsData';
import OverviewMetrics from '../../components/analytics/OverviewMetrics';
import VotingTrendsChart from '../../components/analytics/VotingTrendsChart';
import RevenueTrendsChart from '../../components/analytics/RevenueTrendsChart';
import TopContestsTable from '../../components/analytics/TopContestsTable';
import CategoryPerformanceChart from '../../components/analytics/CategoryPerformanceChart';
import DemographicsChart from '../../components/analytics/DemographicsChart';
import GeoDistributionMap from '../../components/analytics/GeoDistributionMap';
import DeviceDistributionChart from '../../components/analytics/DeviceDistributionChart';
import Button from '../../components/ui/Button';

const AnalyticsDashboardPage = () => {
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month' | 'year'>('month');
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate data loading
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  }, [timeRange]);
  
  const handleExportData = () => {
    // In a real app, this would generate and download a CSV/Excel file
    alert('Analytics data export started. Your file will be ready for download shortly.');
  };
  
  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <TrendingUp className="mr-2 text-amber-500" />
              Analytics Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Comprehensive insights and performance metrics for your contests
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
            <div className="flex rounded-md shadow-sm">
              <button
                onClick={() => setTimeRange('day')}
                className={`px-4 py-2 text-sm font-medium rounded-l-md ${
                  timeRange === 'day'
                    ? 'bg-amber-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } border border-gray-300`}
              >
                Day
              </button>
              <button
                onClick={() => setTimeRange('week')}
                className={`px-4 py-2 text-sm font-medium ${
                  timeRange === 'week'
                    ? 'bg-amber-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } border-t border-b border-gray-300`}
              >
                Week
              </button>
              <button
                onClick={() => setTimeRange('month')}
                className={`px-4 py-2 text-sm font-medium ${
                  timeRange === 'month'
                    ? 'bg-amber-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } border-t border-b border-gray-300`}
              >
                Month
              </button>
              <button
                onClick={() => setTimeRange('year')}
                className={`px-4 py-2 text-sm font-medium rounded-r-md ${
                  timeRange === 'year'
                    ? 'bg-amber-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } border border-gray-300`}
              >
                Year
              </button>
            </div>
            
            <Button 
              onClick={handleExportData}
              className="flex items-center justify-center"
            >
              <Download size={16} className="mr-2" />
              Export Data
            </Button>
          </div>
        </div>
        
        {isLoading ? (
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Overview Metrics */}
            <OverviewMetrics timeRange={timeRange} />
            
            {/* Main Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                  <div className="text-sm text-gray-500">
                    <Calendar size={14} className="inline mr-1" />
                    Last 30 days
                  </div>
                </div>
                <VotingTrendsChart data={platformAnalytics.platformVotes} />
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
                  <div className="text-sm text-gray-500">
                    <Calendar size={14} className="inline mr-1" />
                    Last 30 days
                  </div>
                </div>
                <RevenueTrendsChart data={platformAnalytics.platformRevenue} />
              </motion.div>
            </div>
            
            {/* Top Contests Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-lg shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <BarChart3 size={20} className="mr-2 text-amber-500" />
                  Top Performing Contests
                </h2>
                <Button variant="outline" size="sm">
                  <Filter size={14} className="mr-1" />
                  Filter
                </Button>
              </div>
              <TopContestsTable contests={platformAnalytics.topContests} />
            </motion.div>
            
            {/* Category Performance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-lg shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <PieChart size={20} className="mr-2 text-amber-500" />
                  Category Performance
                </h2>
                <div className="text-sm text-gray-500">
                  <TrendingUp size={14} className="inline mr-1" />
                  By engagement rate
                </div>
              </div>
              <CategoryPerformanceChart categories={platformAnalytics.trendingCategories} />
            </motion.div>
            
            {/* Demographics and Distribution Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
                <DemographicsChart />
              </motion.div>
              
              {/* Geo Distribution */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-white rounded-lg shadow-sm p-6 lg:col-span-2"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Map size={20} className="mr-2 text-amber-500" />
                    Geographic Distribution
                  </h2>
                </div>
                <GeoDistributionMap />
              </motion.div>
            </div>
            
            {/* Device Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-white rounded-lg shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <PieChart size={20} className="mr-2 text-amber-500" />
                  Device Distribution
                </h2>
              </div>
              <DeviceDistributionChart />
            </motion.div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsDashboardPage;
