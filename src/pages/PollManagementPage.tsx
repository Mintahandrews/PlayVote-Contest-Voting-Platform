import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/ApiService';
import { Poll } from '../services/OfflineDBService';

interface PollOption {
  id: string;
  text: string;
  votes: number;
}

interface PollFormData {
  question: string;
  options: string[];
  endDate: string;
  isPublic: boolean;
}

export default function PollManagementPage() {
  const { contestId } = useParams<{ contestId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<PollFormData>({
    question: '',
    options: ['', ''],
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Default to 7 days from now
    isPublic: true,
  });
  const [submitting, setSubmitting] = useState(false);
  
  useEffect(() => {
    if (!contestId) return;
    
    const fetchPolls = async () => {
      try {
        const pollsData = await apiService.getPolls(contestId);
        setPolls(pollsData);
      } catch (error) {
        console.error('Failed to fetch polls:', error);
        toast.error('Failed to load polls');
      } finally {
        setLoading(false);
      }
    };
    
    fetchPolls();
  }, [contestId]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData(prev => ({ ...prev, options: newOptions }));
  };
  
  const handleAddOption = () => {
    if (formData.options.length < 10) {
      setFormData(prev => ({ ...prev, options: [...prev.options, ''] }));
    } else {
      toast.error('Maximum 10 options allowed');
    }
  };
  
  const handleRemoveOption = (index: number) => {
    if (formData.options.length > 2) {
      const newOptions = formData.options.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, options: newOptions }));
    } else {
      toast.error('Minimum 2 options required');
    }
  };
  
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.question.trim()) {
      toast.error('Please enter a question');
      return;
    }
    
    const validOptions = formData.options.filter(option => option.trim() !== '');
    if (validOptions.length < 2) {
      toast.error('Please enter at least 2 options');
      return;
    }
    
    setSubmitting(true);
    
    try {
      if (!contestId) throw new Error('Contest ID is required');
      
      const pollData = {
        contestId,
        question: formData.question,
        options: validOptions.map(text => ({
          id: `option-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
          text,
          votes: 0
        })),
        endDate: new Date(formData.endDate).toISOString(),
        isPublic: formData.isPublic,
        createdBy: user?.id,
      };
      
      const newPoll = await apiService.createPoll(contestId, pollData);
      
      // Update local state
      setPolls(prev => [newPoll, ...prev]);
      
      // Reset form
      setFormData({
        question: '',
        options: ['', ''],
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        isPublic: true,
      });
      
      setIsCreating(false);
      toast.success('Poll created successfully');
    } catch (error) {
      console.error('Failed to create poll:', error);
      toast.error('Failed to create poll');
    } finally {
      setSubmitting(false);
    }
  };
  
  const handleDeletePoll = async (pollId: string) => {
    if (!window.confirm('Are you sure you want to delete this poll?')) return;
    
    try {
      // In a real app, you would call an API endpoint to delete the poll
      // For now, we'll just update the local state
      setPolls(prev => prev.filter(poll => poll.id !== pollId));
      toast.success('Poll deleted successfully');
    } catch (error) {
      console.error('Failed to delete poll:', error);
      toast.error('Failed to delete poll');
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
          <h1 className="text-2xl font-bold">Poll Management</h1>
          <button
            onClick={() => setIsCreating(!isCreating)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
          >
            {isCreating ? 'Cancel' : 'Create New Poll'}
          </button>
        </div>
        
        {isCreating && (
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Create New Poll</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Question
                  </label>
                  <input
                    type="text"
                    name="question"
                    value={formData.question}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your poll question"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Options
                  </label>
                  {formData.options.map((option, index) => (
                    <div key={index} className="flex items-center mb-2">
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => handleOptionChange(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder={`Option ${index + 1}`}
                        required
                      />
                      {formData.options.length > 2 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveOption(index)}
                          className="ml-2 text-red-500 hover:text-red-700"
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
                      )}
                    </div>
                  ))}
                  
                  {formData.options.length < 10 && (
                    <button
                      type="button"
                      onClick={handleAddOption}
                      className="mt-2 text-blue-600 hover:text-blue-800 flex items-center text-sm"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                      Add Option
                    </button>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isPublic"
                    name="isPublic"
                    checked={formData.isPublic}
                    onChange={handleCheckboxChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="isPublic" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                    Make this poll public
                  </label>
                </div>
                
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      submitting ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {submitting ? 'Creating...' : 'Create Poll'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
        
        {/* Polls List */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Your Polls</h2>
          
          {polls.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 text-center">
              <p className="text-gray-600 dark:text-gray-300">No polls created yet.</p>
              <button
                onClick={() => setIsCreating(true)}
                className="mt-4 text-blue-600 hover:text-blue-800"
              >
                Create your first poll
              </button>
            </div>
          ) : (
            polls.map(poll => (
              <div key={poll.id} className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-medium">{poll.question}</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => navigate(`/polls/${poll.id}`)}
                      className="text-blue-600 hover:text-blue-800"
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
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDeletePoll(poll.id)}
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
                
                <div className="mt-4 space-y-3">
                  {poll.options.map((option: PollOption) => (
                    <div key={option.id} className="flex justify-between">
                      <span className="text-gray-700 dark:text-gray-300">{option.text}</span>
                      <span className="text-gray-600 dark:text-gray-400">{option.votes} votes</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 text-sm text-gray-500 dark:text-gray-400 flex justify-between">
                  <span>
                    {new Date(poll.endDate).toLocaleDateString()} ({
                      new Date(poll.endDate) > new Date() ? 'Active' : 'Ended'
                    })
                  </span>
                  <span>{poll.isPublic ? 'Public' : 'Private'}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
