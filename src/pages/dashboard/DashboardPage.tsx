import { useState } from 'react';
import DashboardOverview from '../../components/dashboard/DashboardOverview';
import ActiveContests from '../../components/dashboard/ActiveContests';
import RevenueAnalytics from '../../components/dashboard/RevenueAnalytics';
import EngagementMetrics from '../../components/dashboard/EngagementMetrics';
import QuickActions from '../../components/dashboard/QuickActions';
import RecentActivity from '../../components/dashboard/RecentActivity';

const DashboardPage = () => {
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month' | 'year'>('week');
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        
        <div className="flex items-center space-x-2">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="bg-white border border-gray-300 text-gray-700 text-sm rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="day">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>
      
      <DashboardOverview timeRange={timeRange} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActiveContests />
        </div>
        <div className="lg:col-span-1">
          <QuickActions />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueAnalytics timeRange={timeRange} />
        <EngagementMetrics timeRange={timeRange} />
      </div>
      
      <RecentActivity />
    </div>
  );
};

export default DashboardPage;
