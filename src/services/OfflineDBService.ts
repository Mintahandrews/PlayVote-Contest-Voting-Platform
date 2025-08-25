/**
 * OfflineDBService - Manages IndexedDB for offline data storage and synchronization
 */

export interface Contest {
  id: string;
  title: string;
  description: string;
  category: string;
  startDate: string;
  endDate: string;
  organizerId: string;
  organizerName: string;
  imageUrl?: string;
  contestants: Contestant[];
  isActive: boolean;
  votingType: string;
  totalVotes: number;
  // Additional properties from contestsData.ts
  thumbnail: string;
  contestType: 'mvp' | 'allstar';
  mediaType: 'video' | 'photo';
  hasDivisions: boolean;
  divisions?: {
    id: string;
    name: string;
    description?: string;
  }[];
  isPaid: boolean;
  pricePerVote?: number;
  sportType: string;
  featured: boolean;
}

export interface Contestant {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  contestId?: string;
  votes: number;
  rank?: number;
  stats?: {
    [key: string]: number | string;
  };
  // Additional properties from contestsData.ts
  team: string;
  media: {
    id: string;
    url: string;
    type: 'image' | 'video';
    thumbnailUrl?: string;
  }[];
  divisionId?: string;
}

export interface OfflineVote {
  id: string;
  userId: string;
  contestId: string;
  contestantId: string;
  contestantName: string;
  timestamp: string;
  voteCount: number;
  createdOffline: boolean;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  contestId: string;
  contestantId?: string;
  parentCommentId?: string;
  content: string;
  timestamp: string;
  likes: number;
  createdOffline: boolean;
  isLiked?: boolean;
}

export interface Poll {
  id: string;
  contestId: string;
  question: string;
  options: PollOption[];
  endDate: string;
  createdBy?: string;
  isPublic?: boolean;
  isActive: boolean;
  totalVotes: number;
  createdAt: string;
  isSynced?: boolean;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface PollVote {
  id: string;
  pollId: string;
  optionId: string;
  userId: string;
  timestamp: string;
}

export interface Prediction {
  id: string;
  contestId: string;
  contestantId: string;
  userId: string;
  confidence: number;
  notes?: string;
  timestamp: string;
  predictionType: 'winner' | 'runnerUp' | 'eliminated' | 'custom';
  points: number;
  createdAt: string;
  result?: 'correct' | 'incorrect' | 'pending';
  isSynced?: boolean;
}

class OfflineDBService {
  private readonly DB_NAME = 'VoteStashDB';
  private readonly DB_VERSION = 2; // Increased version to handle schema updates
  private db: IDBDatabase | null = null;
  
  /**
   * Initialize the database
   */
  async initialize(): Promise<boolean> {
    try {
      this.db = await this.openDatabase();
      return true;
    } catch (error) {
      console.error('Failed to initialize offline database:', error);
      return false;
    }
  }
  
  /**
   * Open the IndexedDB database
   */
  private openDatabase(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB is not supported in this browser'));
        return;
      }
      
      const request = window.indexedDB.open(this.DB_NAME, this.DB_VERSION);
      
      request.onerror = () => {
        reject(new Error('Error opening database'));
      };
      
      request.onsuccess = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        resolve(db);
      };
      
      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        // Create object stores if they don't exist
        if (!db.objectStoreNames.contains('contests')) {
          const contestStore = db.createObjectStore('contests', { keyPath: 'id' });
          contestStore.createIndex('category', 'category', { unique: false });
          contestStore.createIndex('endDate', 'endDate', { unique: false });
          contestStore.createIndex('isActive', 'isActive', { unique: false });
        }
        
        if (!db.objectStoreNames.contains('contestants')) {
          const contestantStore = db.createObjectStore('contestants', { keyPath: 'id' });
          contestantStore.createIndex('contestId', 'contestId', { unique: false });
        }
        
