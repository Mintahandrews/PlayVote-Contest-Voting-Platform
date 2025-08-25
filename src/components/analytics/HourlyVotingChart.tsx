import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

interface HourlyVotingChartProps {
  data: { hour: number; votes: number }[];
}

const HourlyVotingChart = ({ data }: HourlyVotingChartProps) => {
  // Format hour for display
  const formatHour = (hour: number) => {
    if (hour === 0) return '12am';
    if (hour === 12) return '12pm';
    return hour < 12 ? `${hour}am` : `${hour - 12}pm`;
  };
  
  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-100">
          <p className="text-sm font-medium text-gray-900">{formatHour(label)}</p>
          <p className="text-sm text-amber-600">
            <span className="font-medium">{payload[0].value.toLocaleString()}</span> votes
          </p>
        </div>
      );
    }
    return null;
  };
  
  // Get bar color based on vote count
  const getBarColor = (votes: number) => {
    const maxVotes = Math.max(...data.map(item => item.votes));
    const intensity = Math.min(0.3 + (votes / maxVotes) * 0.7, 1);
    return `rgba(245, 158, 11, ${intensity})`;
  };

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis 
            dataKey="hour" 
            tickFormatter={formatHour}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={false}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f3f4f6' }} />
          <Bar 
            dataKey="votes" 
            radius={[4, 4, 0, 0]}
            barSize={16}
          >
            {data.map((entry, index) => (
              <Bar 
                key={`cell-${index}`} 
                dataKey="votes" 
                fill={getBarColor(entry.votes)} 
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      
      <div className="mt-2 text-center">
        <div className="inline-flex items-center">
          <div className="w-full h-2 bg-gradient-to-r from-amber-200 to-amber-500 rounded-full" style={{ width: '100px' }} />
          <span className="ml-2 text-xs text-gray-500">Peak voting hours</span>
        </div>
      </div>
    </div>
  );
};

export default HourlyVotingChart;
