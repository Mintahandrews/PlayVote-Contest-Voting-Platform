import { Link } from 'react-router-dom';
import { BarChartHorizontalBig, Download, CirclePlus, Upload, Users } from 'lucide-react';

const QuickActions = () => {
  const actions = [
    {
      title: 'Create Contest',
      description: 'Set up a new voting competition',
      icon: <CirclePlus size={24} className="text-blue-500" />,
      link: '/dashboard/new-contest',
      color: 'bg-blue-50',
    },
    {
      title: 'Upload Media',
      description: 'Add videos or photos for contests',
      icon: <Upload size={24} className="text-green-500" />,
      link: '/dashboard/media',
      color: 'bg-green-50',
    },
    {
      title: 'View Analytics',
      description: 'See detailed performance metrics',
      icon: <BarChartHorizontalBig size={24} className="text-amber-500" />,
      link: '/dashboard/analytics',
      color: 'bg-amber-50',
    },
    {
      title: 'Manage Fans',
      description: 'View and engage with your audience',
      icon: <Users size={24} className="text-purple-500" />,
      link: '/dashboard/fans',
      color: 'bg-purple-50',
    },
    {
      title: 'Export Data',
      description: 'Download reports and analytics',
      icon: <Download size={24} className="text-indigo-500" />,
      link: '/dashboard/export',
      color: 'bg-indigo-50',
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="p-5 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
      </div>
      
      <div className="p-2">
        {actions.map((action, index) => (
          <Link
            key={index}
            to={action.link}
            className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <div className={`p-3 rounded-full ${action.color}`}>
              {action.icon}
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-gray-900">{action.title}</h3>
              <p className="text-xs text-gray-500">{action.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
