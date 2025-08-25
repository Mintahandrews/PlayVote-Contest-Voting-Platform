import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';

interface AnalyticsCardProps {
  title: string;
  children: ReactNode;
  info?: string;
  className?: string;
  delay?: number;
}

const AnalyticsCard = ({ title, children, info, className = '', delay = 0 }: AnalyticsCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className={`bg-white rounded-xl shadow-card hover:shadow-card-hover border border-gray-100 overflow-hidden transition-all duration-300 ${className}`}
    >
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-800">{title}</h3>
        
        {info && (
          <div className="group relative">
            <button className="text-gray-400 hover:text-primary-500 transition-colors duration-200">
              <Info size={16} />
            </button>
            <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-dropdown border border-gray-100 p-3 z-10 hidden group-hover:block animate-fade-in">
              <p className="text-xs text-gray-600">{info}</p>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-6">
        {children}
      </div>
    </motion.div>
  );
};

export default AnalyticsCard;
