/**
 * API Service - Handles all API communication with the backend
 * Falls back to OfflineDBService when the external API is unavailable
 */

import { Contest, Contestant, offlineDBService } from './OfflineDBService';
import { Poll, Prediction } from './OfflineDBService';
import { mockContestsData, getActiveContests, getPastContests } from '../data/mockContestsData';

// API configuration - using Vite's import.meta.env
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://api.votestash.com';

// Flag to determine if we should use offline mode
const USE_OFFLINE_MODE = true; // Set to true to force offline mode

// Request options type
interface RequestOptions {
  method: string;
  headers: Record<string, string>;
  body?: string;
}

// Error response type
interface ErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
}

class ApiService {
  private token: string | null = null;

  constructor() {
    // Try to load token from localStorage on initialization
    this.token = localStorage.getItem('auth_token');
  }

  /**
   * Set the authentication token
   */
  setToken(token: string): void {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  /**
   * Clear the authentication token
   */
  clearToken(): void {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.token;
  }

  /**
   * Create request headers
   */
  private createHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  /**
   * Handle API response
   */
  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorData: ErrorResponse = await response.json().catch(() => ({
        message: 'An unknown error occurred',
      }));
      
      throw new Error(errorData.message || `API error: ${response.status}`);
    }

    // For 204 No Content responses
    if (response.status === 204) {
      return {} as T;
    }

