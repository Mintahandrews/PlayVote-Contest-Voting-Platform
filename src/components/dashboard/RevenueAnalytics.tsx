// useState import removed as it's no longer needed
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, DollarSign } from 'lucide-react';

interface RevenueAnalyticsProps {
  timeRange: 'day' | 'week' | 'month' | 'year';
}

const RevenueAnalytics = ({ timeRange }: RevenueAnalyticsProps) => {
  // Removed unused activeIndex state
  
  // Generate mock data based on time range
  const generateData = () => {
    if (timeRange === 'day') {
      return Array.from({ length: 24 }, (_, i) => ({
        name: `${i}:00`,
        revenue: Math.floor(Math.random() * 100) + 20,
      }));
    } else if (timeRange === 'week') {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      return days.map(day => ({
        name: day,
        revenue: Math.floor(Math.random() * 500) + 100,
      }));
    } else if (timeRange === 'month') {
      return Array.from({ length: 30 }, (_, i) => ({
        name: `${i + 1}`,
        revenue: Math.floor(Math.random() * 300) + 50,
      }));
    } else {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return months.map(month => ({
        name: month,
        revenue: Math.floor(Math.random() * 5000) + 1000,
      }));
    }
  };
  
  const data = generateData();
  
  // Calculate total revenue
  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
  
  // Format title based on time range
  const getTimeRangeTitle = () => {
    if (timeRange === 'day') return 'Today';
    if (timeRange === 'week') return 'This Week';
    if (timeRange === 'month') return 'This Month';
    return 'This Year';
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="p-5 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-900">Revenue Analytics</h2>
          <div className="flex items-center text-sm text-green-600">
            <ArrowUpRight size={16} className="mr-1" />
            <span>+12.5%</span>
          </div>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center mb-4">
          <div className="p-3 bg-green-50 rounded-full">
            <DollarSign size={24} className="text-green-500" />
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-500">{getTimeRangeTitle()} Revenue</p>
            <h3 className="text-2xl font-bold text-gray-900">${totalRevenue.toLocaleString()}</h3>
          </div>
        </div>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
              // Mouse events removed as they were using removed state
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#6B7280' }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#6B7280' }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(229, 231, 235, 0.4)' }} 
                contentStyle={{ 
                  borderRadius: '0.5rem', 
                  border: 'none', 
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                  padding: '0.75rem'
                }}
                formatter={(value) => [`$${value}`, 'Revenue']}
              />
              <Bar 
                dataKey="revenue" 
                fill="#3B82F6" 
                radius={[4, 4, 0, 0]}
                animationDuration={1500}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RevenueAnalytics;
