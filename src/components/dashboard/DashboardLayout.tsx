import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Bell, 
  ChevronDown, 
  CircleHelp, 
  LogOut, 
  Menu, 
  Plus, 
  Search, 
  Settings, 
  Trophy, 
  Users, 
  X, 
  Medal, 
  Award, 
  TrendingUp 
} from 'lucide-react';
import Logo from '../ui/Logo';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  
  const navItems = [
    { name: 'New Contest', icon: <Plus size={20} />, path: '/dashboard/new-contest' },
    { name: 'Dashboard', icon: <BarChart3 size={20} />, path: '/dashboard' },
    { name: 'Active Contests', icon: <Trophy size={20} />, path: '/dashboard/contests' },
    { name: 'Past Contests', icon: <Medal size={20} />, path: '/dashboard/past-contests' },
    { name: 'Fans & Voters', icon: <Users size={20} />, path: '/dashboard/fans' },
    { name: 'Analytics', icon: <TrendingUp size={20} />, path: '/dashboard/analytics' },
    { name: 'Leaderboards', icon: <Award size={20} />, path: '/dashboard/leaderboards' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/dashboard/settings' },
    { name: 'Help', icon: <CircleHelp size={20} />, path: '/dashboard/help' },
  ];
  
  const notifications = [
    { id: 1, title: 'New votes', message: '245 new votes on "Play of the Week"', time: '5 minutes ago' },
    { id: 2, title: 'Contest ending', message: '"Championship Highlights" contest ends in 2 hours', time: '1 hour ago' },
    { id: 3, title: 'Revenue milestone', message: 'You reached $1,000 in contest revenue!', time: '3 hours ago' },
    { id: 4, title: 'New engagement', message: '18 new comments on your latest contest', time: '6 hours ago' },
    { id: 5, title: 'Category trending', message: 'Basketball category seeing 35% more engagement', time: '12 hours ago' },
  ];

  return (
    <div className="h-screen flex overflow-hidden bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Desktop sidebar - always visible on large screens */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64 border-r border-gray-200 bg-white shadow-md">
          <div className="flex flex-col h-0 flex-1">
            <div className="flex items-center h-16 flex-shrink-0 px-4 border-b border-gray-200">
              <Logo size="md" variant="dark" />
            </div>
            <div className="flex-1 flex flex-col overflow-y-auto">
              <nav className="flex-1 px-2 py-4 space-y-1">
                {/* New Contest button with special styling */}
                <Link
                  key="new-contest"
                  to="/dashboard/new-contest"
                  className={`group flex items-center px-3 py-3 text-sm font-medium rounded-lg mb-4 transition-all duration-200 ${location.pathname === '/dashboard/new-contest' 
                    ? 'bg-primary-600 text-white shadow-md' 
                    : 'bg-primary-50 text-primary-600 hover:bg-primary-100 hover:shadow-sm'}`}
                >
                  <div className="mr-3 text-white">
                    <Plus size={20} />
                  </div>
                  New Contest
                </Link>

                {/* Other navigation items */}
                {navItems.filter(item => item.name !== 'New Contest').map((item) => {
                  const isActive = location.pathname === item.path || 
                    (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
                  
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                        isActive
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600'
                      }`}
                    >
                      <div className={`mr-3 ${isActive ? 'text-primary-600' : 'text-gray-500 group-hover:text-primary-500'}`}>
                        {item.icon}
                      </div>
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile sidebar - toggleable */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-full sm:max-w-sm md:w-64 flex flex-col bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:hidden ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-16 flex-shrink-0 px-4 border-b border-gray-200">
          <Logo size="md" variant="dark" />
          <button
            className="ml-auto h-10 w-10 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none"
            onClick={() => setSidebarOpen(false)}
          >
            <span className="sr-only">Close sidebar</span>
            <X size={24} />
          </button>
        </div>
        <div className="flex-1 h-0 overflow-y-auto">
          <nav className="px-2 py-4 space-y-1">
            {/* Mobile New Contest button */}
            <Link
              to="/dashboard/new-contest"
              className={`group flex items-center px-3 py-3 text-sm font-medium rounded-lg mb-4 transition-all duration-200 ${location.pathname === '/dashboard/new-contest' 
                ? 'bg-primary-600 text-white shadow-md' 
                : 'bg-primary-50 text-primary-600 hover:bg-primary-100 hover:shadow-sm'}`}
              onClick={() => setSidebarOpen(false)}
            >
              <div className="mr-3 text-white">
                <Plus size={20} />
              </div>
              New Contest
            </Link>

            {/* Other navigation items */}
            {navItems.filter(item => item.name !== 'New Contest').map((item) => {
              const isActive = location.pathname === item.path || 
                (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
              
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600'
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <div className={`mr-4 ${isActive ? 'text-primary-600' : 'text-gray-500 group-hover:text-primary-500'}`}>
                    {item.icon}
                  </div>
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
      
      {/* Main content */}
      <div className="flex flex-col flex-1 min-h-screen bg-gray-50">
        {/* Top navigation */}
        <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-white shadow">
          <button
            type="button"
            className="px-4 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <Menu size={24} />
          </button>
          <div className="flex-1 px-4 flex justify-between">
            <div className="flex-1 flex">
              <div className="w-full flex md:ml-0">
                <label htmlFor="search-field" className="sr-only">
                  Search
                </label>
                <div className="relative w-full text-gray-400 focus-within:text-primary-600">
                  <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none pl-3">
                    <Search size={18} className="text-gray-400" />
                  </div>
                  <input
                    id="search-field"
                    className="block w-full h-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all duration-200"
                    placeholder="Search..."
                    type="search"
                  />
                </div>
              </div>
            </div>
            <div className="ml-4 flex items-center md:ml-6">
              {/* Notification dropdown */}
              <div className="relative">
                <button
                  className="p-2 text-gray-500 rounded-full hover:bg-primary-50 hover:text-primary-600 focus:outline-none transition-all duration-200"
                  onClick={() => {
                    setNotificationsOpen(!notificationsOpen);
                    if (profileMenuOpen) setProfileMenuOpen(false);
                  }}
                >
                  <span className="sr-only">View notifications</span>
                  <Bell size={20} />
                </button>
                
                {notificationsOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-80 rounded-lg shadow-dropdown bg-white ring-1 ring-gray-200 focus:outline-none animate-fade-in z-50">
                    <div className="py-1">
                      <div className="px-4 py-3 border-b border-gray-200">
                        <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className="px-4 py-3 hover:bg-primary-50 transition-colors duration-150 border-b border-gray-100 last:border-b-0"
                          >
                            <div className="flex items-start">
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                                <p className="text-sm text-gray-500">{notification.message}</p>
                                <p className="mt-1 text-xs text-gray-400">{notification.time}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="px-4 py-2 border-t border-gray-200">
                        <Link
                          to="/dashboard/notifications"
                          className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors duration-150"
                          onClick={() => setNotificationsOpen(false)}
                        >
                          View all notifications
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile dropdown */}
              <div className="ml-3 relative">
                <div>
                  <button
                    className="max-w-xs flex items-center text-sm rounded-full focus:outline-none transition-all duration-200"
                    onClick={() => {
                      setProfileMenuOpen(!profileMenuOpen);
                      if (notificationsOpen) setNotificationsOpen(false);
                    }}
                  >
                    <span className="sr-only">Open user menu</span>
                    <div className="h-9 w-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-medium border-2 border-white shadow-sm hover:shadow transition-all duration-200">
                      JD
                    </div>
                  </button>
                </div>
                
                {profileMenuOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-lg shadow-dropdown bg-white ring-1 ring-gray-200 focus:outline-none animate-fade-in z-50">
                    <div className="py-1">
                      <Link
                        to="/dashboard/profile"
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors duration-150"
                        onClick={() => setProfileMenuOpen(false)}
                      >
                        Your Profile
                      </Link>
                      <Link
                        to="/dashboard/settings"
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors duration-150"
                        onClick={() => setProfileMenuOpen(false)}
                      >
                        Settings
                      </Link>
                      <Link
                        to="/login"
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors duration-150"
                        onClick={() => setProfileMenuOpen(false)}
                      >
                        <div className="flex items-center">
                          <LogOut size={16} className="mr-2" />
                          Sign out
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="py-8 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
