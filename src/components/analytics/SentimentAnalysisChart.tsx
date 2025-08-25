import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip } from 'recharts';
import { Smile, Meh, Frown } from 'lucide-react';

interface SentimentAnalysisChartProps {
  data: { sentiment: string; count: number; percentage: number }[];
}

const SentimentAnalysisChart = ({ data }: SentimentAnalysisChartProps) => {
  // Colors for different sentiment types
  const COLORS = {
    positive: '#10b981', // green-500
    neutral: '#3b82f6',  // blue-500
    negative: '#ef4444'  // red-500
  };
  
  // Get sentiment icon
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <Smile size={16} className="text-green-500" />;
      case 'neutral':
        return <Meh size={16} className="text-blue-500" />;
      case 'negative':
        return <Frown size={16} className="text-red-500" />;
      default:
        return null;
    }
  };
  
  // Format sentiment label
  const formatSentiment = (sentiment: string) => {
    return sentiment.charAt(0).toUpperCase() + sentiment.slice(1);
  };
  
  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const color = COLORS[data.sentiment as keyof typeof COLORS];
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-100">
          <div className="flex items-center">
            {getSentimentIcon(data.sentiment)}
            <p className="text-sm font-medium text-gray-900 ml-1">
              {formatSentiment(data.sentiment)}
            </p>
          </div>
          <p className="text-sm mt-1" style={{ color }}>
            <span className="font-medium">{data.percentage}%</span> ({data.count} responses)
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
      <ul className="flex flex-wrap justify-center gap-6 mt-4">
        {payload.map((entry: any, index: number) => (
          <li key={`item-${index}`} className="flex items-center">
            {getSentimentIcon(entry.payload.sentiment)}
            <span className="text-sm text-gray-700 ml-1">
              {formatSentiment(entry.payload.sentiment)}: {entry.payload.percentage}%
            </span>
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
            dataKey="count"
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={COLORS[entry.sentiment as keyof typeof COLORS]} 
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={renderLegend} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SentimentAnalysisChart;
