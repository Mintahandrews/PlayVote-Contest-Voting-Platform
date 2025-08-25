import { subscribeToPushNotifications } from '../serviceWorkerRegistration';

export interface NotificationPreferences {
  contestUpdates: boolean;
  votingReminders: boolean;
  resultAnnouncements: boolean;
  socialInteractions: boolean;
  promotionalOffers: boolean;
}

export interface NotificationTopic {
  id: string;
  name: string;
  description: string;
  isSubscribed: boolean;
}

class NotificationService {
  private userPreferences: NotificationPreferences | null = null;
  private pushSubscription: PushSubscription | null = null;
  
  constructor() {
    // Load preferences from localStorage on initialization
    this.loadPreferences();
  }
  
  /**
   * Initialize push notification subscription
   */
  async initialize(): Promise<boolean> {
    try {
      // Check if notifications are supported
      if (!('Notification' in window)) {
        console.log('This browser does not support notifications');
        return false;
      }
      
      // Check if we already have permission
      if (Notification.permission === 'granted') {
        this.pushSubscription = await subscribeToPushNotifications();
        return !!this.pushSubscription;
      } else if (Notification.permission !== 'denied') {
        // Request permission
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          this.pushSubscription = await subscribeToPushNotifications();
          return !!this.pushSubscription;
        }
      }
      
      return false;
    } catch (error) {
      console.error('Error initializing notifications:', error);
      return false;
    }
  }
  
  /**
   * Load user notification preferences from localStorage
   */
  private loadPreferences(): void {
    try {
      const savedPreferences = localStorage.getItem('notificationPreferences');
      if (savedPreferences) {
        this.userPreferences = JSON.parse(savedPreferences);
      } else {
        // Default preferences
        this.userPreferences = {
          contestUpdates: true,
          votingReminders: true,
          resultAnnouncements: true,
          socialInteractions: true,
          promotionalOffers: false
        };
        this.savePreferences();
      }
    } catch (error) {
      console.error('Error loading notification preferences:', error);
      
      // Set default preferences on error
      this.userPreferences = {
        contestUpdates: true,
        votingReminders: true,
        resultAnnouncements: true,
        socialInteractions: true,
        promotionalOffers: false
      };
    }
  }
  
  /**
   * Save user notification preferences to localStorage
   */
  private savePreferences(): void {
    if (this.userPreferences) {
      localStorage.setItem('notificationPreferences', JSON.stringify(this.userPreferences));
    }
  }
  
  /**
   * Get current notification preferences
   */
  getPreferences(): NotificationPreferences {
    if (!this.userPreferences) {
      this.loadPreferences();
    }
    
    return this.userPreferences || {
      contestUpdates: true,
      votingReminders: true,
      resultAnnouncements: true,
      socialInteractions: true,
      promotionalOffers: false
    };
  }
  
  /**
   * Update notification preferences
   */
  updatePreferences(preferences: Partial<NotificationPreferences>): void {
    this.userPreferences = {
      ...this.getPreferences(),
      ...preferences
    };
    
    this.savePreferences();
    this.syncPreferencesWithServer();
  }
  
  /**
   * Sync preferences with server
   */
  private async syncPreferencesWithServer(): Promise<void> {
    try {
      await fetch('/api/notifications/preferences', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(this.userPreferences)
      });
    } catch (error) {
      console.error('Error syncing notification preferences:', error);
    }
  }
  
  /**
   * Subscribe to a specific contest for notifications
   */
  async subscribeToContest(contestId: string): Promise<boolean> {
    try {
      const response = await fetch(`/api/notifications/subscribe/contest/${contestId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      return response.ok;
    } catch (error) {
      console.error('Error subscribing to contest:', error);
      return false;
    }
  }
  
  /**
   * Unsubscribe from a specific contest
   */
  async unsubscribeFromContest(contestId: string): Promise<boolean> {
    try {
      const response = await fetch(`/api/notifications/unsubscribe/contest/${contestId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      return response.ok;
    } catch (error) {
      console.error('Error unsubscribing from contest:', error);
      return false;
    }
  }
  
  /**
   * Get all available notification topics
   */
  async getNotificationTopics(): Promise<NotificationTopic[]> {
    try {
      // In a real app, this would fetch from an API
      // For now, return mock data
      return [
        {
          id: 'contest-updates',
          name: 'Contest Updates',
          description: 'Get notified when contests you follow are updated',
          isSubscribed: this.userPreferences?.contestUpdates || false
        },
        {
          id: 'voting-reminders',
          name: 'Voting Reminders',
          description: 'Receive reminders to vote in your favorite contests',
          isSubscribed: this.userPreferences?.votingReminders || false
        },
        {
          id: 'result-announcements',
          name: 'Result Announcements',
          description: 'Be the first to know when contest results are announced',
          isSubscribed: this.userPreferences?.resultAnnouncements || false
        },
        {
          id: 'social-interactions',
          name: 'Social Interactions',
          description: 'Get notified about comments, replies, and mentions',
          isSubscribed: this.userPreferences?.socialInteractions || false
        },
        {
          id: 'promotional-offers',
          name: 'Promotional Offers',
          description: 'Receive special offers and promotions',
          isSubscribed: this.userPreferences?.promotionalOffers || false
        }
      ];
    } catch (error) {
      console.error('Error getting notification topics:', error);
      return [];
    }
  }
  
  /**
   * Schedule a voting reminder
   */
  async scheduleVotingReminder(contestId: string, contestName: string, reminderTime: Date): Promise<boolean> {
    try {
      const response = await fetch('/api/notifications/schedule-reminder', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contestId,
          contestName,
          reminderTime: reminderTime.toISOString()
        })
      });
      
      if (response.ok) {
        // Show confirmation using local notification if available
        if ('Notification' in window && Notification.permission === 'granted') {
          const options = {
            body: `You'll be reminded to vote in "${contestName}" on ${reminderTime.toLocaleString()}`,
            icon: '/logo192.png'
          };
          
          new Notification('Voting Reminder Set', options);
        }
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Error scheduling voting reminder:', error);
      return false;
    }
  }
  
  /**
   * Show a local notification (for testing purposes)
   */
  showLocalNotification(title: string, options: NotificationOptions): void {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, options);
    }
  }
}

// Export a singleton instance
export const notificationService = new NotificationService();
export default notificationService;
