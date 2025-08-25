import React, { createContext, useContext, useState, useEffect } from 'react';

// Supported languages
export type Language = 'en' | 'es' | 'fr' | 'de' | 'pt' | 'zh' | 'ja' | 'ko' | 'ar';

// Interface for language context
interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, params?: Record<string, string>) => string;
  isRtl: boolean;
  availableLanguages: { code: Language; name: string }[];
}

// Create context
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Hook for using the language context
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Language provider props
interface LanguageProviderProps {
  children: React.ReactNode;
}

// Available languages with their names
const availableLanguages = [
  { code: 'en' as Language, name: 'English' },
  { code: 'es' as Language, name: 'Español' },
  { code: 'fr' as Language, name: 'Français' },
  { code: 'de' as Language, name: 'Deutsch' },
  { code: 'pt' as Language, name: 'Português' },
  { code: 'zh' as Language, name: '中文' },
  { code: 'ja' as Language, name: '日本語' },
  { code: 'ko' as Language, name: '한국어' },
  { code: 'ar' as Language, name: 'العربية' }
];

// RTL languages
const rtlLanguages: Language[] = ['ar'];

// Language provider component
export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  // Initialize language from localStorage or browser preference
  const [language, setLanguageState] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    
    if (savedLanguage && availableLanguages.some(lang => lang.code === savedLanguage)) {
      return savedLanguage;
    }
    
    // Try to get from browser settings
    const browserLanguages = navigator.languages || [navigator.language];
    
    for (const browserLang of browserLanguages) {
      const langCode = browserLang.split('-')[0] as Language;
      if (availableLanguages.some(lang => lang.code === langCode)) {
        return langCode;
      }
    }
    
    // Default to English
    return 'en';
  });
  
  // Track if current language is RTL
  const isRtl = rtlLanguages.includes(language);
  
  // Translation data cache
  const [translations, setTranslations] = useState<Record<string, Record<string, string>>>({});
  
  // Load translations for current language
  useEffect(() => {
    const loadTranslations = async () => {
      try {
        // In a real app, this would load from a JSON file or API
        // For now, we'll simulate loading translations
        
        // Check if we already have this language loaded
        if (translations[language]) {
          return;
        }
        
        // Simulate API call to get translations
        const response = await fetch(`/api/translations/${language}`);
        
        if (response.ok) {
          const data = await response.json();
          setTranslations(prev => ({
            ...prev,
            [language]: data
          }));
        } else {
          console.error(`Failed to load translations for ${language}`);
          
          // Load mock translations for demo
          setTranslations(prev => ({
            ...prev,
            [language]: getMockTranslations(language)
          }));
        }
      } catch (error) {
        console.error('Error loading translations:', error);
        
        // Load mock translations for demo
        setTranslations(prev => ({
          ...prev,
          [language]: getMockTranslations(language)
        }));
      }
    };
    
    loadTranslations();
    
    // Update document language and direction
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    
    // Save to localStorage
    localStorage.setItem('language', language);
  }, [language, isRtl]);
  
  // Set language with validation
  const setLanguage = (newLanguage: Language) => {
    if (availableLanguages.some(lang => lang.code === newLanguage)) {
      setLanguageState(newLanguage);
    }
  };
  
  // Translation function
  const t = (key: string, params?: Record<string, string>): string => {
    // Get translation for current language
    const currentTranslations = translations[language] || {};
    
    // Get the translation or fallback to English or the key itself
    let translation = currentTranslations[key] || translations['en']?.[key] || key;
    
    // Replace parameters if provided
    if (params) {
      Object.entries(params).forEach(([paramKey, value]) => {
        translation = translation.replace(new RegExp(`{{${paramKey}}}`, 'g'), value);
      });
    }
    
    return translation;
  };
  
  // Context value
  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
    isRtl,
    availableLanguages
  };
  
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// Helper function to get mock translations for demo
function getMockTranslations(language: Language): Record<string, string> {
  // Common translations across the app
  const commonTranslations: Record<Language, Record<string, string>> = {
    en: {
      'app.name': 'VoteStash',
      'nav.home': 'Home',
      'nav.contests': 'Contests',
      'nav.leaderboard': 'Leaderboard',
      'nav.profile': 'Profile',
      'nav.settings': 'Settings',
      'action.vote': 'Vote',
      'action.share': 'Share',
      'action.comment': 'Comment',
      'action.save': 'Save',
      'action.cancel': 'Cancel',
      'contest.active': 'Active',
      'contest.ended': 'Ended',
      'contest.upcoming': 'Upcoming',
      'filter.all': 'All',
      'filter.popular': 'Popular',
      'filter.ending_soon': 'Ending Soon',
      'filter.new': 'New',
      'settings.theme': 'Theme',
      'settings.language': 'Language',
      'settings.notifications': 'Notifications',
      'settings.accessibility': 'Accessibility',
      'theme.light': 'Light',
      'theme.dark': 'Dark',
      'theme.system': 'System',
      'offline.message': 'You are offline',
      'offline.retry': 'Try Again'
    },
    es: {
      'app.name': 'VoteStash',
      'nav.home': 'Inicio',
      'nav.contests': 'Concursos',
      'nav.leaderboard': 'Clasificación',
      'nav.profile': 'Perfil',
      'nav.settings': 'Ajustes',
      'action.vote': 'Votar',
      'action.share': 'Compartir',
      'action.comment': 'Comentar',
      'action.save': 'Guardar',
      'action.cancel': 'Cancelar',
      'contest.active': 'Activo',
      'contest.ended': 'Finalizado',
      'contest.upcoming': 'Próximo',
      'filter.all': 'Todos',
      'filter.popular': 'Populares',
      'filter.ending_soon': 'Finalizando Pronto',
      'filter.new': 'Nuevos',
      'settings.theme': 'Tema',
      'settings.language': 'Idioma',
      'settings.notifications': 'Notificaciones',
      'settings.accessibility': 'Accesibilidad',
      'theme.light': 'Claro',
      'theme.dark': 'Oscuro',
      'theme.system': 'Sistema',
      'offline.message': 'Estás sin conexión',
      'offline.retry': 'Intentar de nuevo'
    },
    fr: {
      'app.name': 'VoteStash',
      'nav.home': 'Accueil',
      'nav.contests': 'Concours',
      'nav.leaderboard': 'Classement',
      'nav.profile': 'Profil',
      'nav.settings': 'Paramètres',
      'action.vote': 'Voter',
      'action.share': 'Partager',
      'action.comment': 'Commenter',
      'action.save': 'Enregistrer',
      'action.cancel': 'Annuler',
      'contest.active': 'Actif',
      'contest.ended': 'Terminé',
      'contest.upcoming': 'À venir',
      'filter.all': 'Tous',
      'filter.popular': 'Populaires',
      'filter.ending_soon': 'Se termine bientôt',
      'filter.new': 'Nouveaux',
      'settings.theme': 'Thème',
      'settings.language': 'Langue',
      'settings.notifications': 'Notifications',
      'settings.accessibility': 'Accessibilité',
      'theme.light': 'Clair',
      'theme.dark': 'Sombre',
      'theme.system': 'Système',
      'offline.message': 'Vous êtes hors ligne',
      'offline.retry': 'Réessayer'
    },
    de: {
      'app.name': 'VoteStash',
      'nav.home': 'Startseite',
      'nav.contests': 'Wettbewerbe',
      'nav.leaderboard': 'Bestenliste',
      'nav.profile': 'Profil',
      'nav.settings': 'Einstellungen',
      'action.vote': 'Abstimmen',
      'action.share': 'Teilen',
      'action.comment': 'Kommentieren',
      'action.save': 'Speichern',
      'action.cancel': 'Abbrechen',
      'contest.active': 'Aktiv',
      'contest.ended': 'Beendet',
      'contest.upcoming': 'Bevorstehend',
      'filter.all': 'Alle',
      'filter.popular': 'Beliebt',
      'filter.ending_soon': 'Endet bald',
      'filter.new': 'Neu',
      'settings.theme': 'Design',
      'settings.language': 'Sprache',
      'settings.notifications': 'Benachrichtigungen',
      'settings.accessibility': 'Barrierefreiheit',
      'theme.light': 'Hell',
      'theme.dark': 'Dunkel',
      'theme.system': 'System',
      'offline.message': 'Du bist offline',
      'offline.retry': 'Erneut versuchen'
    },
    pt: {
      'app.name': 'VoteStash',
      'nav.home': 'Início',
      'nav.contests': 'Concursos',
      'nav.leaderboard': 'Classificação',
      'nav.profile': 'Perfil',
      'nav.settings': 'Configurações',
      'action.vote': 'Votar',
      'action.share': 'Compartilhar',
      'action.comment': 'Comentar',
      'action.save': 'Salvar',
      'action.cancel': 'Cancelar',
      'contest.active': 'Ativo',
      'contest.ended': 'Encerrado',
      'contest.upcoming': 'Em breve',
      'filter.all': 'Todos',
      'filter.popular': 'Populares',
      'filter.ending_soon': 'Terminando em breve',
      'filter.new': 'Novos',
      'settings.theme': 'Tema',
      'settings.language': 'Idioma',
      'settings.notifications': 'Notificações',
      'settings.accessibility': 'Acessibilidade',
      'theme.light': 'Claro',
      'theme.dark': 'Escuro',
      'theme.system': 'Sistema',
      'offline.message': 'Você está offline',
      'offline.retry': 'Tentar novamente'
    },
    zh: {
      'app.name': 'VoteStash',
      'nav.home': '首页',
      'nav.contests': '比赛',
      'nav.leaderboard': '排行榜',
      'nav.profile': '个人资料',
      'nav.settings': '设置',
      'action.vote': '投票',
      'action.share': '分享',
      'action.comment': '评论',
      'action.save': '保存',
      'action.cancel': '取消',
      'contest.active': '进行中',
      'contest.ended': '已结束',
      'contest.upcoming': '即将开始',
      'filter.all': '全部',
      'filter.popular': '热门',
      'filter.ending_soon': '即将结束',
      'filter.new': '最新',
      'settings.theme': '主题',
      'settings.language': '语言',
      'settings.notifications': '通知',
      'settings.accessibility': '无障碍',
      'theme.light': '浅色',
      'theme.dark': '深色',
      'theme.system': '系统',
      'offline.message': '您处于离线状态',
      'offline.retry': '重试'
    },
    ja: {
      'app.name': 'VoteStash',
      'nav.home': 'ホーム',
      'nav.contests': 'コンテスト',
      'nav.leaderboard': 'ランキング',
      'nav.profile': 'プロフィール',
      'nav.settings': '設定',
      'action.vote': '投票',
      'action.share': '共有',
      'action.comment': 'コメント',
      'action.save': '保存',
      'action.cancel': 'キャンセル',
      'contest.active': '進行中',
      'contest.ended': '終了',
      'contest.upcoming': '近日開始',
      'filter.all': 'すべて',
      'filter.popular': '人気',
      'filter.ending_soon': 'まもなく終了',
      'filter.new': '新着',
      'settings.theme': 'テーマ',
      'settings.language': '言語',
      'settings.notifications': '通知',
      'settings.accessibility': 'アクセシビリティ',
      'theme.light': 'ライト',
      'theme.dark': 'ダーク',
      'theme.system': 'システム',
      'offline.message': 'オフラインです',
      'offline.retry': '再試行'
    },
    ko: {
      'app.name': 'VoteStash',
      'nav.home': '홈',
      'nav.contests': '콘테스트',
      'nav.leaderboard': '리더보드',
      'nav.profile': '프로필',
      'nav.settings': '설정',
      'action.vote': '투표',
      'action.share': '공유',
      'action.comment': '댓글',
      'action.save': '저장',
      'action.cancel': '취소',
      'contest.active': '진행 중',
      'contest.ended': '종료됨',
      'contest.upcoming': '예정됨',
      'filter.all': '전체',
      'filter.popular': '인기',
      'filter.ending_soon': '곧 종료',
      'filter.new': '신규',
      'settings.theme': '테마',
      'settings.language': '언어',
      'settings.notifications': '알림',
      'settings.accessibility': '접근성',
      'theme.light': '라이트',
      'theme.dark': '다크',
      'theme.system': '시스템',
      'offline.message': '오프라인 상태입니다',
      'offline.retry': '다시 시도'
    },
    ar: {
      'app.name': 'فوت ستاش',
      'nav.home': 'الرئيسية',
      'nav.contests': 'المسابقات',
      'nav.leaderboard': 'المتصدرين',
      'nav.profile': 'الملف الشخصي',
      'nav.settings': 'الإعدادات',
      'action.vote': 'تصويت',
      'action.share': 'مشاركة',
      'action.comment': 'تعليق',
      'action.save': 'حفظ',
      'action.cancel': 'إلغاء',
      'contest.active': 'نشط',
      'contest.ended': 'منتهي',
      'contest.upcoming': 'قادم',
      'filter.all': 'الكل',
      'filter.popular': 'شائع',
      'filter.ending_soon': 'ينتهي قريبًا',
      'filter.new': 'جديد',
      'settings.theme': 'المظهر',
      'settings.language': 'اللغة',
      'settings.notifications': 'الإشعارات',
      'settings.accessibility': 'إمكانية الوصول',
      'theme.light': 'فاتح',
      'theme.dark': 'داكن',
      'theme.system': 'النظام',
      'offline.message': 'أنت غير متصل',
      'offline.retry': 'إعادة المحاولة'
    }
  };
  
  return commonTranslations[language] || commonTranslations.en;
}

export default LanguageProvider;
