import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import useGestureControls from '../../hooks/useGestureControls';

export interface SwipeableCardProps {
  id: string;
  title: string;
  content: React.ReactNode;
  imageUrl?: string;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  leftActionText?: string;
  rightActionText?: string;
  className?: string;
}

const SwipeableCard: React.FC<SwipeableCardProps> = ({
  id,
  title,
  content,
  imageUrl,
  onSwipeLeft,
  onSwipeRight,
  leftActionText = 'Skip',
  rightActionText = 'Vote',
  className = ''
}) => {
  const { t } = useLanguage();
  const { isDarkMode, animations } = useTheme();
  const cardRef = useRef<HTMLDivElement>(null);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  
  // Animation settings based on user preference
  const animationEnabled = animations !== 'none';
  const reducedMotion = animations === 'reduced';
  
  // Handle swipe left
  const handleSwipeLeft = () => {
    if (onSwipeLeft && !isExiting) {
      setSwipeDirection('left');
      setIsExiting(true);
      
      // Delay to allow animation to complete
      setTimeout(() => {
        onSwipeLeft();
      }, reducedMotion ? 200 : 500);
    }
  };
  
  // Handle swipe right
  const handleSwipeRight = () => {
    if (onSwipeRight && !isExiting) {
      setSwipeDirection('right');
      setIsExiting(true);
      
      // Delay to allow animation to complete
      setTimeout(() => {
        onSwipeRight();
      }, reducedMotion ? 200 : 500);
    }
  };
  
  // Set up gesture controls
  useGestureControls(cardRef, {
    onSwipeLeft: handleSwipeLeft,
    onSwipeRight: handleSwipeRight
  });
  
  // Variants for card animations
  const cardVariants = {
    initial: { 
      scale: 0.8, 
      opacity: 0,
      y: 20
    },
    enter: { 
      scale: 1, 
      opacity: 1,
      y: 0
    },
    exitLeft: {
      x: '-100%',
      opacity: 0,
      rotate: -5
    },
    exitRight: {
      x: '100%',
      opacity: 0,
      rotate: 5
    }
  };
  
  // Separate transition object
  const cardTransition = {
    duration: reducedMotion ? 0.2 : 0.4
  };
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={id}
        ref={cardRef}
        className={`swipeable-card ${className} ${
          isDarkMode ? 'bg-gray-800' : 'bg-white'
        } rounded-xl shadow-lg overflow-hidden`}
        initial={animationEnabled ? 'initial' : undefined}
        animate={animationEnabled ? 'enter' : undefined}
        exit={animationEnabled ? (swipeDirection === 'left' ? 'exitLeft' : 'exitRight') : undefined}
        variants={cardVariants}
        transition={cardTransition}
      >
        {/* Card image */}
        {imageUrl && (
          <div className="relative w-full h-48 bg-gray-200 dark:bg-gray-700">
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-cover"
            />
            
            {/* Swipe indicators */}
            <div className="absolute top-4 left-4">
              <div className={`rounded-full px-3 py-1 text-sm font-medium bg-red-500 text-white opacity-0 transition-opacity ${
                swipeDirection === 'left' ? 'opacity-100' : ''
              }`}>
                {leftActionText}
              </div>
            </div>
            
            <div className="absolute top-4 right-4">
              <div className={`rounded-full px-3 py-1 text-sm font-medium bg-green-500 text-white opacity-0 transition-opacity ${
                swipeDirection === 'right' ? 'opacity-100' : ''
              }`}>
                {rightActionText}
              </div>
            </div>
          </div>
        )}
        
        {/* Card content */}
        <div className="p-4">
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
          <div className="text-gray-600 dark:text-gray-300">
            {content}
          </div>
        </div>
        
        {/* Card actions */}
        <div className="flex border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={handleSwipeLeft}
            className="flex-1 py-3 text-center text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            disabled={isExiting}
          >
            <span className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              {leftActionText}
            </span>
          </button>
          
          <div className="w-px bg-gray-200 dark:bg-gray-700"></div>
          
          <button
            onClick={handleSwipeRight}
            className="flex-1 py-3 text-center text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
            disabled={isExiting}
          >
            <span className="flex items-center justify-center">
              {rightActionText}
              <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </button>
        </div>
        
        {/* Swipe instruction */}
        <div className="text-center text-sm text-gray-400 dark:text-gray-500 py-2 bg-gray-50 dark:bg-gray-850">
          {t('swipe.instruction')}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SwipeableCard;
