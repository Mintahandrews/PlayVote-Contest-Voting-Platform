import { Link, useLocation } from 'react-router-dom';
import { BarChart2, PieChart, TrendingUp, ChevronRight } from 'lucide-react';

interface NavigationItem {
  title: string;
  path: string;
  icon: React.ReactNode;
}

const AnalyticsNavigation = () => {
  const location = useLocation();
  
  const navigationItems: NavigationItem[] = [
    {
      title: 'Dashboard',
      path: '/dashboard/analytics',
      icon: <BarChart2 size={18} />
    },
    {
      title: 'Contests',
      path: '/dashboard/analytics/contests',
      icon: <TrendingUp size={18} />
    },
    {
      title: 'User Demographics',
      path: '/dashboard/analytics/demographics',
      icon: <PieChart size={18} />
    }
  ];
  
  // Check if current path is active
  const isActive = (path: string) => {
    if (path === '/dashboard/analytics' && location.pathname === '/dashboard/analytics') {
      return true;
    }
    if (path !== '/dashboard/analytics' && location.pathname.startsWith(path)) {
      return true;
    }
    return false;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-6">
      <div className="flex overflow-x-auto">
        {navigationItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center px-4 py-3 whitespace-nowrap transition-colors ${
              isActive(item.path)
                ? 'text-amber-600 border-b-2 border-amber-500 font-medium'
                : 'text-gray-600 hover:text-amber-600 hover:bg-amber-50'
            }`}
          >
            <span className="mr-2">{item.icon}</span>
            {item.title}
          </Link>
        ))}
      </div>
      
      {location.pathname.includes('/contests/') && (
        <div className="px-4 py-2 bg-gray-50 flex items-center text-sm text-gray-500">
          <Link to="/dashboard/analytics/contests" className="hover:text-amber-600">
            All Contests
          </Link>
          <ChevronRight size={14} className="mx-1" />
          <span className="text-gray-700 font-medium">Contest Details</span>
        </div>
      )}
    </div>
  );
};

export default AnalyticsNavigation;
