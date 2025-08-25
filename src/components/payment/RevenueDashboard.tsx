import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Download, 
  Filter,
  ChevronDown,
  ChevronUp,
  Clock,
  AlertCircle,
  CheckCircle,
  BarChart4
} from 'lucide-react';
import { RevenueSummary, Payout, Transaction } from '../../data/paymentModels';

interface RevenueDashboardProps {
  revenueSummary: RevenueSummary;
  payouts: Payout[];
  transactions: Transaction[];
  onRequestPayout: () => void;
  onDownloadReport: (reportType: string, dateRange: string) => void;
}

const RevenueDashboard: React.FC<RevenueDashboardProps> = ({
  revenueSummary,
  payouts,
  transactions,
  onRequestPayout,
  onDownloadReport
}) => {
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d' | 'ytd' | 'all'>('30d');
  const [showPayouts, setShowPayouts] = useState(true);
  const [showTransactions, setShowTransactions] = useState(false);
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'scheduled':
        return 'bg-purple-100 text-purple-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'refunded':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={14} />;
      case 'pending':
        return <Clock size={14} />;
      case 'processing':
        return <TrendingUp size={14} />;
      case 'scheduled':
        return <Calendar size={14} />;
      case 'failed':
        return <AlertCircle size={14} />;
      default:
        return <Clock size={14} />;
    }
  };
  
  const getDateRangeLabel = () => {
    switch (dateRange) {
      case '7d':
        return 'Last 7 days';
      case '30d':
        return 'Last 30 days';
      case '90d':
        return 'Last 90 days';
      case 'ytd':
        return 'Year to date';
      case 'all':
        return 'All time';
      default:
        return 'Last 30 days';
    }
  };
  
  return (
    <div className="space-y-8">
      {/* Header with Date Range Selector */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <DollarSign size={24} className="mr-2 text-amber-500" />
          Revenue Dashboard
        </h2>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Period:</span>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="ytd">Year to date</option>
            <option value="all">All time</option>
          </select>
          
          <button
            onClick={() => onDownloadReport('revenue', dateRange)}
            className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>
      
      {/* Revenue Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Revenue */}
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white rounded-lg shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(revenueSummary.totalRevenue)}
              </p>
            </div>
            <div className="p-3 bg-amber-100 rounded-full">
              <DollarSign size={20} className="text-amber-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <TrendingUp size={16} className="text-green-500 mr-1" />
            <span className="text-sm text-green-600">
              +{revenueSummary.revenueGrowth}% from previous period
            </span>
          </div>
        </motion.div>
        
        {/* Net Revenue (after platform fees) */}
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white rounded-lg shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Net Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(revenueSummary.netRevenue)}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <DollarSign size={20} className="text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-sm text-gray-500">
              After {formatCurrency(revenueSummary.platformFees)} platform fees
            </span>
          </div>
        </motion.div>
        
        {/* Pending Payouts */}
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white rounded-lg shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Pending Payouts</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(revenueSummary.pendingPayouts)}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Clock size={20} className="text-blue-600" />
            </div>
          </div>
          <div className="mt-4">
            <button
              onClick={onRequestPayout}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Request payout
            </button>
          </div>
        </motion.div>
        
        {/* Total Votes */}
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white rounded-lg shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Votes</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {revenueSummary.totalVotes.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <BarChart4 size={20} className="text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-sm text-gray-500">
              Avg {formatCurrency(revenueSummary.averageRevenuePerVote)} per vote
            </span>
          </div>
        </motion.div>
      </div>
      
      {/* Revenue Chart */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-medium text-gray-800 mb-4">Revenue Trend</h3>
        <div className="h-64 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center">
          {/* In a real implementation, this would be a chart component */}
          <p className="text-gray-500">Revenue chart would be displayed here</p>
        </div>
        <div className="mt-4 flex justify-end">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-amber-500 rounded-full mr-2"></div>
              <span className="text-xs text-gray-600">Total Revenue</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-xs text-gray-600">Net Revenue</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Payouts Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div 
          className="p-6 border-b border-gray-100 flex items-center justify-between cursor-pointer"
          onClick={() => setShowPayouts(!showPayouts)}
        >
          <h3 className="text-lg font-medium text-gray-800">Payouts</h3>
          {showPayouts ? (
            <ChevronUp size={20} className="text-gray-500" />
          ) : (
            <ChevronDown size={20} className="text-gray-500" />
          )}
        </div>
        
        {showPayouts && (
          <div className="p-6">
            {payouts.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No payouts found for the selected period.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Method
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {payouts.map((payout) => (
                      <tr key={payout.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatDate(payout.date)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {formatCurrency(payout.amount)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payout.status)}`}>
                            {getStatusIcon(payout.status)}
                            <span className="ml-1">{payout.status}</span>
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {payout.paymentMethodType || payout.paymentMethod.type}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                          {payout.status === 'completed' && (
                            <button className="text-blue-600 hover:text-blue-800">
                              Receipt
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Transactions Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div 
          className="p-6 border-b border-gray-100 flex items-center justify-between cursor-pointer"
          onClick={() => setShowTransactions(!showTransactions)}
        >
          <h3 className="text-lg font-medium text-gray-800">Recent Transactions</h3>
          {showTransactions ? (
            <ChevronUp size={20} className="text-gray-500" />
          ) : (
            <ChevronDown size={20} className="text-gray-500" />
          )}
        </div>
        
        {showTransactions && (
          <div className="p-6">
            {transactions.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No transactions found for the selected period.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Transaction ID
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Votes
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Net Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {transactions.slice(0, 10).map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatDate(transaction.createdAt)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500">
                          {transaction.id.substring(0, 8)}...
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {formatCurrency(transaction.amount)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {transaction.voteCount}
                          {transaction.bonusVotes > 0 && (
                            <span className="text-xs text-green-600 ml-1">
                              (+{transaction.bonusVotes})
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                            {getStatusIcon(transaction.status)}
                            <span className="ml-1">{transaction.status}</span>
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right text-gray-900">
                          {formatCurrency(transaction.amount - transaction.platformFee)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                {transactions.length > 10 && (
                  <div className="mt-4 text-center">
                    <button className="text-sm text-amber-600 hover:text-amber-800">
                      View all transactions
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Platform Fee Information */}
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex items-start">
        <AlertCircle size={20} className="text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
        <div>
          <h4 className="font-medium text-blue-800">Platform Fee Information</h4>
          <p className="text-sm text-blue-700 mt-1">
            VoteStash charges a 17.5% platform fee on all vote purchases. This fee covers payment processing, 
            platform maintenance, and customer support. Net revenue is automatically calculated after platform fees.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RevenueDashboard;
