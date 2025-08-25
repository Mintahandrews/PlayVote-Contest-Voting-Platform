import { ArrowDown, ArrowUp, BarChart3, DollarSign, Trophy, Users, Activity, Clock, Medal, MessageSquare, ThumbsUp, Eye } from 'lucide-react';

interface DashboardOverviewProps {
  timeRange: 'day' | 'week' | 'month' | 'year';
}

const DashboardOverview = ({ timeRange }: DashboardOverviewProps) => {
  // Mock data with different values based on time range
  const getStats = () => {
    const multiplier = timeRange === 'day' ? 1 : 
                      timeRange === 'week' ? 7 : 
                      timeRange === 'month' ? 30 : 365;
    
    return [
      {
        title: 'Active Contests',
        value: Math.floor(5 + (multiplier / 30)),
        change: '+2',
        changeType: 'increase',
        icon: <Trophy size={24} className="text-primary-500" />,
        color: 'bg-primary-50',
        borderColor: 'border-primary-100',
      },
      {
        title: 'Ending Soon',
        value: Math.floor(2 + (multiplier / 60)),
        change: '24h',
        changeType: 'neutral',
        icon: <Clock size={24} className="text-danger-500" />,
        color: 'bg-danger-50',
        borderColor: 'border-danger-100',
      },
      {
        title: 'Total Votes',
        value: (12345 * multiplier).toLocaleString(),
        change: '+15%',
        changeType: 'increase',
        icon: <ThumbsUp size={24} className="text-secondary-500" />,
        color: 'bg-secondary-50',
        borderColor: 'border-secondary-100',
      },
      {
        title: 'Unique Voters',
        value: (2154 * multiplier).toLocaleString(),
        change: '+8%',
        changeType: 'increase',
        icon: <Users size={24} className="text-accent-500" />,
        color: 'bg-accent-50',
        borderColor: 'border-accent-100',
      },
      {
        title: 'Revenue Generated',
        value: `$${(2345.67 * multiplier).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        change: '+12%',
        changeType: 'increase',
        icon: <DollarSign size={24} className="text-success-500" />,
        color: 'bg-success-50',
        borderColor: 'border-success-100',
      },
      {
        title: 'Engagement Rate',
        value: `${68 + (multiplier % 10)}%`,
        change: '+5%',
        changeType: 'increase',
        icon: <Activity size={24} className="text-accent-600" />,
        color: 'bg-accent-50',
        borderColor: 'border-accent-100',
      },
      {
        title: 'Total Views',
        value: (45678 * multiplier).toLocaleString(),
        change: '+23%',
        changeType: 'increase',
        icon: <Eye size={24} className="text-secondary-600" />,
        color: 'bg-secondary-50',
        borderColor: 'border-secondary-100',
      },
      {
        title: 'Comments',
        value: (1876 * multiplier).toLocaleString(),
        change: '+7%',
        changeType: 'increase',
        icon: <MessageSquare size={24} className="text-primary-600" />,
        color: 'bg-primary-50',
        borderColor: 'border-primary-100',
      },
    ];
  };

  const stats = getStats();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`${stat.color} rounded-xl shadow-card hover:shadow-card-hover ${stat.borderColor} border transition-all duration-300 overflow-hidden`}
        >
          <div className="p-6">
            <div className="flex items-center">
              <div className={`p-3 rounded-full ${stat.color} shadow-sm`}>
                {stat.icon}
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
                <div className="flex items-center mt-1">
                  {stat.changeType !== 'neutral' ? (
                    <div
                      className={`flex items-center text-sm ${
                        stat.changeType === 'increase' ? 'text-success-600' : 'text-danger-600'
                      }`}
                    >
                      {stat.changeType === 'increase' ? (
                        <ArrowUp size={14} className="mr-1" />
                      ) : (
                        <ArrowDown size={14} className="mr-1" />
                      )}
                      <span>{stat.change}</span>
                    </div>
                  ) : (
                    <div className="flex items-center text-sm text-warning-600">
                      <Clock size={14} className="mr-1" />
                      <span>{stat.change}</span>
                    </div>
                  )}
                  <span className="text-xs text-gray-500 ml-2">
                    {timeRange === 'day' ? 'vs yesterday' : 
                     timeRange === 'week' ? 'vs last week' : 
                     timeRange === 'month' ? 'vs last month' : 'vs last year'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardOverview;
