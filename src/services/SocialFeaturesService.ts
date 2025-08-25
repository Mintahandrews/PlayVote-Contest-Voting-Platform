import offlineDBService, { Comment } from './OfflineDBService';

export interface User {
  id: string;
  name: string;
  username: string;
  avatarUrl?: string;
  bio?: string;
  joinDate: string;
  totalVotes: number;
  contestsParticipated: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  earnedDate?: string;
}

export interface LeaderboardEntry {
  userId: string;
  userName: string;
  userAvatar?: string;
  rank: number;
  score: number;
  contestsVoted: number;
  votingStreak: number;
  badges: Badge[];
}

export interface SocialShareOptions {
  platform: 'facebook' | 'twitter' | 'instagram' | 'whatsapp' | 'email' | 'copy';
  url: string;
  title: string;
  description?: string;
  imageUrl?: string;
}

export interface CommentFilter {
  contestId?: string;
  contestantId?: string;
  parentCommentId?: string;
  sortBy?: 'newest' | 'oldest' | 'popular';
  limit?: number;
  offset?: number;
}

class SocialFeaturesService {
  /**
   * Post a comment
   */
  async postComment(comment: Omit<Comment, 'id' | 'timestamp' | 'likes' | 'createdOffline'>): Promise<Comment> {
    try {
      // Check if online
      if (navigator.onLine) {
        // Try to post to server
        const response = await fetch('/api/comments', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(comment)
        });
        
        if (response.ok) {
          const savedComment = await response.json();
          return savedComment;
        }
      }
      
      // If offline or server error, save locally
      const offlineComment: Comment = {
        id: `local-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        ...comment,
        timestamp: new Date().toISOString(),
        likes: 0,
        createdOffline: true
      };
      
      return await offlineDBService.saveOfflineComment(offlineComment);
    } catch (error) {
      console.error('Error posting comment:', error);
      
      // Save locally as fallback
      const offlineComment: Comment = {
        id: `local-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        ...comment,
        timestamp: new Date().toISOString(),
        likes: 0,
        createdOffline: true
      };
      
      return await offlineDBService.saveOfflineComment(offlineComment);
    }
  }
  
  /**
   * Get comments with filtering options
   */
  async getComments(filter: CommentFilter): Promise<Comment[]> {
    try {
      // Try to get from server if online
      if (navigator.onLine) {
        const queryParams = new URLSearchParams();
        
        if (filter.contestId) queryParams.append('contestId', filter.contestId);
        if (filter.contestantId) queryParams.append('contestantId', filter.contestantId);
        if (filter.parentCommentId) queryParams.append('parentCommentId', filter.parentCommentId);
        if (filter.sortBy) queryParams.append('sortBy', filter.sortBy);
        if (filter.limit) queryParams.append('limit', filter.limit.toString());
        if (filter.offset) queryParams.append('offset', filter.offset.toString());
        
        const response = await fetch(`/api/comments?${queryParams.toString()}`);
        
        if (response.ok) {
          const comments = await response.json();
          
          // Cache comments locally
          for (const comment of comments) {
            await offlineDBService.saveOfflineComment(comment);
          }
          
          return comments;
        }
      }
      
      // Fallback to local storage
      let comments: Comment[] = [];
      
      if (filter.contestId) {
        comments = await offlineDBService.getCommentsByContest(filter.contestId);
      } else if (filter.contestantId) {
        comments = await offlineDBService.getCommentsByContestant(filter.contestantId);
      }
      
      // Apply filters
      if (filter.parentCommentId) {
        comments = comments.filter(c => c.parentCommentId === filter.parentCommentId);
      }
      
      // Apply sorting
      if (filter.sortBy === 'newest') {
        comments.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      } else if (filter.sortBy === 'oldest') {
        comments.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
      } else if (filter.sortBy === 'popular') {
        comments.sort((a, b) => b.likes - a.likes);
      }
      
      // Apply pagination
      if (filter.limit && filter.offset !== undefined) {
        comments = comments.slice(filter.offset, filter.offset + filter.limit);
      } else if (filter.limit) {
        comments = comments.slice(0, filter.limit);
      }
      
      return comments;
    } catch (error) {
      console.error('Error getting comments:', error);
      return [];
    }
  }
  
  /**
   * Like a comment
   */
  async likeComment(commentId: string): Promise<boolean> {
    try {
      if (navigator.onLine) {
        const response = await fetch(`/api/comments/${commentId}/like`, {
          method: 'POST'
        });
        
        return response.ok;
      }
      
      return false;
    } catch (error) {
      console.error('Error liking comment:', error);
      return false;
    }
  }
  
  /**
   * Unlike a comment
   */
  async unlikeComment(commentId: string): Promise<boolean> {
    try {
      if (navigator.onLine) {
        const response = await fetch(`/api/comments/${commentId}/unlike`, {
          method: 'POST'
        });
        
        return response.ok;
      }
      
      return false;
    } catch (error) {
      console.error('Error unliking comment:', error);
      return false;
    }
  }
  
  /**
   * Delete a comment
   */
  async deleteComment(commentId: string): Promise<boolean> {
    try {
      // Check if it's a local comment
      if (commentId.startsWith('local-')) {
        await offlineDBService.deleteOfflineComment(commentId);
        return true;
      }
      
      if (navigator.onLine) {
        const response = await fetch(`/api/comments/${commentId}`, {
          method: 'DELETE'
        });
        
        return response.ok;
      }
      
      return false;
    } catch (error) {
      console.error('Error deleting comment:', error);
      return false;
    }
  }
  
  /**
   * Share content to social media or other platforms
   */
  async shareContent(options: SocialShareOptions): Promise<boolean> {
    try {
      // Check if Web Share API is available
      if (navigator.share && options.platform !== 'copy') {
        await navigator.share({
          title: options.title,
          text: options.description,
          url: options.url
        });
        
        return true;
      }
      
      // Platform-specific sharing
      switch (options.platform) {
        case 'facebook':
          window.open(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(options.url)}&quote=${encodeURIComponent(options.title)}`,
            '_blank'
          );
          return true;
          
        case 'twitter':
          window.open(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(options.title)}&url=${encodeURIComponent(options.url)}`,
            '_blank'
          );
          return true;
          
        case 'whatsapp':
          window.open(
            `https://wa.me/?text=${encodeURIComponent(`${options.title} ${options.url}`)}`,
            '_blank'
          );
          return true;
          
        case 'email':
          window.location.href = `mailto:?subject=${encodeURIComponent(options.title)}&body=${encodeURIComponent(`${options.description || ''}\n\n${options.url}`)}`;
          return true;
          
        case 'copy':
          await navigator.clipboard.writeText(options.url);
          return true;
          
        default:
          return false;
      }
    } catch (error) {
      console.error('Error sharing content:', error);
      return false;
    }
  }
  
  /**
   * Get fan leaderboard
   */
  async getFanLeaderboard(contestId?: string, limit: number = 10): Promise<LeaderboardEntry[]> {
    try {
      if (navigator.onLine) {
        const url = contestId 
          ? `/api/leaderboard?contestId=${contestId}&limit=${limit}`
          : `/api/leaderboard?limit=${limit}`;
          
        const response = await fetch(url);
        
        if (response.ok) {
          return await response.json();
        }
      }
      
      // Return mock data if offline or error
      return this.getMockLeaderboardData(limit);
    } catch (error) {
      console.error('Error getting leaderboard:', error);
      return this.getMockLeaderboardData(limit);
    }
  }
  
  /**
   * Get user profile
   */
  async getUserProfile(userId: string): Promise<User | null> {
    try {
      if (navigator.onLine) {
        const response = await fetch(`/api/users/${userId}`);
        
        if (response.ok) {
          return await response.json();
        }
      }
      
      return null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  }
  
  /**
   * Follow a user
   */
  async followUser(userId: string): Promise<boolean> {
    try {
      if (navigator.onLine) {
        const response = await fetch(`/api/users/${userId}/follow`, {
          method: 'POST'
        });
        
        return response.ok;
      }
      
      return false;
    } catch (error) {
      console.error('Error following user:', error);
      return false;
    }
  }
  
  /**
   * Unfollow a user
   */
  async unfollowUser(userId: string): Promise<boolean> {
    try {
      if (navigator.onLine) {
        const response = await fetch(`/api/users/${userId}/unfollow`, {
          method: 'POST'
        });
        
        return response.ok;
      }
      
      return false;
    } catch (error) {
      console.error('Error unfollowing user:', error);
      return false;
    }
  }
  
  /**
   * Get mock leaderboard data for offline use
   */
  private getMockLeaderboardData(limit: number): LeaderboardEntry[] {
    const mockLeaderboard: LeaderboardEntry[] = [
      {
        userId: 'user1',
        userName: 'SuperFan123',
        userAvatar: 'https://i.pravatar.cc/150?img=1',
        rank: 1,
        score: 12500,
        contestsVoted: 42,
        votingStreak: 15,
        badges: [
          {
            id: 'badge1',
            name: 'Super Voter',
            description: 'Voted in 50+ contests',
            imageUrl: '/badges/super-voter.png'
          },
          {
            id: 'badge2',
            name: 'Early Bird',
            description: 'Among the first 100 users',
            imageUrl: '/badges/early-bird.png'
          }
        ]
      },
      {
        userId: 'user2',
        userName: 'VoteMaster',
        userAvatar: 'https://i.pravatar.cc/150?img=2',
        rank: 2,
        score: 10800,
        contestsVoted: 38,
        votingStreak: 20,
        badges: [
          {
            id: 'badge3',
            name: 'Streak Master',
            description: 'Maintained a 20-day voting streak',
            imageUrl: '/badges/streak-master.png'
          }
        ]
      },
      {
        userId: 'user3',
        userName: 'SportsFanatic',
        userAvatar: 'https://i.pravatar.cc/150?img=3',
        rank: 3,
        score: 9200,
        contestsVoted: 35,
        votingStreak: 7,
        badges: []
      },
      {
        userId: 'user4',
        userName: 'TeamSpirit',
        userAvatar: 'https://i.pravatar.cc/150?img=4',
        rank: 4,
        score: 8500,
        contestsVoted: 30,
        votingStreak: 5,
        badges: []
      },
      {
        userId: 'user5',
        userName: 'VoteChampion',
        userAvatar: 'https://i.pravatar.cc/150?img=5',
        rank: 5,
        score: 7800,
        contestsVoted: 28,
        votingStreak: 12,
        badges: []
      }
    ];
    
    // Generate more mock data if needed
    if (limit > mockLeaderboard.length) {
      for (let i = mockLeaderboard.length + 1; i <= limit; i++) {
        mockLeaderboard.push({
          userId: `user${i}`,
          userName: `Fan${i}`,
          userAvatar: `https://i.pravatar.cc/150?img=${i + 5}`,
          rank: i,
          score: Math.floor(7500 - (i * 500) + Math.random() * 300),
          contestsVoted: Math.floor(25 - (i * 2) + Math.random() * 5),
          votingStreak: Math.floor(Math.random() * 10),
          badges: []
        });
      }
    }
    
    return mockLeaderboard.slice(0, limit);
  }
}

// Export a singleton instance
export const socialFeaturesService = new SocialFeaturesService();
export default socialFeaturesService;