        if (!db.objectStoreNames.contains('offlineVotes')) {
          const voteStore = db.createObjectStore('offlineVotes', { keyPath: 'id' });
          voteStore.createIndex('contestId', 'contestId', { unique: false });
          voteStore.createIndex('timestamp', 'timestamp', { unique: false });
        }
        
        if (!db.objectStoreNames.contains('comments')) {
          const commentStore = db.createObjectStore('comments', { keyPath: 'id' });
          commentStore.createIndex('contestId', 'contestId', { unique: false });
          commentStore.createIndex('contestantId', 'contestantId', { unique: false });
          commentStore.createIndex('parentCommentId', 'parentCommentId', { unique: false });
          commentStore.createIndex('timestamp', 'timestamp', { unique: false });
        }
        
        if (!db.objectStoreNames.contains('favorites')) {
          db.createObjectStore('favorites', { keyPath: 'id' });
        }
        
        if (!db.objectStoreNames.contains('userPreferences')) {
          db.createObjectStore('userPreferences', { keyPath: 'id' });
        }
        
        // New stores for interactive features
        if (!db.objectStoreNames.contains('polls')) {
          const pollStore = db.createObjectStore('polls', { keyPath: 'id' });
          pollStore.createIndex('contestId', 'contestId', { unique: false });
          pollStore.createIndex('isActive', 'isActive', { unique: false });
          pollStore.createIndex('createdAt', 'createdAt', { unique: false });
        }
        
        if (!db.objectStoreNames.contains('pollVotes')) {
          const pollVoteStore = db.createObjectStore('pollVotes', { keyPath: 'id' });
          pollVoteStore.createIndex('pollId', 'pollId', { unique: false });
          pollVoteStore.createIndex('userId', 'userId', { unique: false });
        }
        
