import { ResponsiveContainer, ComposedChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';

const GeoDistributionMap = () => {
  // Mock geo distribution data
  const data = [
    { region: 'North America', count: 4250, color: '#f59e0b' },
    { region: 'Europe', count: 2830, color: '#3b82f6' },
    { region: 'Asia', count: 1950, color: '#10b981' },
    { region: 'South America', count: 980, color: '#8b5cf6' },
    { region: 'Africa', count: 650, color: '#ec4899' },
    { region: 'Oceania', count: 420, color: '#06b6d4' }
  ];
  
  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-100">
          <p className="text-sm font-medium text-gray-900">{payload[0].payload.region}</p>
          <p className="text-sm" style={{ color: payload[0].payload.color }}>
            <span className="font-medium">{payload[0].value.toLocaleString()}</span> votes
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {((payload[0].value / data.reduce((sum, item) => sum + item.count, 0)) * 100).toFixed(1)}% of total
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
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
            dataKey="region" 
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
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </ComposedChart>
      </ResponsiveContainer>
      
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {data.map((entry, index) => (
          <div key={`legend-${index}`} className="flex items-center">
            <div 
              className="w-3 h-3 rounded-full mr-2" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs text-gray-600">{entry.region}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GeoDistributionMap;
