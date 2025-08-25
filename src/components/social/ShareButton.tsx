import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import socialFeaturesService from '../../services/SocialFeaturesService';

interface ShareButtonProps {
  url: string;
  title: string;
  description?: string;
  imageUrl?: string;
  className?: string;
  buttonText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onShareComplete?: () => void;
}

const ShareButton: React.FC<ShareButtonProps> = ({
  url,
  title,
  description,
  imageUrl,
  className = '',
  buttonText = true,
  size = 'md',
  onShareComplete
}) => {
  const { t } = useLanguage();
  const { isDarkMode, animations } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [shareResult, setShareResult] = useState<{
    success: boolean;
    message: string;
    platform?: string;
  } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  
  // Animation settings based on user preference
  const animationEnabled = animations !== 'none';
  const reducedMotion = animations === 'reduced';
  
  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);
  
  // Handle share action
  const handleShare = async (platform: 'facebook' | 'twitter' | 'instagram' | 'whatsapp' | 'email' | 'copy') => {
    try {
      const success = await socialFeaturesService.shareContent({
        platform,
        url,
        title,
        description,
        imageUrl
      });
      
      if (success) {
        setShareResult({
          success: true,
          message: platform === 'copy' 
            ? t('share.copied_to_clipboard') 
            : t('share.shared_successfully'),
          platform
        });
        
        if (onShareComplete) {
          onShareComplete();
        }
      } else {
        setShareResult({
          success: false,
          message: t('share.failed'),
          platform
        });
      }
      
      // Auto close menu after sharing
      setIsOpen(false);
      
      // Clear share result after a delay
      setTimeout(() => {
        setShareResult(null);
      }, 3000);
    } catch (error) {
      console.error('Error sharing content:', error);
      setShareResult({
        success: false,
        message: t('share.error_occurred'),
        platform
      });
    }
  };
  
  // Try to use Web Share API first if available
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url
        });
        
        if (onShareComplete) {
          onShareComplete();
        }
        
        setShareResult({
          success: true,
          message: t('share.shared_successfully')
        });
        
        // Clear share result after a delay
        setTimeout(() => {
          setShareResult(null);
        }, 3000);
      } catch (error) {
        // If user cancels or share fails, show the custom share menu
        if ((error as Error).name !== 'AbortError') {
          console.error('Error with Web Share API:', error);
        }
        setIsOpen(true);
      }
    } else {
      // Web Share API not available, show custom share menu
      setIsOpen(true);
    }
  };
  
  // Button size classes
  const sizeClasses = {
    sm: 'p-1.5 text-sm',
    md: 'p-2 text-base',
    lg: 'p-3 text-lg'
  };
  
  // Icon size classes
  const iconSizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };
  
  return (
    <div className={`relative ${className}`} ref={menuRef}>
      {/* Share button */}
      <button
        onClick={handleNativeShare}
        className={`flex items-center justify-center rounded-full ${
          isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100'
        } ${sizeClasses[size]} ${buttonText ? 'px-4' : ''}`}
        aria-label={t('share.share')}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`${iconSizeClasses[size]} ${buttonText ? 'mr-2' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          />
        </svg>
        {buttonText && <span>{t('share.share')}</span>}
      </button>
      
      {/* Share result message */}
      <AnimatePresence>
        {shareResult && (
          <motion.div
            initial={animationEnabled ? { opacity: 0, y: -10 } : { opacity: 1 }}
            animate={animationEnabled ? { opacity: 1, y: 0 } : { opacity: 1 }}
            exit={animationEnabled ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.2 }}
            className={`absolute top-full mt-2 right-0 z-50 p-2 rounded-md text-sm ${
              shareResult.success
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {shareResult.message}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Share menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={animationEnabled ? { opacity: 0, scale: 0.95 } : { opacity: 1 }}
            animate={animationEnabled ? { opacity: 1, scale: 1 } : { opacity: 1 }}
            exit={animationEnabled ? { opacity: 0, scale: 0.95 } : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.2 }}
            className={`absolute top-full mt-2 right-0 z-50 p-2 rounded-lg shadow-lg ${
              isDarkMode ? 'bg-gray-800' : 'bg-white'
            } min-w-[200px]`}
          >
            <div className="grid grid-cols-3 gap-2">
              {/* Facebook */}
              <button
                onClick={() => handleShare('facebook')}
                className={`flex flex-col items-center justify-center p-3 rounded-lg ${
                  isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                }`}
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white mb-1">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z" />
                  </svg>
                </div>
                <span className="text-xs">Facebook</span>
              </button>
              
              {/* Twitter */}
              <button
                onClick={() => handleShare('twitter')}
                className={`flex flex-col items-center justify-center p-3 rounded-lg ${
                  isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                }`}
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-400 text-white mb-1">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.44 4.83c-.8.37-1.5.38-2.22.02.93-.56.98-.96 1.32-2.02-.88.52-1.86.9-2.9 1.1-.82-.88-2-1.43-3.3-1.43-2.5 0-4.55 2.04-4.55 4.54 0 .36.03.7.1 1.04-3.77-.2-7.12-2-9.36-4.75-.4.67-.6 1.45-.6 2.3 0 1.56.8 2.95 2 3.77-.74-.03-1.44-.23-2.05-.57v.06c0 2.2 1.56 4.03 3.64 4.44-.67.2-1.37.2-2.06.08.58 1.8 2.26 3.12 4.25 3.16C5.78 18.1 3.37 18.74 1 18.46c2 1.3 4.4 2.04 6.97 2.04 8.35 0 12.92-6.92 12.92-12.93 0-.2 0-.4-.02-.6.9-.63 1.96-1.22 2.56-2.14z" />
                  </svg>
                </div>
                <span className="text-xs">Twitter</span>
              </button>
              
              {/* WhatsApp */}
              <button
                onClick={() => handleShare('whatsapp')}
                className={`flex flex-col items-center justify-center p-3 rounded-lg ${
                  isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                }`}
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-500 text-white mb-1">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345m-5.446 7.443h-.016c-1.77 0-3.524-.48-5.055-1.38l-.36-.214-3.75.975 1.005-3.645-.239-.375c-.99-1.576-1.516-3.391-1.516-5.26 0-5.445 4.455-9.885 9.942-9.885 2.654 0 5.145 1.035 7.021 2.91 1.875 1.859 2.909 4.35 2.909 6.99-.004 5.444-4.46 9.885-9.935 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c1.746.943 3.71 1.444 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.495-8.411" />
                  </svg>
                </div>
                <span className="text-xs">WhatsApp</span>
              </button>
              
              {/* Email */}
              <button
                onClick={() => handleShare('email')}
                className={`flex flex-col items-center justify-center p-3 rounded-lg ${
                  isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                }`}
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-500 text-white mb-1">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="text-xs">Email</span>
              </button>
              
              {/* Copy Link */}
              <button
                onClick={() => handleShare('copy')}
                className={`flex flex-col items-center justify-center p-3 rounded-lg ${
                  isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                }`}
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-500 text-white mb-1">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="text-xs">{t('share.copy_link')}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ShareButton;
