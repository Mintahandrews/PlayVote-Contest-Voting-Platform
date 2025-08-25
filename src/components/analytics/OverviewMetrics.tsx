import { motion } from 'framer-motion';
import { Trophy, Users, DollarSign, Activity, Eye, ThumbsUp, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react';
import { platformAnalytics } from '../../data/analyticsData';

interface OverviewMetricsProps {
  timeRange: 'day' | 'week' | 'month' | 'year';
}

const OverviewMetrics = ({ timeRange }: OverviewMetricsProps) => {
  // Adjust metrics based on time range
  const getMultiplier = () => {
    switch (timeRange) {
      case 'day': return 1/30;
      case 'week': return 7/30;
      case 'year': return 12;
      default: return 1; // month
    }
  };
  
  const multiplier = getMultiplier();
  
  const metrics = [
    {
      title: 'Total Votes',
      value: Math.floor(platformAnalytics.totalVotes * multiplier).toLocaleString(),
      change: '+15%',
      changeType: 'increase',
      icon: <ThumbsUp size={24} className="text-amber-500" />,
      color: 'bg-amber-50',
    },
    {
      title: 'Active Contests',
      value: Math.floor(platformAnalytics.totalActiveContests * (multiplier > 1 ? 1 : multiplier)).toLocaleString(),
      change: '+3',
      changeType: 'increase',
      icon: <Trophy size={24} className="text-blue-500" />,
      color: 'bg-blue-50',
    },
    {
      title: 'Unique Voters',
      value: Math.floor(platformAnalytics.totalUsers * multiplier * 0.7).toLocaleString(),
      change: '+8%',
      changeType: 'increase',
      icon: <Users size={24} className="text-indigo-500" />,
      color: 'bg-indigo-50',
    },
    {
      title: 'Revenue',
      value: `$${Math.floor(platformAnalytics.totalRevenue * multiplier).toLocaleString()}`,
      change: '+12%',
      changeType: 'increase',
      icon: <DollarSign size={24} className="text-green-500" />,
      color: 'bg-green-50',
    },
    {
      title: 'Engagement Rate',
      value: `${Math.floor(68 + (multiplier * 5))}%`,
      change: '+5%',
      changeType: 'increase',
      icon: <Activity size={24} className="text-purple-500" />,
      color: 'bg-purple-50',
    },
    {
      title: 'Total Views',
      value: Math.floor(platformAnalytics.totalVotes * 3 * multiplier).toLocaleString(),
      change: '+23%',
      changeType: 'increase',
      icon: <Eye size={24} className="text-cyan-500" />,
      color: 'bg-cyan-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {metrics.map((metric, index) => (
        <motion.div
          key={metric.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className={`${metric.color} p-6 rounded-lg shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md`}
        >
          <div className="flex items-center">
            <div className={`p-3 rounded-full ${metric.color}`}>
              {metric.icon}
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">{metric.title}</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</h3>
              <div className="flex items-center mt-1">
                {metric.changeType === 'increase' ? (
                  <ArrowUp size={14} className="text-green-500" />
                ) : metric.changeType === 'decrease' ? (
                  <ArrowDown size={14} className="text-red-500" />
                ) : (
                  <TrendingUp size={14} className="text-gray-400" />
                )}
                <span 
                  className={`text-xs font-medium ml-1 ${
                    metric.changeType === 'increase' 
                      ? 'text-green-500' 
                      : metric.changeType === 'decrease' 
                      ? 'text-red-500' 
                      : 'text-gray-500'
                  }`}
                >
                  {metric.change}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default OverviewMetrics;
