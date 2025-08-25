import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Calendar, ChevronDown, Download, Filter, LineChart, BarChart3, PieChart, Users, Trophy, ArrowUpRight } from 'lucide-react';
// Import service when needed
// import apiService from '../../services/ApiService';

// Mock chart component - in a real app, you'd use a library like Chart.js, Recharts, or Nivo
const MockChart = ({ type, height = 300 }: { type: 'line' | 'bar' | 'pie', height?: number }) => {
  return (
    <div 
      className={`w-full bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center`}
      style={{ height }}
    >
      <div className="text-center">
        {type === 'line' && <LineChart size={32} className="mx-auto text-blue-500 mb-2" />}
        {type === 'bar' && <BarChart3 size={32} className="mx-auto text-blue-500 mb-2" />}
        {type === 'pie' && <PieChart size={32} className="mx-auto text-blue-500 mb-2" />}
        <p className="text-gray-500 text-sm">
          {type.charAt(0).toUpperCase() + type.slice(1)} Chart
        </p>
      </div>
    </div>
  );
};

// Stat card component
const StatCard = ({ 
  title, 
  value, 
  change, 
  icon: Icon 
}: { 
  title: string, 
  value: string | number, 
  change?: number, 
  icon: React.ElementType 
}) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          
          {change !== undefined && (
            <div className={`flex items-center mt-2 text-sm ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              <ArrowUpRight size={16} className={change < 0 ? 'rotate-180' : ''} />
              <span className="ml-1">{Math.abs(change)}% from last period</span>
            </div>
          )}
        </div>
        
        <div className="p-3 bg-blue-50 rounded-lg">
          <Icon size={20} className="text-blue-600" />
        </div>
      </div>
    </div>
  );
};

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'year'>('30d');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalVotes: 0,
    activeContests: 0,
    totalFans: 0,
    engagementRate: 0,
    votesChange: 0,
    fansChange: 0,
    contestsChange: 0,
    engagementChange: 0
  });
  
  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        // In a real app, you'd call an API endpoint with the selected time range
        // const response = await apiService.getAnalytics({ timeRange });
        // setStats(response.data);
        
        // Mock data
        setTimeout(() => {
          // Generate different stats based on selected time range
          const mockData = {
            '7d': {
              totalVotes: 3245,
              activeContests: 8,
              totalFans: 1872,
              engagementRate: 68,
              votesChange: 12,
              fansChange: 5,
              contestsChange: -2,
              engagementChange: 3
            },
            '30d': {
              totalVotes: 12568,
              activeContests: 15,
              totalFans: 4521,
              engagementRate: 72,
              votesChange: 24,
              fansChange: 18,
              contestsChange: 10,
              engagementChange: 7
            },
            '90d': {
              totalVotes: 45782,
              activeContests: 32,
              totalFans: 9876,
              engagementRate: 65,
              votesChange: 35,
              fansChange: 42,
              contestsChange: 15,
              engagementChange: -3
            },
            'year': {
              totalVotes: 187432,
              activeContests: 124,
              totalFans: 24567,
              engagementRate: 70,
              votesChange: 120,
              fansChange: 85,
              contestsChange: 45,
              engagementChange: 12
            }
          };
          
          setStats(mockData[timeRange]);
          setLoading(false);
        }, 800);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
        toast.error('Failed to load analytics data');
        setLoading(false);
      }
    };
    
    setLoading(true);
    fetchAnalytics();
  }, [timeRange]);
  
  const handleExport = () => {
    toast.success('Analytics data exported successfully');
  };
  
  return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          
          <div className="flex space-x-3">
            <div className="relative">
              <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center">
                <Calendar size={16} className="mr-2" />
                {timeRange === '7d' && 'Last 7 days'}
                {timeRange === '30d' && 'Last 30 days'}
                {timeRange === '90d' && 'Last 90 days'}
                {timeRange === 'year' && 'Last 12 months'}
                <ChevronDown size={16} className="ml-2" />
              </button>
              
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
                <button 
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setTimeRange('7d')}
                >
                  Last 7 days
                </button>
                <button 
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setTimeRange('30d')}
                >
                  Last 30 days
                </button>
                <button 
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setTimeRange('90d')}
                >
                  Last 90 days
                </button>
                <button 
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setTimeRange('year')}
                >
                  Last 12 months
                </button>
              </div>
            </div>
            
            <button 
              onClick={handleExport}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center"
            >
              <Download size={16} className="mr-2" />
              Export
            </button>
          </div>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-blue-600 animate-spin"></div>
          </div>
        ) : (
          <>
            {/* Stats overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard 
                title="Total Votes" 
                value={stats.totalVotes.toLocaleString()} 
                change={stats.votesChange}
                icon={LineChart} 
              />
              <StatCard 
                title="Active Contests" 
                value={stats.activeContests} 
                change={stats.contestsChange}
                icon={Trophy} 
              />
              <StatCard 
                title="Total Fans" 
                value={stats.totalFans.toLocaleString()} 
                change={stats.fansChange}
                icon={Users} 
              />
              <StatCard 
                title="Engagement Rate" 
                value={`${stats.engagementRate}%`} 
                change={stats.engagementChange}
                icon={BarChart3} 
              />
            </div>
            
            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium">Votes Over Time</h2>
                  <button className="text-sm text-gray-500 hover:text-gray-700">
                    <Filter size={16} />
                  </button>
                </div>
                <MockChart type="line" height={300} />
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium">Fans Growth</h2>
                  <button className="text-sm text-gray-500 hover:text-gray-700">
                    <Filter size={16} />
                  </button>
                </div>
                <MockChart type="bar" height={300} />
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium">Votes by Category</h2>
                  <button className="text-sm text-gray-500 hover:text-gray-700">
                    <Filter size={16} />
                  </button>
                </div>
                <MockChart type="pie" height={250} />
              </div>
              
              <div className="bg-white rounded-lg shadow p-6 col-span-1 lg:col-span-2">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium">Top Performing Contests</h2>
                  <button className="text-sm text-gray-500 hover:text-gray-700">
                    <Filter size={16} />
                  </button>
                </div>
                <div className="space-y-4">
                  {[
                    { name: 'Play of the Week', votes: 4521, category: 'Football' },
                    { name: 'Goal of the Month', votes: 3872, category: 'Football' },
                    { name: 'Team MVP', votes: 2945, category: 'Basketball' },
                    { name: 'Best Dunk Contest', votes: 2156, category: 'Basketball' },
                    { name: 'Player of the Season', votes: 1987, category: 'Football' },
                  ].map((contest, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                        {index + 1}
                      </div>
                      <div className="ml-3 flex-1">
                        <div className="flex justify-between">
                          <div>
                            <p className="text-sm font-medium">{contest.name}</p>
                            <p className="text-xs text-gray-500">{contest.category}</p>
                          </div>
                          <p className="text-sm font-medium">{contest.votes.toLocaleString()} votes</p>
                        </div>
                        <div className="mt-1 w-full bg-gray-200 rounded-full h-1.5">
                          <div 
                            className="bg-blue-600 h-1.5 rounded-full" 
                            style={{ width: `${(contest.votes / 5000) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium">Engagement Metrics</h2>
                <button className="text-sm text-gray-500 hover:text-gray-700">
                  <Filter size={16} />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Metric
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Current Period
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Previous Period
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Change
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {[
                      { name: 'Avg. Votes per Contest', current: '1,245', previous: '1,102', change: 13 },
                      { name: 'Avg. Time Spent (min)', current: '4.8', previous: '4.2', change: 14 },
                      { name: 'Conversion Rate', current: '3.2%', previous: '2.8%', change: 14 },
                      { name: 'Returning Voters', current: '68%', previous: '62%', change: 10 },
                      { name: 'Social Shares', current: '845', previous: '712', change: 19 },
                    ].map((metric, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {metric.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {metric.current}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {metric.previous}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`text-sm ${metric.change >= 0 ? 'text-green-600' : 'text-red-600'} flex items-center`}>
                            <ArrowUpRight size={16} className={metric.change < 0 ? 'rotate-180' : ''} />
                            <span className="ml-1">{metric.change}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
  );
}