        if (!db.objectStoreNames.contains('predictions')) {
          const predictionStore = db.createObjectStore('predictions', { keyPath: 'id' });
          predictionStore.createIndex('contestId', 'contestId', { unique: false });
          predictionStore.createIndex('userId', 'userId', { unique: false });
          predictionStore.createIndex('predictionType', 'predictionType', { unique: false });
        }
      };
    });
  }
  
  /**
   * Generic method to add an item to a store
   */
  private async addItem<T>(storeName: string, item: T): Promise<T> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      
      const transaction = this.db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.add(item);
      
      request.onsuccess = () => {
        resolve(item);
      };
      
      request.onerror = () => {
        reject(new Error(`Failed to add item to ${storeName}`));
      };
    });
  }
  
  /**
   * Generic method to update an item in a store
   */
  private async updateItem<T>(storeName: string, item: T): Promise<T> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      
      const transaction = this.db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put(item);
      
      request.onsuccess = () => {
        resolve(item);
      };
      
      request.onerror = () => {
        reject(new Error(`Failed to update item in ${storeName}`));
      };
    });
  }
  
  /**
   * Generic method to get an item from a store by ID
   */
  private async getItem<T>(storeName: string, id: string): Promise<T | null> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      
      const transaction = this.db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(id);
      
      request.onsuccess = () => {
        resolve(request.result || null);
      };
      
      request.onerror = () => {
        reject(new Error(`Failed to get item from ${storeName}`));
      };
    });
  }
  
  /**
   * Generic method to get all items from a store
   */
  private async getAllItems<T>(storeName: string): Promise<T[]> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      
      const transaction = this.db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();
      
      request.onsuccess = () => {
        resolve(request.result || []);
      };
      
      request.onerror = () => {
        reject(new Error(`Failed to get all items from ${storeName}`));
      };
    });
  }
  
  /**
   * Generic method to delete an item from a store
   */
  private async deleteItem(storeName: string, id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      
      const transaction = this.db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(id);
      
      request.onsuccess = () => {
        resolve();
      };
      
      request.onerror = () => {
        reject(new Error(`Failed to delete item from ${storeName}`));
      };
    });
  }
  
  /**
   * Generic method to get items by index
   */
  private async getItemsByIndex<T>(
    storeName: string, 
    indexName: string, 
    value: IDBValidKey
  ): Promise<T[]> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      
      const transaction = this.db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const index = store.index(indexName);
      const request = index.getAll(value);
      
      request.onsuccess = () => {
        resolve(request.result || []);
      };
      
      request.onerror = () => {
        reject(new Error(`Failed to get items by index from ${storeName}`));
      };
    });
  }
  
  // Contest methods
  
  /**
   * Save a contest to offline storage
   */
  async saveContest(contest: Contest): Promise<Contest> {
    const existingContest = await this.getContest(contest.id);
    
    if (existingContest) {
      return this.updateItem<Contest>('contests', contest);
    } else {
      return this.addItem<Contest>('contests', contest);
    }
  }
  
  /**
   * Get a contest by ID
   */
  async getContest(id: string): Promise<Contest | null> {
    return this.getItem<Contest>('contests', id);
  }
  
  /**
   * Get all contests
   */
  async getAllContests(): Promise<Contest[]> {
    return this.getAllItems<Contest>('contests');
  }
  
  /**
   * Get contests by category
   */
  async getContestsByCategory(category: string): Promise<Contest[]> {
    return this.getItemsByIndex<Contest>('contests', 'category', category);
  }
  
  /**
   * Get active contests
   */
  async getActiveContests(): Promise<Contest[]> {
    return this.getItemsByIndex<Contest>('contests', 'isActive', 1); // Using 1 instead of true for IDBValidKey compatibility
  }
  
  // Contestant methods
  
  /**
   * Save a contestant to offline storage
   */
  async saveContestant(contestant: Contestant): Promise<Contestant> {
    const existingContestant = await this.getContestant(contestant.id);
    
    if (existingContestant) {
      return this.updateItem<Contestant>('contestants', contestant);
    } else {
      return this.addItem<Contestant>('contestants', contestant);
    }
  }
  
  /**
   * Get a contestant by ID
   */
  async getContestant(id: string): Promise<Contestant | null> {
    return this.getItem<Contestant>('contestants', id);
  }
  
  /**
   * Get contestants by contest ID
   */
  async getContestantsByContest(contestId: string): Promise<Contestant[]> {
    return this.getItemsByIndex<Contestant>('contestants', 'contestId', contestId);
  }
  
  // Offline vote methods
  
  /**
   * Save an offline vote
   */
  async saveOfflineVote(vote: OfflineVote): Promise<OfflineVote> {
    vote.createdOffline = true;
    return this.addItem<OfflineVote>('offlineVotes', vote);
  }
  
  /**
   * Get all offline votes
   */
  async getOfflineVotes(): Promise<OfflineVote[]> {
    return this.getAllItems<OfflineVote>('offlineVotes');
  }
  
  /**
   * Delete an offline vote after it's been synced
   */
  async deleteOfflineVote(id: string): Promise<void> {
    return this.deleteItem('offlineVotes', id);
  }
  
  // Comment methods
  
  /**
   * Save an offline comment
   */
  async saveOfflineComment(comment: Comment): Promise<Comment> {
    comment.createdOffline = true;
    return this.addItem<Comment>('comments', comment);
  }
  
  /**
   * Get comments by contest ID
   */
  async getCommentsByContest(contestId: string): Promise<Comment[]> {
    return this.getItemsByIndex<Comment>('comments', 'contestId', contestId);
  }
  
  /**
   * Get comments by contestant ID
   */
  async getCommentsByContestant(contestantId: string): Promise<Comment[]> {
    return this.getItemsByIndex<Comment>('comments', 'contestantId', contestantId);
  }
  
  /**
   * Delete an offline comment after it's been synced
   */
  async deleteOfflineComment(id: string): Promise<void> {
    return this.deleteItem('comments', id);
  }
  
  // Favorites methods
  
  /**
   * Add a contest to favorites
   */
  async addToFavorites(contestId: string): Promise<void> {
    const favorite = {
      id: contestId,
      timestamp: new Date().toISOString()
    };
    
    await this.addItem('favorites', favorite);
  }
  
  /**
   * Remove a contest from favorites
   */
  async removeFromFavorites(contestId: string): Promise<void> {
    await this.deleteItem('favorites', contestId);
  }
  
  /**
   * Check if a contest is in favorites
   */
  async isInFavorites(contestId: string): Promise<boolean> {
    const favorite = await this.getItem('favorites', contestId);
    return !!favorite;
  }
  
  /**
   * Get all favorite contest IDs
   */
  async getFavoriteIds(): Promise<string[]> {
    const favorites = await this.getAllItems<{ id: string }>('favorites');
    return favorites.map(fav => fav.id);
  }
  
  // Sync methods
  
  /**
   * Sync offline votes with the server
   */
  async syncOfflineVotes(): Promise<boolean> {
    try {
      const offlineVotes = await this.getOfflineVotes();
      
      if (offlineVotes.length === 0) {
        return true;
      }
      
      // Check if we're online
      if (!navigator.onLine) {
        return false;
      }
      
      // Register a background sync if available
      if ('serviceWorker' in navigator && 'SyncManager' in window) {
        const registration = await navigator.serviceWorker.ready;
        // Use type assertion for ServiceWorkerRegistration with sync capability
        await (registration as any).sync.register('sync-votes');
        return true;
      }
      
      // Otherwise, try to sync manually
      for (const vote of offlineVotes) {
        try {
          const response = await fetch('/api/votes/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(vote)
          });
          
          if (response.ok) {
            await this.deleteOfflineVote(vote.id);
          }
        } catch (error) {
          console.error('Failed to sync vote:', error);
        }
      }
      
      return true;
    } catch (error) {
      console.error('Error syncing offline votes:', error);
      return false;
    }
  }
  
  /**
   * Sync offline comments with the server
   */
  async syncOfflineComments(): Promise<boolean> {
    try {
      const comments = await this.getAllItems<Comment>('comments');
      const offlineComments = comments.filter(comment => comment.createdOffline);
      
      if (offlineComments.length === 0) {
        return true;
      }
      
      // Check if we're online
      if (!navigator.onLine) {
        return false;
      }
      
      // Try to sync manually
      for (const comment of offlineComments) {
        try {
          const response = await fetch('/api/comments/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(comment)
          });
          
          if (response.ok) {
            await this.deleteOfflineComment(comment.id);
          }
        } catch (error) {
          console.error('Failed to sync comment:', error);
        }
      }
      
      return true;
    } catch (error) {
      console.error('Error syncing offline comments:', error);
      return false;
    }
  }
  
  /**
   * Clear all data from the database
   */
  async clearAllData(): Promise<void> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }
    
    const storeNames = Array.from(this.db.objectStoreNames);
    
    for (const storeName of storeNames) {
      const transaction = this.db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      store.clear();
    }
  }

  // Poll methods
  
  /**
   * Cache polls for offline use
   */
  async cachePolls(polls: Poll[]): Promise<void> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }
    
    const transaction = this.db.transaction('polls', 'readwrite');
    const store = transaction.objectStore('polls');
    
    return new Promise((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(new Error('Failed to cache polls'));
      
      polls.forEach(poll => {
        store.put(poll);
      });
    });
  }
  
  /**
   * Get cached polls for a contest
   */
  async getCachedPolls(contestId: string): Promise<Poll[]> {
    return this.getItemsByIndex<Poll>('polls', 'contestId', contestId);
  }
  
  /**
   * Get a cached poll by ID
   */
  async getCachedPoll(pollId: string): Promise<Poll | null> {
    return this.getItem<Poll>('polls', pollId);
  }
  
  /**
   * Update a cached poll
   */
  async updateCachedPoll(poll: Poll): Promise<Poll> {
    return this.updateItem<Poll>('polls', poll);
  }
  
  /**
   * Save a pending poll for later sync
   */
  async savePendingPoll(poll: Poll): Promise<Poll> {
    return this.addItem<Poll>('polls', poll);
  }
  
  /**
   * Get all pending polls
   */
  async getPendingPolls(): Promise<Poll[]> {
    return this.getAllItems<Poll>('polls').then(polls => 
      polls.filter(poll => poll.id.startsWith('local-'))
    );
  }
  
  /**
   * Remove a pending poll
   */
  async removePendingPoll(pollId: string): Promise<void> {
    return this.deleteItem('polls', pollId);
  }
  
  /**
   * Save a poll vote for later sync
   */
  async savePollVote(pollId: string, optionId: string, userId: string): Promise<PollVote> {
    const vote: PollVote = {
      id: `vote-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      pollId,
      optionId,
      userId,
      timestamp: new Date().toISOString()
    };
    
    return this.addItem<PollVote>('pollVotes', vote);
  }
  
  /**
   * Get pending poll votes
   */
  async getPendingPollVotes(): Promise<PollVote[]> {
    return this.getAllItems<PollVote>('pollVotes');
  }
  
  /**
   * Remove a pending poll vote
   */
  async removePendingPollVote(voteId: string): Promise<void> {
    return this.deleteItem('pollVotes', voteId);
  }
  
  /**
   * Get user's vote for a poll
   */
  async getUserPollVote(pollId: string, userId: string): Promise<PollVote | null> {
    const votes = await this.getItemsByIndex<PollVote>('pollVotes', 'pollId', pollId);
    return votes.find(vote => vote.userId === userId) || null;
  }
  
  // Prediction methods
  
  /**
   * Cache predictions for offline use
   */
  async cachePredictions(predictions: Prediction[]): Promise<void> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }
    
    const transaction = this.db.transaction('predictions', 'readwrite');
    const store = transaction.objectStore('predictions');
    
    return new Promise((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(new Error('Failed to cache predictions'));
      
      predictions.forEach(prediction => {
        store.put(prediction);
      });
    });
  }
  
  /**
   * Get cached predictions for a contest
   */
  async getCachedPredictions(contestId: string): Promise<Prediction[]> {
    return this.getItemsByIndex<Prediction>('predictions', 'contestId', contestId);
  }
  
  /**
   * Get user predictions
   */
  async getUserPredictions(userId: string, contestId?: string): Promise<Prediction[]> {
    const predictions = await this.getItemsByIndex<Prediction>('predictions', 'userId', userId);
    
    if (contestId) {
      return predictions.filter(p => p.contestId === contestId);
    }
    
    return predictions;
  }
  
  /**
   * Save a prediction
   */
  async savePrediction(prediction: Prediction): Promise<Prediction> {
    return this.addItem<Prediction>('predictions', prediction);
  }
  
  /**
   * Get pending predictions
   */
  async getPendingPredictions(): Promise<Prediction[]> {
    return this.getAllItems<Prediction>('predictions').then(predictions => 
      predictions.filter(prediction => prediction.id.startsWith('local-'))
    );
  }
  
  /**
   * Remove a pending prediction
   */
  async removePendingPrediction(predictionId: string): Promise<void> {
    return this.deleteItem('predictions', predictionId);
  }
  
  /**
   * Cache contestants for a contest
   */
  async cacheContestants(_contestId: string, contestants: Contestant[]): Promise<void> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }
    
    const transaction = this.db.transaction('contestants', 'readwrite');
    const store = transaction.objectStore('contestants');
    
    return new Promise((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(new Error('Failed to cache contestants'));
      
      contestants.forEach(contestant => {
        store.put(contestant);
      });
    });
  }
  
  /**
   * Get cached contestants for a contest
   */
  async getCachedContestants(contestId: string): Promise<Contestant[]> {
    return this.getItemsByIndex<Contestant>('contestants', 'contestId', contestId);
  }

  /**
   * Sync offline polls with the server
   */
  async syncOfflinePolls(): Promise<boolean> {
    try {
      const pendingPolls = await this.getPendingPolls();
      
      if (pendingPolls.length === 0) {
        return true;
      }
      
      // Check if we're online
      if (!navigator.onLine) {
        return false;
      }
      
      // Register a background sync if available
      if ('serviceWorker' in navigator && 'SyncManager' in window) {
        const registration = await navigator.serviceWorker.ready;
        // Use type assertion for ServiceWorkerRegistration with sync capability
        await (registration as any).sync.register('sync-polls');
        return true;
      }
      
      // Otherwise, try to sync manually
      for (const poll of pendingPolls) {
        try {
          const response = await fetch('/api/polls/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(poll)
          });
          
          if (response.ok) {
            const serverPoll = await response.json();
            // Replace local ID with server ID
            await this.removePendingPoll(poll.id);
            await this.cachePolls([serverPoll]);
          }
        } catch (error) {
          console.error('Failed to sync poll:', error);
        }
      }
      
      return true;
    } catch (error) {
      console.error('Error syncing offline polls:', error);
      return false;
    }
  }
  
  /**
   * Sync offline poll votes with the server
   */
  async syncOfflinePollVotes(): Promise<boolean> {
    try {
      const pendingVotes = await this.getPendingPollVotes();
      
      if (pendingVotes.length === 0) {
        return true;
      }
      
      // Check if we're online
      if (!navigator.onLine) {
        return false;
      }
      
      // Register a background sync if available
      if ('serviceWorker' in navigator && 'SyncManager' in window) {
        const registration = await navigator.serviceWorker.ready;
        // Use type assertion for ServiceWorkerRegistration with sync capability
        await (registration as any).sync.register('sync-poll-votes');
        return true;
      }
      
      // Otherwise, try to sync manually
      for (const vote of pendingVotes) {
        try {
          const response = await fetch('/api/polls/vote', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(vote)
          });
          
          if (response.ok) {
            // Update the poll in cache with new vote counts
            const updatedPoll = await response.json();
            if (updatedPoll) {
              await this.updateCachedPoll(updatedPoll);
            }
            await this.removePendingPollVote(vote.id);
          }
        } catch (error) {
          console.error('Failed to sync poll vote:', error);
        }
      }
      
      return true;
    } catch (error) {
      console.error('Error syncing offline poll votes:', error);
      return false;
    }
  }
  
  /**
   * Sync offline predictions with the server
   */
  async syncOfflinePredictions(): Promise<boolean> {
    try {
      const pendingPredictions = await this.getPendingPredictions();
      
      if (pendingPredictions.length === 0) {
        return true;
      }
      
      // Check if we're online
      if (!navigator.onLine) {
        return false;
      }
      
      // Register a background sync if available
      if ('serviceWorker' in navigator && 'SyncManager' in window) {
        const registration = await navigator.serviceWorker.ready;
        // Use type assertion for ServiceWorkerRegistration with sync capability
        await (registration as any).sync.register('sync-predictions');
        return true;
      }
      
      // Otherwise, try to sync manually
      for (const prediction of pendingPredictions) {
        try {
          const response = await fetch('/api/predictions/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(prediction)
          });
          
          if (response.ok) {
            const serverPrediction = await response.json();
            // Replace local ID with server ID
            await this.removePendingPrediction(prediction.id);
            await this.cachePredictions([serverPrediction]);
          }
        } catch (error) {
          console.error('Failed to sync prediction:', error);
        }
      }
      
      return true;
    } catch (error) {
      console.error('Error syncing offline predictions:', error);
      return false;
    }
  }
  
  /**
   * Sync all offline data with the server
   */
  async syncAllOfflineData(): Promise<boolean> {
    try {
      const votesSync = await this.syncOfflineVotes();
      const commentsSync = await this.syncOfflineComments();
      const pollsSync = await this.syncOfflinePolls();
      const pollVotesSync = await this.syncOfflinePollVotes();
      const predictionsSync = await this.syncOfflinePredictions();
      
      // Return true only if all syncs were successful
      return votesSync && commentsSync && pollsSync && pollVotesSync && predictionsSync;
    } catch (error) {
      console.error('Error syncing all offline data:', error);
      return false;
    }
  }
}

// Export a singleton instance
export const offlineDBService = new OfflineDBService();
export default offlineDBService;
