import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/ApiService';
import { Prediction, Contestant } from '../services/OfflineDBService';

interface PredictionFormData {
  contestantId: string;
  confidence: number;
  notes: string;
}

export default function PredictionsPage() {
  const { contestId } = useParams<{ contestId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [contestants, setContestants] = useState<Contestant[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<PredictionFormData>({
    contestantId: '',
    confidence: 75, // Default confidence level
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  
  useEffect(() => {
    if (!contestId) return;
    
    const fetchData = async () => {
      try {
        const [predictionsData, contestantsData] = await Promise.all([
          apiService.getPredictions(contestId),
          apiService.getContestants(contestId),
        ]);
        
        setPredictions(predictionsData);
        setContestants(contestantsData);
        
        // Set default contestant if available
        if (contestantsData.length > 0 && !formData.contestantId) {
          setFormData(prev => ({ ...prev, contestantId: contestantsData[0].id }));
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
        toast.error('Failed to load predictions data');
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [contestId]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, confidence: parseInt(e.target.value) }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('You must be logged in to make predictions');
      navigate('/auth/login', { state: { returnTo: `/contests/${contestId}/predictions` } });
      return;
    }
    
    // Validation
    if (!formData.contestantId) {
      toast.error('Please select a contestant');
      return;
    }
    
    setSubmitting(true);
    
    try {
      if (!contestId) throw new Error('Contest ID is required');
      
      const predictionData = {
        contestId,
        contestantId: formData.contestantId,
        userId: user.id,
        confidence: formData.confidence,
        notes: formData.notes,
        timestamp: new Date().toISOString(),
      };
      
      const newPrediction = await apiService.submitPrediction(predictionData);
      
      // Update local state
      setPredictions(prev => [newPrediction, ...prev]);
      
      // Reset form
      setFormData({
        contestantId: contestants[0]?.id || '',
        confidence: 75,
        notes: '',
      });
      
      setIsCreating(false);
      toast.success('Prediction submitted successfully');
    } catch (error) {
      console.error('Failed to submit prediction:', error);
      toast.error('Failed to submit prediction');
    } finally {
      setSubmitting(false);
    }
  };
  
  const getContestantName = (contestantId: string): string => {
    const contestant = contestants.find(c => c.id === contestantId);
    return contestant ? contestant.name : 'Unknown Contestant';
  };
  
  const handleDeletePrediction = async (predictionId: string) => {
    if (!window.confirm('Are you sure you want to delete this prediction?')) return;
    
    try {
      // In a real app, you would call an API endpoint to delete the prediction
      // For now, we'll just update the local state
      setPredictions(prev => prev.filter(prediction => prediction.id !== predictionId));
      toast.success('Prediction deleted successfully');
    } catch (error) {
      console.error('Failed to delete prediction:', error);
      toast.error('Failed to delete prediction');
    }
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-blue-600 animate-spin"></div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Contest Predictions</h1>
          <button
            onClick={() => setIsCreating(!isCreating)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
          >
            {isCreating ? 'Cancel' : 'Make Prediction'}
          </button>
        </div>
        
        {isCreating && (
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Make Your Prediction</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Who do you think will win?
                  </label>
                  <select
                    name="contestantId"
                    value={formData.contestantId}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select a contestant</option>
                    {contestants.map(contestant => (
                      <option key={contestant.id} value={contestant.id}>
                        {contestant.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    How confident are you? ({formData.confidence}%)
                  </label>
                  <input
                    type="range"
                    name="confidence"
                    min="1"
                    max="100"
                    value={formData.confidence}
                    onChange={handleRangeChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Not sure</span>
                    <span>Very confident</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Notes (optional)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Why do you think they will win?"
                  />
                </div>
                
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      submitting ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {submitting ? 'Submitting...' : 'Submit Prediction'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
        
        {/* Predictions List */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Your Predictions</h2>
          
          {predictions.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 text-center">
              <p className="text-gray-600 dark:text-gray-300">No predictions made yet.</p>
              <button
                onClick={() => setIsCreating(true)}
                className="mt-4 text-blue-600 hover:text-blue-800"
              >
                Make your first prediction
              </button>
            </div>
          ) : (
            predictions.map(prediction => (
              <div key={prediction.id} className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-medium">
                      {getContestantName(prediction.contestantId)}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Confidence: {prediction.confidence}%
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleDeletePrediction(prediction.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                
                {prediction.notes && (
                  <div className="mt-2 text-gray-700 dark:text-gray-300">
                    <p>{prediction.notes}</p>
                  </div>
                )}
                
                <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                  Predicted on: {new Date(prediction.timestamp).toLocaleDateString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
