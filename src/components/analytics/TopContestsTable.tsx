import { Link } from 'react-router-dom';
import { Trophy, TrendingUp, DollarSign, Eye, ArrowRight } from 'lucide-react';
import { ContestPerformance } from '../../data/analyticsData';

interface TopContestsTableProps {
  contests: ContestPerformance[];
}

const TopContestsTable = ({ contests }: TopContestsTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Contest
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Total Votes
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Revenue
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Engagement
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              View-to-Vote
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {contests.map((contest) => (
            <tr key={contest.contestId} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-amber-50 rounded-full">
                    <Trophy size={20} className="text-amber-500" />
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">{contest.title}</div>
                    <div className="text-sm text-gray-500">ID: {contest.contestId}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900 font-medium">{contest.totalVotes.toLocaleString()}</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp size={12} className="mr-1" />
                  +{Math.floor(Math.random() * 15 + 5)}%
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900 font-medium">
                  ${contest.revenue.toLocaleString()}
                </div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp size={12} className="mr-1" />
                  +{Math.floor(Math.random() * 12 + 8)}%
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900 font-medium">{contest.engagementRate}%</div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                  <div 
                    className="bg-amber-500 h-1.5 rounded-full" 
                    style={{ width: `${contest.engagementRate}%` }}
                  ></div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <Eye size={16} className="text-gray-400 mr-1" />
                  <span className="text-sm text-gray-900">{(contest.viewToVoteRatio * 100).toFixed(1)}%</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <Link 
                  to={`/dashboard/analytics/contests/${contest.contestId}`}
                  className="text-amber-600 hover:text-amber-800 flex items-center"
                >
                  View Details
                  <ArrowRight size={14} className="ml-1" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TopContestsTable;
