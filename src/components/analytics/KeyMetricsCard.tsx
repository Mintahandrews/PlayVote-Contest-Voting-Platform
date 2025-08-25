import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown, TrendingUp } from 'lucide-react';

interface KeyMetric {
  title: string;
  value: string | number;
  change: string;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: React.ReactNode;
  color: string;
  borderColor?: string;
}

interface KeyMetricsCardProps {
  metrics: KeyMetric[];
}

const KeyMetricsCard = ({ metrics }: KeyMetricsCardProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {metrics.map((metric, index) => (
        <motion.div
          key={metric.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className={`${metric.color} p-5 rounded-xl shadow-card hover:shadow-card-hover border ${metric.borderColor || 'border-gray-100'} transition-all duration-300`}
        >
          <div className="flex items-center">
            <div className={`p-2.5 rounded-full ${metric.color} shadow-sm`}>
              {metric.icon}
            </div>
            <div className="ml-3.5">
              <p className="text-xs font-medium text-gray-600">{metric.title}</p>
              <h3 className="text-xl font-bold text-gray-900 mt-0.5">{metric.value}</h3>
              <div className="flex items-center mt-1">
                {metric.changeType === 'increase' ? (
                  <ArrowUp size={14} className="text-success-500" />
                ) : metric.changeType === 'decrease' ? (
                  <ArrowDown size={14} className="text-danger-500" />
                ) : (
                  <TrendingUp size={14} className="text-secondary-500" />
                )}
                <span 
                  className={`text-xs font-medium ml-1 ${
                    metric.changeType === 'increase' 
                      ? 'text-success-600' 
                      : metric.changeType === 'decrease' 
                      ? 'text-danger-600' 
                      : 'text-secondary-600'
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

export default KeyMetricsCard;