    return response.json();
  }

  /**
   * Generic request method
   */
  private async request<T>(endpoint: string, options: RequestOptions): Promise<T> {
    // If we're in offline mode, let the specific methods handle the mock data
    if (USE_OFFLINE_MODE) {
      throw new Error('Offline mode enabled, using mock data');
    }
    
    const url = `${API_BASE_URL}${endpoint}`;
    
    try {
      const response = await fetch(url, options);
      
      if (!response.ok) {
        const errorData: ErrorResponse = await response.json().catch(() => ({ message: `API error: ${response.status}` }));
        throw new Error(errorData.message || `API error: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      // We'll let the specific methods handle fallbacks
      throw error;
    }
  }

  /**
   * GET request
   */
  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'GET',
      headers: this.createHeaders(),
    });
  }

  /**
   * POST request
   */
  async post<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      headers: this.createHeaders(),
      body: JSON.stringify(data),
    });
  }

  /**
   * PUT request
   */
  async put<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      headers: this.createHeaders(),
      body: JSON.stringify(data),
    });
  }

  /**
   * PATCH request
   */
  async patch<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      headers: this.createHeaders(),
      body: JSON.stringify(data),
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
      headers: this.createHeaders(),
    });
  }

  // Authentication endpoints

  /**
   * Register a new user
   */
  async register(userData: {
    name: string;
    email: string;
    password: string;
    passwordConfirmation: string;
  }): Promise<{ user: any; token: string }> {
    const response = await this.post<{ user: any; token: string }>('/auth/register', userData);
    this.setToken(response.token);
    return response;
  }

  /**
   * Login user
   */
  async login(credentials: {
    email: string;
    password: string;
  }): Promise<{ user: any; token: string }> {
    const response = await this.post<{ user: any; token: string }>('/auth/login', credentials);
    this.setToken(response.token);
    return response;
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    if (this.isAuthenticated()) {
      await this.post<void>('/auth/logout', {});
      this.clearToken();
    }
  }

  /**
   * Request password reset
   */
  async forgotPassword(email: string): Promise<{ message: string }> {
    return this.post<{ message: string }>('/auth/forgot-password', { email });
  }

  /**
   * Reset password
   */
  async resetPassword(data: {
    token: string;
    email: string;
    password: string;
    passwordConfirmation: string;
  }): Promise<{ message: string }> {
    return this.post<{ message: string }>('/auth/reset-password', data);
  }

  /**
   * Verify email
   */
  async verifyEmail(token: string): Promise<{ message: string }> {
    return this.get<{ message: string }>(`/auth/verify-email/${token}`);
  }

  // Contest endpoints

  /**
   * Get all contests
   */
  async getContests(params?: {
    page?: number;
    perPage?: number;
    category?: string;
    search?: string;
    sort?: string;
    status?: 'active' | 'past';
  }): Promise<{ data: Contest[]; meta: any }> {
    // If we're in offline mode, use mock data
    if (USE_OFFLINE_MODE) {
      console.log('Using offline mock data for contests');
      let contests: Contest[];
      
      // Filter by status if provided
      if (params?.status === 'active') {
        contests = getActiveContests();
      } else if (params?.status === 'past') {
        contests = getPastContests();
      } else {
        contests = mockContestsData;
      }
      
      // Apply category filter if provided
      if (params?.category) {
        contests = contests.filter(c => c.category.toLowerCase() === params.category?.toLowerCase());
      }
      
      // Apply search filter if provided
      if (params?.search) {
        const searchLower = params.search.toLowerCase();
        contests = contests.filter(c => 
          c.title.toLowerCase().includes(searchLower) || 
          c.description.toLowerCase().includes(searchLower)
        );
      }
      
      // Return mock data in the expected format
      return Promise.resolve({
        data: contests,
        meta: {
          total: contests.length,
          per_page: params?.perPage || contests.length,
          current_page: params?.page || 1,
          last_page: 1,
          from: 1,
          to: contests.length
        }
      });
    }
    
    // Otherwise, use the API
    const queryParams = new URLSearchParams();
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
    return this.get<{ data: Contest[]; meta: any }>(`/contests${query}`).catch(error => {
      console.warn('API request failed, falling back to mock data', error);
      
      // Fall back to mock data if the API request fails
      return {
        data: mockContestsData,
        meta: {
          total: mockContestsData.length,
          per_page: params?.perPage || mockContestsData.length,
          current_page: params?.page || 1,
          last_page: 1,
          from: 1,
          to: mockContestsData.length
        }
      };
    });
  }

  /**
   * Get contest by ID
   */
  async getContest(id: string): Promise<Contest> {
    if (USE_OFFLINE_MODE) {
      console.log('Using offline mock data for contest', id);
      const contest = mockContestsData.find(c => c.id === id);
      
      if (!contest) {
        return Promise.reject(new Error(`Contest with ID ${id} not found`));
      }
      
      return Promise.resolve(contest);
    }
    
    return this.get<Contest>(`/contests/${id}`).catch(error => {
      console.warn('API request failed, falling back to mock data', error);
      
      // Fall back to mock data if the API request fails
      const contest = mockContestsData.find(c => c.id === id);
      
      if (!contest) {
        throw new Error(`Contest with ID ${id} not found`);
      }
      
      return contest;
    });
  }

  /**
   * Create a new contest
   */
  async createContest(contestData: Partial<Contest>): Promise<Contest> {
    return this.post<Contest>('/contests', contestData);
  }

  /**
   * Update a contest
   */
  async updateContest(id: string, contestData: Partial<Contest>): Promise<Contest> {
    return this.put<Contest>(`/contests/${id}`, contestData);
  }

  /**
   * Delete a contest
   */
  async deleteContest(id: string): Promise<void> {
    return this.delete<void>(`/contests/${id}`);
  }

  // Contestant endpoints

  /**
   * Get contestants for a contest
   */
  async getContestants(contestId: string): Promise<Contestant[]> {
    return this.get<Contestant[]>(`/contests/${contestId}/contestants`);
  }

  /**
   * Add a contestant to a contest
   */
  async addContestant(contestId: string, contestantData: Partial<Contestant>): Promise<Contestant> {
    return this.post<Contestant>(`/contests/${contestId}/contestants`, contestantData);
  }

  /**
   * Update a contestant
   */
  async updateContestant(contestId: string, contestantId: string, contestantData: Partial<Contestant>): Promise<Contestant> {
    return this.put<Contestant>(`/contests/${contestId}/contestants/${contestantId}`, contestantData);
  }

  /**
   * Delete a contestant
   */
  async deleteContestant(contestId: string, contestantId: string): Promise<void> {
    return this.delete<void>(`/contests/${contestId}/contestants/${contestantId}`);
  }

  // Vote endpoints

  /**
   * Submit a vote
   */
  async submitVote(contestId: string, contestantId: string, voteCount: number = 1): Promise<{ success: boolean }> {
    return this.post<{ success: boolean }>(`/contests/${contestId}/vote`, {
      contestantId,
      voteCount,
    });
  }

  // Poll endpoints

  /**
   * Get polls for a contest
   */
  async getPolls(contestId: string): Promise<Poll[]> {
    return this.get<Poll[]>(`/contests/${contestId}/polls`);
  }

  /**
   * Create a poll
   */
  async createPoll(contestId: string, pollData: Partial<Poll>): Promise<Poll> {
    return this.post<Poll>(`/contests/${contestId}/polls`, pollData);
  }

  /**
   * Submit a poll vote
   */
  async submitPollVote(pollId: string, optionId: string): Promise<{ success: boolean; updatedPoll: Poll }> {
    return this.post<{ success: boolean; updatedPoll: Poll }>(`/polls/${pollId}/vote`, {
      optionId,
    });
  }

  // Prediction endpoints

  /**
   * Get predictions for a contest
   */
  async getPredictions(contestId: string): Promise<Prediction[]> {
    return this.get<Prediction[]>(`/contests/${contestId}/predictions`);
  }

  /**
   * Submit a prediction
   */
  async submitPrediction(predictionData: Partial<Prediction>): Promise<Prediction> {
    return this.post<Prediction>('/predictions', predictionData);
  }

  // User endpoints

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<any> {
    return this.get<any>('/user');
  }

  /**
   * Update user profile
   */
  async updateProfile(userData: any): Promise<any> {
    return this.put<any>('/user', userData);
  }

  // Payment endpoints

  /**
   * Get available vote packages
   */
  async getVotePackages(): Promise<any[]> {
    return this.get<any[]>('/vote-packages');
  }

  /**
   * Create payment intent
   */
  async createPaymentIntent(packageId: string, quantity: number = 1): Promise<{ clientSecret: string }> {
    return this.post<{ clientSecret: string }>('/payments/create-intent', {
      packageId,
      quantity,
    });
  }

  /**
   * Get subscription plans
   */
  async getSubscriptionPlans(): Promise<any[]> {
    return this.get<any[]>('/subscription-plans');
  }

  /**
   * Create subscription
   */
  async createSubscription(planId: string): Promise<{ subscriptionId: string; clientSecret: string }> {
    return this.post<{ subscriptionId: string; clientSecret: string }>('/subscriptions', {
      planId,
    });
  }

  /**
   * Cancel subscription
   */
  async cancelSubscription(subscriptionId: string): Promise<{ success: boolean }> {
    return this.delete<{ success: boolean }>(`/subscriptions/${subscriptionId}`);
  }
}

// Export a singleton instance
export const apiService = new ApiService();
export default apiService;
