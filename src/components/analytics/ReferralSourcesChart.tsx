import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';

interface ReferralSourcesChartProps {
  data: { source: string; count: number; percentage: number }[];
}

const ReferralSourcesChart = ({ data }: ReferralSourcesChartProps) => {
  // Sort data by count (descending)
  const sortedData = [...data].sort((a, b) => b.count - a.count);
  
  // Generate colors based on position
  const getBarColor = (index: number) => {
    const colors = [
      '#f59e0b', // amber-500
      '#fbbf24', // amber-400
      '#fcd34d', // amber-300
      '#fde68a', // amber-200
      '#d1d5db', // gray-300
      '#e5e7eb', // gray-200
    ];
    
    return colors[Math.min(index, colors.length - 1)];
  };
  
  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-100">
          <p className="text-sm font-medium text-gray-900">{data.source}</p>
          <p className="text-sm text-amber-600">
            <span className="font-medium">{data.count.toLocaleString()}</span> visitors
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {data.percentage}% of total traffic
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={sortedData}
          layout="vertical"
          margin={{ top: 10, right: 10, left: 100, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f0f0f0" />
          <XAxis 
            type="number"
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={false}
          />
          <YAxis 
            dataKey="source" 
            type="category"
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
            width={90}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f3f4f6' }} />
          <Bar 
            dataKey="count" 
            radius={[0, 4, 4, 0]}
            barSize={20}
          >
            {sortedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(index)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ReferralSourcesChart;
