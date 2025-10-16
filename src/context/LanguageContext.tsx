import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { I18nManager } from 'react-native';

export type Language = 'en' | 'ur';

interface LanguageContextType {
  currentLanguage: Language;
  changeLanguage: (language: Language) => void;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const { i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  React.useEffect(() => {
    // Initialize language from storage when component mounts
    const initLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('selectedLanguage');
        if (savedLanguage && ['en', 'ur'].includes(savedLanguage)) {
          const lang = savedLanguage as Language;
          setCurrentLanguage(lang);
          await i18n.changeLanguage(lang);
        }
      } catch (error) {
        console.error('Error loading saved language:', error);
      }
    };
    initLanguage();
  }, [i18n]);

  const changeLanguage = async (language: Language) => {
    try {
      await i18n.changeLanguage(language);
      setCurrentLanguage(language);
      await AsyncStorage.setItem('selectedLanguage', language);
      
      // Update I18nManager for RTL layout
      const shouldBeRTL = language === 'ur';
      if (I18nManager.isRTL !== shouldBeRTL) {
        I18nManager.allowRTL(shouldBeRTL);
        I18nManager.forceRTL(shouldBeRTL);
        // Note: App restart may be needed for complete RTL layout change
      }
    } catch (error) {
      console.error('Error changing language:', error);
    }
  };

  const isRTL = currentLanguage === 'ur';

  const value: LanguageContextType = {
    currentLanguage,
    changeLanguage,
    isRTL,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Initialize language from storage
export const initializeLanguage = async () => {
  try {
    const savedLanguage = await AsyncStorage.getItem('selectedLanguage');
    if (savedLanguage && ['en', 'ur'].includes(savedLanguage)) {
      return savedLanguage as Language;
    }
  } catch (error) {
    console.error('Error loading saved language:', error);
  }
  return 'en';
};