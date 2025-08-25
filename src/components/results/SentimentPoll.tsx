import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smile, Frown, Meh } from 'lucide-react';
import Button from '../ui/Button';

interface SentimentPollProps {
  onSubmit: (sentiment: string) => void;
  onClose: () => void;
}

const SentimentPoll = ({ onSubmit, onClose }: SentimentPollProps) => {
  const [selectedSentiment, setSelectedSentiment] = useState<string | null>(null);
  const [comment, setComment] = useState('');
  
  const handleSubmit = () => {
    if (selectedSentiment) {
      onSubmit(selectedSentiment);
    }
  };
  
  const sentimentOptions = [
    { value: 'positive', icon: <Smile className="text-green-500" size={24} />, label: 'Great contest!' },
    { value: 'neutral', icon: <Meh className="text-blue-500" size={24} />, label: 'It was okay' },
    { value: 'negative', icon: <Frown className="text-red-500" size={24} />, label: 'Could be better' },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Share Your Opinion</h3>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          
          <p className="text-gray-600 mb-6">
            How do you feel about this contest? Your feedback helps us improve future contests.
          </p>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            {sentimentOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedSentiment(option.value)}
                className={`flex flex-col items-center justify-center p-4 rounded-lg border transition-all ${
                  selectedSentiment === option.value
                    ? 'border-amber-500 bg-amber-50'
                    : 'border-gray-200 hover:border-amber-200 hover:bg-amber-50/30'
                }`}
              >
                {option.icon}
                <span className="mt-2 text-sm text-gray-700">{option.label}</span>
              </button>
            ))}
          </div>
          
          <div className="mb-6">
            <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">
              Additional comments (optional)
            </label>
            <textarea
              id="comment"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              placeholder="Share your thoughts about this contest..."
            />
          </div>
          
          <div className="flex justify-end">
            <Button
              onClick={handleSubmit}
              disabled={!selectedSentiment}
              className="w-full sm:w-auto"
            >
              Submit Feedback
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SentimentPoll;
