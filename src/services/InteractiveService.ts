import offlineDBService, { Poll, Prediction } from './OfflineDBService';
import { Contestant } from '../components/interactive/PredictionGame';

/**
 * Service for managing interactive features like polls and predictions
 */
class InteractiveService {
  private static instance: InteractiveService;
  
  private constructor() {}
  
  /**
   * Get singleton instance
   */
  public static getInstance(): InteractiveService {
    if (!InteractiveService.instance) {
      InteractiveService.instance = new InteractiveService();
    }
    return InteractiveService.instance;
  }
  
  /**
   * Fetch polls for a contest
   */
  async getPolls(contestId: string): Promise<Poll[]> {
    try {
      if (navigator.onLine) {
        const response = await fetch(`/api/contests/${contestId}/polls`);
        if (!response.ok) {
          throw new Error('Failed to fetch polls');
        }
        const polls = await response.json();
        
        // Cache polls for offline use
        await offlineDBService.cachePolls(polls);
        
        return polls;
      } else {
        // Get cached polls from offline storage
        const cachedPolls = await offlineDBService.getCachedPolls(contestId);
        return cachedPolls || [];
      }
    } catch (error) {
      console.error('Error fetching polls:', error);
      
      // Try to get cached polls as fallback
      const cachedPolls = await offlineDBService.getCachedPolls(contestId);
      return cachedPolls || [];
    }
  }
  
