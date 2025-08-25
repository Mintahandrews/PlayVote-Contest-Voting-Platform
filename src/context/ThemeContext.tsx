import React, { createContext, useContext, useState, useEffect } from 'react';

type ThemeMode = 'light' | 'dark' | 'system';
type ColorScheme = 'amber' | 'blue' | 'green' | 'purple' | 'red';
type FontSize = 'small' | 'medium' | 'large' | 'x-large';
type AnimationPreference = 'full' | 'reduced' | 'none';

interface ThemeContextType {
  mode: ThemeMode;
  colorScheme: ColorScheme;
  fontSize: FontSize;
  animations: AnimationPreference;
  highContrast: boolean;
  setMode: (mode: ThemeMode) => void;
  setColorScheme: (scheme: ColorScheme) => void;
  setFontSize: (size: FontSize) => void;
  setAnimations: (preference: AnimationPreference) => void;
  toggleHighContrast: () => void;
  isDarkMode: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // Load saved preferences or use defaults
  const [mode, setModeState] = useState<ThemeMode>(() => {
    const savedMode = localStorage.getItem('themeMode');
    return (savedMode as ThemeMode) || 'system';
  });
  
  const [colorScheme, setColorSchemeState] = useState<ColorScheme>(() => {
    const savedScheme = localStorage.getItem('colorScheme');
    return (savedScheme as ColorScheme) || 'amber';
  });
  
  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
    const savedSize = localStorage.getItem('fontSize');
    return (savedSize as FontSize) || 'medium';
  });
  
  const [animations, setAnimationsState] = useState<AnimationPreference>(() => {
    const savedPreference = localStorage.getItem('animations');
    
    // Check for system preference for reduced motion
    if (!savedPreference && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'reduced';
    }
    
    return (savedPreference as AnimationPreference) || 'full';
  });
  
  const [highContrast, setHighContrast] = useState<boolean>(() => {
    const savedPreference = localStorage.getItem('highContrast');
    return savedPreference === 'true';
  });
  
  // Determine if dark mode is active based on mode and system preference
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  
  // Update theme when mode changes or system preference changes
  useEffect(() => {
    const updateTheme = () => {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const shouldUseDarkMode = 
        mode === 'dark' || 
        (mode === 'system' && systemPrefersDark);
      
      setIsDarkMode(shouldUseDarkMode);
      
      // Apply theme to document
      document.documentElement.classList.toggle('dark', shouldUseDarkMode);
      
      // Apply color scheme
      document.documentElement.dataset.colorScheme = colorScheme;
      
      // Apply font size
      document.documentElement.dataset.fontSize = fontSize;
      
      // Apply animation preference
      document.documentElement.dataset.animations = animations;
      
      // Apply high contrast
      document.documentElement.classList.toggle('high-contrast', highContrast);
    };
    
    updateTheme();
    
    // Listen for system preference changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => updateTheme();
    
    // Add event listener with compatibility for older browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      // For older browsers
      mediaQuery.addListener(handleChange);
    }
    
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      } else {
        // For older browsers
        mediaQuery.removeListener(handleChange);
      }
    };
  }, [mode, colorScheme, fontSize, animations, highContrast]);
  
  // Save preferences to localStorage when they change
  useEffect(() => {
    localStorage.setItem('themeMode', mode);
  }, [mode]);
  
  useEffect(() => {
    localStorage.setItem('colorScheme', colorScheme);
  }, [colorScheme]);
  
  useEffect(() => {
    localStorage.setItem('fontSize', fontSize);
  }, [fontSize]);
  
  useEffect(() => {
    localStorage.setItem('animations', animations);
  }, [animations]);
  
  useEffect(() => {
    localStorage.setItem('highContrast', highContrast.toString());
  }, [highContrast]);
  
  // Wrapper functions to update state and save to localStorage
  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
  };
  
  const setColorScheme = (newScheme: ColorScheme) => {
    setColorSchemeState(newScheme);
  };
  
  const setFontSize = (newSize: FontSize) => {
    setFontSizeState(newSize);
  };
  
  const setAnimations = (newPreference: AnimationPreference) => {
    setAnimationsState(newPreference);
  };
  
  const toggleHighContrast = () => {
    setHighContrast(prev => !prev);
  };
  
  const value = {
    mode,
    colorScheme,
    fontSize,
    animations,
    highContrast,
    setMode,
    setColorScheme,
    setFontSize,
    setAnimations,
    toggleHighContrast,
    isDarkMode
  };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
