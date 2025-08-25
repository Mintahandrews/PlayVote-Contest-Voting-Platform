import { useState } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TimeRangeSelectorProps {
  timeRange: string;
  onChange: (range: string) => void;
  options: { value: string; label: string }[];
}

const TimeRangeSelector = ({ timeRange, onChange, options }: TimeRangeSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Get current selected label
  const getCurrentLabel = () => {
    const option = options.find(opt => opt.value === timeRange);
    return option ? option.label : 'Select time range';
  };
  
  // Handle selection
  const handleSelect = (value: string) => {
    onChange(value);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center px-3 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
      >
        <Calendar size={16} className="text-amber-500 mr-2" />
        <span className="text-sm text-gray-700">{getCurrentLabel()}</span>
        <ChevronDown size={16} className="text-gray-400 ml-2" />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-gray-100 py-1 w-48 z-10"
          >
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                  timeRange === option.value ? 'text-amber-600 font-medium bg-amber-50' : 'text-gray-700'
                }`}
              >
                {option.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TimeRangeSelector;