  /**
   * Create a new poll
   */
  async createPoll(contestId: string, question: string, options: string[], endDate: Date, isPublic: boolean = true): Promise<Poll> {
    try {
      const pollData = {
        contestId,
        question,
        options: options.map(option => ({
          id: `opt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          text: option,
          votes: 0
        })),
        endDate: endDate.toISOString(),
        isPublic,
        createdBy: 'current-user', // Using a placeholder since getCurrentUserId doesn't exist
        isActive: true,
        totalVotes: 0,
        createdAt: new Date().toISOString()
      };

      if (navigator.onLine) {
        const response = await fetch(`/api/contests/${contestId}/polls`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(pollData),
        });

        if (!response.ok) {
          throw new Error('Failed to create poll');
        }

        const createdPoll = await response.json();
        await offlineDBService.cachePolls([createdPoll]);
        return createdPoll;
      } else {
        // Save poll locally for sync later
        const newPoll = await offlineDBService.savePendingPoll({
          ...pollData,
          id: `local_${Date.now()}`,
          isSynced: false
        });
        return newPoll;
      }
    } catch (error) {
      console.error('Error creating poll:', error);
      throw error;
    }
  }
  
  /**
   * Submit a vote for a poll
   */
  async submitPollVote(pollId: string, optionId: string): Promise<Poll | null> {
    try {
      if (navigator.onLine) {
        const response = await fetch(`/api/polls/${pollId}/vote`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ optionId })
        });
        
        if (!response.ok) {
          throw new Error('Failed to submit vote');
        }
        
        const updatedPoll = await response.json();
        
        // Update cached poll
        await offlineDBService.updateCachedPoll(updatedPoll);
        
        return updatedPoll;
      } else {
        // Store vote for later sync
        const userId = 'current-user'; // Using a placeholder since getCurrentUserId doesn't exist
        await offlineDBService.savePollVote(pollId, optionId, userId);
        
        // Get cached poll and update it locally
        const cachedPoll = await offlineDBService.getCachedPoll(pollId);
        
        if (cachedPoll) {
          const updatedOptions = cachedPoll.options.map(option => 
            option.id === optionId 
              ? { ...option, votes: option.votes + 1 }
              : option
          );
          
          const updatedPoll: Poll = {
            ...cachedPoll,
            options: updatedOptions,
            totalVotes: cachedPoll.totalVotes + 1,
            // Using a type assertion to add a custom property
            ...(optionId ? { userVoted: optionId } as any : {})
          };
          
          // Update cached poll
          await offlineDBService.updateCachedPoll(updatedPoll);
          
          return updatedPoll;
        }
        
        return null;
      }
    } catch (error) {
      console.error('Error submitting poll vote:', error);
      return null;
    }
  }
  
  /**
   * Get predictions for a contest
   */
  async getPredictions(contestId: string): Promise<Prediction[]> {
    try {
      if (navigator.onLine) {
        const response = await fetch(`/api/contests/${contestId}/predictions`);
        if (!response.ok) {
          throw new Error('Failed to fetch predictions');
        }
        const predictions = await response.json();
        
        // Cache predictions for offline use
        await offlineDBService.cachePredictions(predictions);
        
        return predictions;
      } else {
        // Get cached predictions from offline storage
        const cachedPredictions = await offlineDBService.getCachedPredictions(contestId);
        return cachedPredictions || [];
      }
    } catch (error) {
      console.error('Error fetching predictions:', error);
      
      // Try to get cached predictions as fallback
      const cachedPredictions = await offlineDBService.getCachedPredictions(contestId);
      return cachedPredictions || [];
    }
  }
  
  /**
   * Get user's predictions
   */
  async getUserPredictions(userId: string, contestId?: string): Promise<Prediction[]> {
    try {
      if (navigator.onLine) {
        const url = contestId 
          ? `/api/users/${userId}/predictions?contestId=${contestId}`
          : `/api/users/${userId}/predictions`;
          
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Failed to fetch user predictions');
        }
        
        return await response.json();
      } else {
        // Get cached user predictions from offline storage
        const cachedPredictions = await offlineDBService.getUserPredictions(userId, contestId);
        return cachedPredictions || [];
      }
    } catch (error) {
      console.error('Error fetching user predictions:', error);
      
      // Try to get cached user predictions as fallback
      const cachedPredictions = await offlineDBService.getUserPredictions(userId, contestId);
      return cachedPredictions || [];
    }
  }
  
  /**
   * Submit a prediction
   */
  async submitPrediction(prediction: Omit<Prediction, 'id' | 'createdAt' | 'points' | 'result'>): Promise<Prediction> {
    try {
      const predictionData = {
        id: `pred_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`, // Generate an ID
        ...prediction,
        points: 0,
        timestamp: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        result: 'pending' as 'correct' | 'incorrect' | 'pending',
        predictionType: 'winner' as 'winner' | 'runnerUp' | 'eliminated' | 'custom', // Default prediction type
        confidence: prediction.confidence || 50 // Default confidence if not provided
      };

      if (navigator.onLine) {
        const response = await fetch(`/api/contests/${prediction.contestId}/predictions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(predictionData),
        });

        if (!response.ok) {
          throw new Error('Failed to submit prediction');
        }

        const createdPrediction = await response.json();
        await offlineDBService.cachePredictions([createdPrediction]);
        return createdPrediction;
      } else {
        // Save prediction locally for sync later
        const newPrediction = await offlineDBService.savePrediction({
          ...predictionData,
          id: `local_${Date.now()}`,
          isSynced: false
        });
        return newPrediction;
      }
    } catch (error) {
      console.error('Error submitting prediction:', error);
      throw error;
    }
  }
  
  /**
   * Get contestants for a contest
   */
  async getContestants(contestId: string): Promise<Contestant[]> {
    try {
      if (navigator.onLine) {
        const response = await fetch(`/api/contests/${contestId}/contestants`);
        if (!response.ok) {
          throw new Error('Failed to fetch contestants');
        }
        const contestants = await response.json();
        
        // Cache contestants for offline use
        await offlineDBService.cacheContestants(contestId, contestants);
        
        return contestants;
      } else {
        // Get cached contestants from offline storage
        const cachedContestants = await offlineDBService.getCachedContestants(contestId);
        return cachedContestants || [];
      }
    } catch (error) {
      console.error('Error fetching contestants:', error);
      
      // Try to get cached contestants as fallback
      const cachedContestants = await offlineDBService.getCachedContestants(contestId);
      return cachedContestants || [];
    }
  }
  
  /**
   * Get prediction leaderboard for a contest
   */
  async getPredictionLeaderboard(contestId: string, limit: number = 10): Promise<{
    userId: string;
    username: string;
    avatarUrl?: string;
    correctPredictions: number;
    totalPredictions: number;
    points: number;
  }[]> {
    try {
      if (navigator.onLine) {
        const response = await fetch(`/api/contests/${contestId}/prediction-leaderboard?limit=${limit}`);
        if (!response.ok) {
          throw new Error('Failed to fetch prediction leaderboard');
        }
        return await response.json();
      } else {
        // Return empty leaderboard when offline
        return [];
      }
    } catch (error) {
      console.error('Error fetching prediction leaderboard:', error);
      return [];
    }
  }
  
  /**
   * Sync offline data with server when back online
   */
  async syncOfflineData(): Promise<void> {
    try {
      // Only sync if online
      if (!navigator.onLine) {
        return;
      }
      
      // Sync poll votes
      const pendingVotes = await offlineDBService.getPendingPollVotes();
      for (const vote of pendingVotes) {
        try {
          await this.submitPollVote(vote.pollId, vote.optionId);
          await offlineDBService.removePendingPollVote(vote.id);
        } catch (error) {
          console.error('Error syncing poll vote:', error);
        }
      }
      
      // Sync pending polls
      const pendingPolls = await offlineDBService.getPendingPolls();
      for (const poll of pendingPolls) {
        try {
          const { id, ...pollData } = poll;
          const { contestId, question, options, endDate, isPublic } = pollData as any;
          await this.createPoll(contestId, question, options, new Date(endDate), isPublic);
          await offlineDBService.removePendingPoll(id);
        } catch (error) {
          console.error('Error syncing poll:', error);
        }
      }
      
      // Sync predictions
      const pendingPredictions = await offlineDBService.getPendingPredictions();
      for (const prediction of pendingPredictions) {
        try {
          const { id, createdAt, points, ...predictionData } = prediction;
          await this.submitPrediction(predictionData);
          await offlineDBService.removePendingPrediction(id);
        } catch (error) {
          console.error('Error syncing prediction:', error);
        }
      }
    } catch (error) {
      console.error('Error syncing offline data:', error);
    }
  }
}

// Export singleton instance
const interactiveService = InteractiveService.getInstance();
export default interactiveService;
