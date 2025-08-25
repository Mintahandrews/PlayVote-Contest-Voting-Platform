import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { CategoryPerformance } from '../../data/analyticsData';

interface CategoryPerformanceChartProps {
  categories: CategoryPerformance[];
}

const CategoryPerformanceChart = ({ categories }: CategoryPerformanceChartProps) => {
  // Sort categories by average engagement
  const sortedCategories = [...categories].sort((a, b) => b.averageEngagement - a.averageEngagement);
  
  // Generate colors based on engagement rate
  const getBarColor = (engagement: number) => {
    if (engagement > 80) return '#f59e0b'; // amber-500
    if (engagement > 70) return '#fbbf24'; // amber-400
    if (engagement > 60) return '#fcd34d'; // amber-300
    return '#fde68a'; // amber-200
  };
  
  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-100">
          <p className="text-sm font-medium text-gray-900">{label}</p>
          <p className="text-sm text-amber-600">
            <span className="font-medium">{data.averageEngagement}%</span> engagement
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {data.contestCount} contests • {data.totalVotes.toLocaleString()} votes
          </p>
          <p className="text-xs text-green-600 mt-1 flex items-center">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-1"></span>
            {data.growth}% growth
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={sortedCategories}
          layout="vertical"
          margin={{ top: 10, right: 10, left: 80, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f0f0f0" />
          <XAxis 
            type="number" 
            domain={[0, 100]}
            tickFormatter={(value) => `${value}%`}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={false}
          />
          <YAxis 
            dataKey="category" 
            type="category"
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
            width={70}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f3f4f6' }} />
          <Bar 
            dataKey="averageEngagement" 
            radius={[0, 4, 4, 0]}
            barSize={20}
          >
            {sortedCategories.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.averageEngagement)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryPerformanceChart;
