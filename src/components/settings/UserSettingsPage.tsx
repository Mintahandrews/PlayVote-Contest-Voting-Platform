import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { notificationService } from '../../services/NotificationService';

const UserSettingsPage: React.FC = () => {
  const { 
    mode, 
    setMode, 
    colorScheme, 
    setColorScheme, 
    fontSize, 
    setFontSize, 
    animations, 
    setAnimations, 
    highContrast, 
    toggleHighContrast
    // isDarkMode removed as it's unused
  } = useTheme();
  
  const { language, setLanguage, t, availableLanguages } = useLanguage();
  
  // Notification preferences
  const [notificationPrefs, setNotificationPrefs] = useState({
    contestUpdates: true,
    votingReminders: true,
    resultAnnouncements: true,
    socialInteractions: true,
    promotions: false
  });
  
  // Save notification preferences
  const handleNotificationChange = async (key: string, value: boolean) => {
    try {
      const newPrefs = { ...notificationPrefs, [key]: value };
      setNotificationPrefs(newPrefs);
      
      // Update notification preferences in service
      notificationService.updatePreferences({
        ...newPrefs
      });
    } catch (error) {
      console.error('Error updating notification preferences:', error);
      // Revert change on error
      setNotificationPrefs(prev => ({ ...prev }));
    }
  };
  
  // Request notification permission
  const requestNotificationPermission = async () => {
    try {
      const result = await Notification.requestPermission();
      if (result === 'granted') {
        // Subscribe to push notifications
        await notificationService.initialize();
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    }
  };
  
  // Section container component
  const SettingsSection: React.FC<{
    title: string;
    children: React.ReactNode;
  }> = ({ title, children }) => (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        {children}
      </div>
    </div>
  );
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto py-8 px-4"
    >
      <h1 className="text-3xl font-bold mb-8">{t('settings.title')}</h1>
      
      {/* Appearance Settings */}
      <SettingsSection title={t('settings.appearance')}>
        {/* Theme Mode */}
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-3">{t('settings.theme')}</h3>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setMode('light')}
              className={`flex flex-col items-center p-4 rounded-lg border-2 ${
                mode === 'light'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <span>{t('theme.light')}</span>
            </button>
            
            <button
              onClick={() => setMode('dark')}
              className={`flex flex-col items-center p-4 rounded-lg border-2 ${
                mode === 'dark'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gray-900 border border-gray-700 flex items-center justify-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              </div>
              <span>{t('theme.dark')}</span>
            </button>
            
            <button
              onClick={() => setMode('system')}
              className={`flex flex-col items-center p-4 rounded-lg border-2 ${
                mode === 'system'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-white to-gray-900 border border-gray-300 flex items-center justify-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span>{t('theme.system')}</span>
            </button>
          </div>
        </div>
        
        {/* Color Scheme */}
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-3">{t('settings.color_scheme')}</h3>
          <div className="grid grid-cols-5 gap-3">
            {['amber', 'blue', 'green', 'purple', 'red'].map((color) => (
              <button
                key={color}
                onClick={() => setColorScheme(color as any)}
                className={`flex flex-col items-center p-3 rounded-lg border-2 ${
                  colorScheme === color
                    ? 'border-blue-500'
                    : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                <div 
                  className={`w-8 h-8 rounded-full mb-2`}
                  style={{ 
                    backgroundColor: 
                      color === 'amber' ? '#F59E0B' :
                      color === 'blue' ? '#3B82F6' :
                      color === 'green' ? '#10B981' :
                      color === 'purple' ? '#8B5CF6' :
                      '#EF4444'
                  }}
                />
                <span className="capitalize text-sm">{color}</span>
              </button>
            ))}
          </div>
        </div>
        
        {/* Font Size */}
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-3">{t('settings.font_size')}</h3>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setFontSize('small')}
              className={`px-4 py-2 rounded-lg ${
                fontSize === 'small'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700'
              }`}
            >
              <span className="text-sm">A</span>
            </button>
            
            <button
              onClick={() => setFontSize('medium')}
              className={`px-4 py-2 rounded-lg ${
                fontSize === 'medium'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700'
              }`}
            >
              <span className="text-base">A</span>
            </button>
            
            <button
              onClick={() => setFontSize('large')}
              className={`px-4 py-2 rounded-lg ${
                fontSize === 'large'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700'
              }`}
            >
              <span className="text-lg">A</span>
            </button>
            
            <button
              onClick={() => setFontSize('x-large')}
              className={`px-4 py-2 rounded-lg ${
                fontSize === 'x-large'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700'
              }`}
            >
              <span className="text-xl">A</span>
            </button>
          </div>
        </div>
        
        {/* Animations */}
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-3">{t('settings.animations')}</h3>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setAnimations('full')}
              className={`px-4 py-2 rounded-lg ${
                animations === 'full'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700'
              }`}
            >
              {t('settings.animations_full')}
            </button>
            
            <button
              onClick={() => setAnimations('reduced')}
              className={`px-4 py-2 rounded-lg ${
                animations === 'reduced'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700'
              }`}
            >
              {t('settings.animations_reduced')}
            </button>
            
            <button
              onClick={() => setAnimations('none')}
              className={`px-4 py-2 rounded-lg ${
                animations === 'none'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700'
              }`}
            >
              {t('settings.animations_none')}
            </button>
          </div>
        </div>
        
        {/* High Contrast */}
        <div className="flex items-center">
          <div className="flex-1">
            <h3 className="text-lg font-medium">{t('settings.high_contrast')}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t('settings.high_contrast_description')}
            </p>
          </div>
          <div>
            <button
              onClick={toggleHighContrast}
              className={`w-12 h-6 flex items-center rounded-full p-1 ${
                highContrast ? 'bg-blue-500 justify-end' : 'bg-gray-300 dark:bg-gray-600'
              }`}
            >
              <div className="bg-white w-4 h-4 rounded-full" />
            </button>
          </div>
        </div>
      </SettingsSection>
      
      {/* Language Settings */}
      <SettingsSection title={t('settings.language')}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {availableLanguages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`p-3 rounded-lg border-2 ${
                language === lang.code
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      </SettingsSection>
      
      {/* Notification Settings */}
      <SettingsSection title={t('settings.notifications')}>
        <div className="mb-4">
          <button
            onClick={requestNotificationPermission}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
          >
            {t('settings.enable_notifications')}
          </button>
        </div>
        
        <div className="space-y-4">
          {/* Contest Updates */}
          <div className="flex items-center">
            <div className="flex-1">
              <h3 className="font-medium">{t('notifications.contest_updates')}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {t('notifications.contest_updates_description')}
              </p>
            </div>
            <div>
              <button
                onClick={() => handleNotificationChange('contestUpdates', !notificationPrefs.contestUpdates)}
                className={`w-12 h-6 flex items-center rounded-full p-1 ${
                  notificationPrefs.contestUpdates ? 'bg-blue-500 justify-end' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className="bg-white w-4 h-4 rounded-full" />
              </button>
            </div>
          </div>
          
          {/* Voting Reminders */}
          <div className="flex items-center">
            <div className="flex-1">
              <h3 className="font-medium">{t('notifications.voting_reminders')}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {t('notifications.voting_reminders_description')}
              </p>
            </div>
            <div>
              <button
                onClick={() => handleNotificationChange('votingReminders', !notificationPrefs.votingReminders)}
                className={`w-12 h-6 flex items-center rounded-full p-1 ${
                  notificationPrefs.votingReminders ? 'bg-blue-500 justify-end' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className="bg-white w-4 h-4 rounded-full" />
              </button>
            </div>
          </div>
          
          {/* Result Announcements */}
          <div className="flex items-center">
            <div className="flex-1">
              <h3 className="font-medium">{t('notifications.result_announcements')}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {t('notifications.result_announcements_description')}
              </p>
            </div>
            <div>
              <button
                onClick={() => handleNotificationChange('resultAnnouncements', !notificationPrefs.resultAnnouncements)}
                className={`w-12 h-6 flex items-center rounded-full p-1 ${
                  notificationPrefs.resultAnnouncements ? 'bg-blue-500 justify-end' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className="bg-white w-4 h-4 rounded-full" />
              </button>
            </div>
          </div>
          
          {/* Social Interactions */}
          <div className="flex items-center">
            <div className="flex-1">
              <h3 className="font-medium">{t('notifications.social_interactions')}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {t('notifications.social_interactions_description')}
              </p>
            </div>
            <div>
              <button
                onClick={() => handleNotificationChange('socialInteractions', !notificationPrefs.socialInteractions)}
                className={`w-12 h-6 flex items-center rounded-full p-1 ${
                  notificationPrefs.socialInteractions ? 'bg-blue-500 justify-end' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className="bg-white w-4 h-4 rounded-full" />
              </button>
            </div>
          </div>
          
          {/* Promotions */}
          <div className="flex items-center">
            <div className="flex-1">
              <h3 className="font-medium">{t('notifications.promotions')}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {t('notifications.promotions_description')}
              </p>
            </div>
            <div>
              <button
                onClick={() => handleNotificationChange('promotions', !notificationPrefs.promotions)}
                className={`w-12 h-6 flex items-center rounded-full p-1 ${
                  notificationPrefs.promotions ? 'bg-blue-500 justify-end' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className="bg-white w-4 h-4 rounded-full" />
              </button>
            </div>
          </div>
        </div>
      </SettingsSection>
      
      {/* Accessibility Settings */}
      <SettingsSection title={t('settings.accessibility')}>
        <div className="space-y-4">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            {t('settings.accessibility_description')}
          </p>
          
          {/* Screen Reader Optimization */}
          <div className="flex items-center">
            <div className="flex-1">
              <h3 className="font-medium">{t('accessibility.screen_reader')}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {t('accessibility.screen_reader_description')}
              </p>
            </div>
            <div>
              <button
                className={`w-12 h-6 flex items-center rounded-full p-1 ${
                  false ? 'bg-blue-500 justify-end' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className="bg-white w-4 h-4 rounded-full" />
              </button>
            </div>
          </div>
          
          {/* Keyboard Navigation */}
          <div className="flex items-center">
            <div className="flex-1">
              <h3 className="font-medium">{t('accessibility.keyboard_navigation')}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {t('accessibility.keyboard_navigation_description')}
              </p>
            </div>
            <div>
              <button
                className={`w-12 h-6 flex items-center rounded-full p-1 ${
                  true ? 'bg-blue-500 justify-end' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className="bg-white w-4 h-4 rounded-full" />
              </button>
            </div>
          </div>
        </div>
      </SettingsSection>
      
      {/* Data & Privacy */}
      <SettingsSection title={t('settings.data_privacy')}>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium mb-2">{t('privacy.data_collection')}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t('privacy.data_collection_description')}
            </p>
          </div>
          
          <div className="pt-2">
            <button className="text-blue-500 hover:text-blue-600 text-sm font-medium">
              {t('privacy.download_data')}
            </button>
          </div>
          
          <div className="pt-2">
            <button className="text-red-500 hover:text-red-600 text-sm font-medium">
              {t('privacy.delete_account')}
            </button>
          </div>
        </div>
      </SettingsSection>
    </motion.div>
  );
};

export default UserSettingsPage;
