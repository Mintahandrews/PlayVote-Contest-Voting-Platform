import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleAlert, BarChart4, Check, ChevronRight, Clock, Pencil, Eye, Ellipsis, Trash2, Trophy, MessageSquare, DollarSign } from 'lucide-react';

const contestsData = [
  {
    id: 1,
    title: 'Championship Highlights',
    thumbnail: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=300&auto=format&fit=crop&q=80',
    status: 'active',
    votes: 8423,
    endDate: '2025-07-15',
    contestants: 12,
    progress: 65,
    category: 'Basketball',
    views: 15240,
    comments: 342,
    revenue: '$1,245.00',
    engagementRate: '78%'
  },
  {
    id: 2,
    title: 'Play of the Week',
    thumbnail: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=300&auto=format&fit=crop&q=80',
    status: 'active',
    votes: 5187,
    endDate: '2025-07-10',
    contestants: 8,
    progress: 80,
    category: 'Football',
    views: 9876,
    comments: 187,
    revenue: '$876.50',
    engagementRate: '82%'
  },
  {
    id: 3,
    title: 'MVP Nominations',
    thumbnail: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=300&auto=format&fit=crop&q=80',
    status: 'draft',
    votes: 0,
    endDate: 'Not started',
    contestants: 5,
    progress: 0,
    category: 'Baseball',
    views: 0,
    comments: 0,
    revenue: '$0.00',
    engagementRate: '0%'
  },
  {
    id: 4,
    title: 'All-Star Moments',
    thumbnail: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=300&auto=format&fit=crop&q=80',
    status: 'scheduled',
    votes: 0,
    endDate: '2025-07-20',
    contestants: 10,
    progress: 0,
    category: 'Basketball',
    views: 0,
    comments: 0,
    revenue: '$0.00',
    engagementRate: '0%'
  },
  {
    id: 5,
    title: 'Season Highlights',
    thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=300&auto=format&fit=crop&q=80',
    status: 'active',
    votes: 3245,
    endDate: '2025-07-25',
    contestants: 15,
    progress: 35,
    category: 'Hockey',
    views: 7865,
    comments: 156,
    revenue: '$543.75',
    engagementRate: '71%'
  },
];

const statusColors = {
  active: { bg: 'bg-success-100', text: 'text-success-800', icon: <Check size={14} className="mr-1 text-success-600" /> },
  draft: { bg: 'bg-gray-100', text: 'text-gray-800', icon: <Pencil size={14} className="mr-1 text-gray-600" /> },
  scheduled: { bg: 'bg-secondary-100', text: 'text-secondary-800', icon: <Clock size={14} className="mr-1 text-secondary-600" /> },
  ended: { bg: 'bg-danger-100', text: 'text-danger-800', icon: <CircleAlert size={14} className="mr-1 text-danger-600" /> },
};

const ActiveContests = () => {
  const [activeMenu, setActiveMenu] = useState<number | null>(null);

  const toggleMenu = (id: number) => {
    setActiveMenu(activeMenu === id ? null : id);
  };

  return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden border border-gray-100">
      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        <div className="flex items-center">
          <Trophy size={20} className="text-primary-500 mr-2" />
          <h2 className="text-lg font-semibold text-gray-900">Contest Management</h2>
        </div>
        <Link 
          to="/dashboard/contests" 
          className="flex items-center text-sm text-primary-600 hover:text-primary-700 transition-colors duration-150"
        >
          View all
          <ChevronRight size={16} className="ml-1" />
        </Link>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
            <tr>
              <th scope="col" className="px-6 py-3.5 text-left">Contest</th>
              <th scope="col" className="px-6 py-3.5 text-left">Category</th>
              <th scope="col" className="px-6 py-3.5 text-left">Status</th>
              <th scope="col" className="px-6 py-3.5 text-left">Votes</th>
              <th scope="col" className="px-6 py-3.5 text-left">End Date</th>
              <th scope="col" className="px-6 py-3.5 text-left">Engagement</th>
              <th scope="col" className="px-6 py-3.5 text-left">Revenue</th>
              <th scope="col" className="px-6 py-3.5 text-left">Progress</th>
              <th scope="col" className="px-6 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {contestsData.map((contest) => (
              <tr key={contest.id} className="hover:bg-gray-50 transition-colors duration-150">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <img 
                      src={contest.thumbnail} 
                      alt={contest.title} 
                      className="h-12 w-16 object-cover rounded-lg shadow-sm"
                    />
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">{contest.title}</p>
                      <p className="text-xs text-gray-500">{contest.contestants} contestants</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center text-xs font-medium text-gray-700 bg-gray-100 px-2.5 py-1 rounded-full">
                    <Trophy size={14} className="mr-1 text-primary-500" />
                    {contest.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                    statusColors[contest.status as keyof typeof statusColors].bg
                  } ${statusColors[contest.status as keyof typeof statusColors].text}`}>
                    {statusColors[contest.status as keyof typeof statusColors].icon}
                    {contest.status === 'active' ? 'Active' : 
                     contest.status === 'draft' ? 'Draft' : 
                     contest.status === 'scheduled' ? 'Scheduled' : 'Ended'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap font-medium">
                  {contest.votes.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {contest.endDate}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-sm text-gray-700">
                    <MessageSquare size={14} className="mr-1 text-secondary-500" />
                    <span className="mr-2">{contest.comments}</span>
                    <Eye size={14} className="mr-1 text-primary-500" />
                    <span>{contest.views.toLocaleString()}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Rate: {contest.engagementRate}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  <div className="flex items-center">
                    <DollarSign size={14} className="mr-1 text-success-500" />
                    {contest.revenue}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        contest.progress > 66 ? 'bg-success-500' : 
                        contest.progress > 33 ? 'bg-warning-500' : 
                        'bg-danger-500'
                      }`}
                      style={{ width: `${contest.progress}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-1 text-right">
                    {contest.progress}%
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="relative">
                    <button 
                      className="text-gray-500 hover:text-gray-700 focus:outline-none"
                      onClick={() => toggleMenu(contest.id)}
                    >
                      <Ellipsis size={20} />
                    </button>
                    
                    {activeMenu === contest.id && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-dropdown border border-gray-200 z-10 animate-fade-in">
                        <div className="py-1">
                          <Link 
                            to={`/dashboard/contests/${contest.id}`}
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700"
                          >
                            <Eye size={16} className="mr-2" />
                            View Details
                          </Link>
                          <Link 
                            to={`/dashboard/contests/${contest.id}/edit`}
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700"
                          >
                            <Pencil size={16} className="mr-2" />
                            Edit Contest
                          </Link>
                          <Link 
                            to={`/dashboard/contests/${contest.id}/analytics`}
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700"
                          >
                            <BarChart4 size={16} className="mr-2" />
                            View Analytics
                          </Link>
                          <button
                            className="flex w-full items-center px-4 py-2 text-sm text-danger-600 hover:bg-danger-50"
                          >
                            <Trash2 size={16} className="mr-2" />
                            Delete Contest
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActiveContests;
