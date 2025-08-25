import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip } from 'recharts';

const DemographicsChart = () => {
  // Mock demographic data
  const data = [
    { name: '18-24', value: 28, color: '#f59e0b' }, // amber-500
    { name: '25-34', value: 35, color: '#3b82f6' }, // blue-500
    { name: '35-44', value: 22, color: '#10b981' }, // green-500
    { name: '45-54', value: 10, color: '#8b5cf6' }, // purple-500
    { name: '55+', value: 5, color: '#ec4899' },    // pink-500
  ];
  
  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-100">
          <p className="text-sm font-medium text-gray-900">Age {payload[0].name}</p>
          <p className="text-sm" style={{ color: payload[0].payload.color }}>
            <span className="font-medium">{payload[0].value}%</span> of voters
          </p>
        </div>
      );
    }
    return null;
  };
  
  // Custom legend
  const renderLegend = (props: any) => {
    const { payload } = props;
    
    return (
      <ul className="flex flex-wrap justify-center gap-4 mt-4">
        {payload.map((entry: any, index: number) => (
          <li key={`item-${index}`} className="flex items-center">
            <div 
              className="w-3 h-3 rounded-full mr-2" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs text-gray-600">{entry.value}: {entry.payload.value}%</span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={renderLegend} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DemographicsChart;
