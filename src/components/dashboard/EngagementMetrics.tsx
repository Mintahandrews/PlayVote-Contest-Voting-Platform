import { PieChart, Pie, Cell, Legend, ResponsiveContainer, Tooltip } from 'recharts';
import { Users } from 'lucide-react';

interface EngagementMetricsProps {
  timeRange: 'day' | 'week' | 'month' | 'year';
}

const EngagementMetrics = ({ timeRange }: EngagementMetricsProps) => {
  // Mock data with different values based on time range
  const getData = () => {
    const multiplier = timeRange === 'day' ? 1 : 
                      timeRange === 'week' ? 7 : 
                      timeRange === 'month' ? 30 : 365;
    
    return [
      { name: 'Direct Votes', value: 4000 * multiplier },
      { name: 'Social Shares', value: 2400 * multiplier },
      { name: 'Comments', value: 1200 * multiplier },
      { name: 'Video Views', value: 8000 * multiplier },
    ];
  };
  
  const data = getData();
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'];
  
  // Calculate total engagement
  const totalEngagement = data.reduce((sum, item) => sum + item.value, 0);
  
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="p-5 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Fan Engagement</h2>
      </div>
      
      <div className="p-5">
        <div className="flex items-center mb-4">
          <div className="p-3 bg-indigo-50 rounded-full">
            <Users size={24} className="text-indigo-500" />
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-500">Total Engagement</p>
            <h3 className="text-2xl font-bold text-gray-900">{totalEngagement.toLocaleString()}</h3>
          </div>
        </div>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                animationDuration={1500}
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [value.toLocaleString(), 'Interactions']}
                contentStyle={{
                  borderRadius: '0.5rem',
                  border: 'none',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                  padding: '0.75rem'
                }}
              />
              <Legend 
                layout="horizontal" 
                verticalAlign="bottom" 
                align="center"
                wrapperStyle={{ fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default EngagementMetrics;
