import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import offlineDBService, { Prediction } from '../../services/OfflineDBService';

export interface Contestant {
  id: string;
  name: string;
  imageUrl?: string;
  description?: string;
  stats?: {
    [key: string]: number | string;
  };
}

// Extend the base Prediction interface with any UI-specific properties
type UIPrediction = Omit<Prediction, 'timestamp'> & {
  customPrediction?: string;
  notes?: string;
};

export interface PredictionGameProps {
  contestId: string;
  contestants: Contestant[];
  predictionType: 'winner' | 'runnerUp' | 'eliminated' | 'custom';
  customPrompt?: string;
  endDate?: string;
  userPrediction?: UIPrediction;
  onSubmitPrediction?: (prediction: Omit<UIPrediction, 'id' | 'createdAt' | 'points'>) => Promise<boolean>;
  className?: string;
}

const PredictionGame: React.FC<PredictionGameProps> = ({
  contestId,
  contestants,
  predictionType,
  customPrompt,
  endDate,
  userPrediction,
  onSubmitPrediction,
  className = ''
}) => {
  const { t } = useLanguage();
  const { isDarkMode, animations } = useTheme();
  const [selectedContestant, setSelectedContestant] = useState<Contestant | null>(
    userPrediction && userPrediction.contestantId
      ? contestants.find(c => c.id === userPrediction.contestantId) || null
      : null
  );
  const [customNote, setCustomNote] = useState(
    userPrediction?.customPrediction || ''
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number>(
    userPrediction?.confidence || 50
  );
  const [localPrediction, setLocalPrediction] = useState<UIPrediction | undefined>(userPrediction);
  
  // Animation settings based on user preference
  const animationEnabled = animations !== 'none';
  const reducedMotion = animations === 'reduced';
  
  // Check if prediction period is active
  const isPredictionActive = (): boolean => {
    if (!endDate) return true;
    const now = new Date();
    const end = new Date(endDate);
    return now < end;
  };
  
  // Calculate time remaining for prediction
  const getTimeRemaining = (): string => {
    if (!endDate) return '';
    
    const now = new Date();
    const end = new Date(endDate);
    const diffMs = end.getTime() - now.getTime();
    
    if (diffMs <= 0) return t('prediction.closed');
    
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (diffDays > 0) {
      return `${diffDays} ${diffDays === 1 ? t('time.day') : t('time.days')}`;
    } else if (diffHours > 0) {
      return `${diffHours} ${diffHours === 1 ? t('time.hour') : t('time.hours')}`;
    } else {
      return `${diffMinutes} ${diffMinutes === 1 ? t('time.minute') : t('time.minutes')}`;
    }
  };
  
  // Get prediction prompt based on type
  const getPredictionPrompt = (): string => {
    switch (predictionType) {
      case 'winner':
        return t('prediction.who_will_win');
      case 'runnerUp':
        return t('prediction.who_will_be_runner_up');
      case 'eliminated':
        return t('prediction.who_will_be_eliminated');
      case 'custom':
        return customPrompt || t('prediction.make_prediction');
      default:
        return t('prediction.make_prediction');
    }
  };
  
  // Handle prediction submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedContestant && predictionType !== 'custom') {
      setError(t('prediction.selectContestantError'));
      return;
    }
    
    if (predictionType === 'custom' && !customNote.trim()) {
      setError(t('prediction.customNoteRequired'));
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);
    
    try {
      const predictionBase = {
        contestId,
        contestantId: selectedContestant?.id || '',
        predictionType: predictionType as 'winner' | 'runnerUp' | 'eliminated' | 'custom',
        userId: 'current-user', // Hardcoded user ID for now, should be replaced with actual user ID in production
        confidence,
        notes: customNote,
        timestamp: new Date().toISOString(),
        points: 0,
        result: 'pending' as const,
        id: `temp-${Date.now()}`,
        createdAt: new Date().toISOString()
      };
      
      // Create a version of the prediction without internal fields for the API
      const apiPrediction = {
        contestId: predictionBase.contestId,
        contestantId: predictionBase.contestantId,
        predictionType: predictionBase.predictionType,
        userId: predictionBase.userId,
        confidence: predictionBase.confidence,
        notes: predictionBase.notes,
        timestamp: predictionBase.timestamp
      };
      
      let success = true;
      if (onSubmitPrediction) {
        success = await onSubmitPrediction(apiPrediction);
      } else {
        // Default implementation if no custom handler provided
        // Store prediction locally since submitPrediction doesn't exist
        localStorage.setItem(`prediction-${predictionBase.id}`, JSON.stringify(predictionBase));
      }
      
      if (success) {
        setLocalPrediction(predictionBase);
        setSuccess(t('prediction.submitSuccess'));
        
        // Only reset form if this is not a persistent prediction
        if (!userPrediction) {
          setSelectedContestant(null);
          setCustomNote('');
          setConfidence(50);
        }
      }
      
      // Clear success message after a delay
      setTimeout(() => {
        setSuccess(null);
      }, 3000);
    } catch (err) {
      console.error('Error submitting prediction:', err);
      setError(t('prediction.submission_error'));
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // Get result badge color
  const getResultBadgeColor = (result?: 'correct' | 'incorrect' | 'pending'): string => {
    switch (result) {
      case 'correct':
        return isDarkMode ? 'bg-green-800 text-green-100' : 'bg-green-100 text-green-800';
      case 'incorrect':
        return isDarkMode ? 'bg-red-800 text-red-100' : 'bg-red-100 text-red-800';
      case 'pending':
      default:
        return isDarkMode ? 'bg-yellow-800 text-yellow-100' : 'bg-yellow-100 text-yellow-800';
    }
  };
  
  return (
    <div className={`prediction-game ${className} ${
      isDarkMode ? 'bg-gray-800' : 'bg-white'
    } rounded-lg shadow p-4`}>
      {/* Prediction header */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{getPredictionPrompt()}</h3>
        
        {endDate && (
          <div className={`text-sm mt-1 ${
            !isPredictionActive() ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'
          }`}>
            {isPredictionActive() 
              ? `${t('prediction.closes_in')} ${getTimeRemaining()}`
              : t('prediction.closed')
            }
          </div>
        )}
      </div>
      
      {/* Error message */}
      {error && (
        <div className="p-3 mb-4 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}
      
      {/* Success message */}
      {success && (
        <div className="p-3 mb-4 bg-green-100 text-green-700 rounded-lg">
          {success}
        </div>
      )}
      
      {/* User's existing prediction */}
      {localPrediction && (
        <div className={`p-4 mb-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <div className="flex justify-between items-start">
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                {t('prediction.your_prediction')}:
              </div>
              
              <div className="font-medium">
                {predictionType === 'custom' 
                  ? localPrediction.notes
                  : contestants.find(c => c.id === localPrediction.contestantId)?.name || t('prediction.unknown_contestant')
                }
              </div>
              
              {localPrediction.confidence && (
                <div className="mt-2">
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    {t('prediction.confidence')}:
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-600">
                    <div 
                      className="bg-blue-600 h-2.5 rounded-full" 
                      style={{ width: `${localPrediction.confidence}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-right mt-1 text-gray-500 dark:text-gray-400">
                    {localPrediction.confidence}%
                  </div>
                </div>
              )}
              
              {localPrediction.notes && predictionType !== 'custom' && (
                <div className="mt-2">
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    {t('prediction.notes')}:
                  </div>
                  <div className="text-sm">
                    {localPrediction.notes}
                  </div>
                </div>
              )}
            </div>
            
            <div className={`px-2 py-1 text-xs rounded-full ${getResultBadgeColor(localPrediction.result)}`}>
              {localPrediction.result === 'correct' && t('prediction.correct')}
              {localPrediction.result === 'incorrect' && t('prediction.incorrect')}
              {(localPrediction.result === 'pending' || !localPrediction.result) && t('prediction.pending')}
            </div>
          </div>
          
          {localPrediction.points > 0 && (
            <div className="mt-2 text-sm font-semibold text-green-600 dark:text-green-400">
              +{localPrediction.points} {t('prediction.points')}
            </div>
          )}
        </div>
      )}
      
      {/* Prediction form */}
      {!localPrediction && isPredictionActive() && (
        <form onSubmit={handleSubmit} className="space-y-4">
          {predictionType !== 'custom' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {contestants.map((contestant) => (
                  <button
                    key={contestant.id}
                    type="button"
                    className={`p-4 border rounded-lg transition-all ${
                      selectedContestant?.id === contestant.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                    onClick={() => setSelectedContestant(contestant)}
                  >
                    {contestant.imageUrl && (
                      <div className="w-full h-24 mb-2 bg-gray-100 rounded overflow-hidden">
                        <img 
                          src={contestant.imageUrl} 
                          alt={contestant.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="font-medium">{contestant.name}</div>
                  </button>
                ))}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('prediction.confidence')}: {confidence}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={confidence}
                  onChange={(e) => setConfidence(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{t('prediction.not_sure')}</span>
                  <span>{t('prediction.very_confident')}</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('prediction.notes_optional')}
                </label>
                <textarea
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  rows={2}
                  placeholder={t('prediction.notes_placeholder')}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {customPrompt || t('prediction.enter_prediction')}
                </label>
                <textarea
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  rows={3}
                  placeholder={t('prediction.prediction_placeholder')}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('prediction.confidence')}: {confidence}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={confidence}
                  onChange={(e) => setConfidence(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{t('prediction.not_sure')}</span>
                  <span>{t('prediction.very_confident')}</span>
                </div>
              </div>
            </div>
          )}
          
          <button
            type="submit"
            disabled={isSubmitting || (!selectedContestant && predictionType !== 'custom')}
            className={`w-full py-2 px-4 rounded-md text-white font-medium ${
              isSubmitting || (!selectedContestant && predictionType !== 'custom')
                ? 'bg-blue-300 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {t('common.submitting')}
              </span>
            ) : (
              t('prediction.submit_prediction')
            )}
          </button>
        </form>
      )}
      
      {/* Prediction closed message */}
      {!isPredictionActive() && !localPrediction && (
        <div className="text-center py-6">
          <div className="text-4xl mb-2">🔒</div>
          <p className="text-gray-500 dark:text-gray-400">
            {t('prediction.submissions_closed')}
          </p>
        </div>
      )}
    </div>
  );
};

export default PredictionGame;
