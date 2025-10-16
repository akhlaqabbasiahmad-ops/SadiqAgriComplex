import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import language files
const en = require('./locales/en.json');
const ur = require('./locales/ur.json');

const resources = {
  en: { translation: en },
  ur: { translation: ur },
};

// Default to English for now, will be configurable
const defaultLanguage = 'en';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: defaultLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    compatibilityJSON: 'v4',
  });

export default i18n;