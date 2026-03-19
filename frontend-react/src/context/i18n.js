/**
 * i18n Configuration for DigitAll
 * Supports ES, EN, PL, EL languages
 * Module: Inglés Técnico - Internationalization system
 */
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import es from '../locales/es.json';
import en from '../locales/en.json';

// Language resources configuration
const resources = {
  es: { translation: es },
  en: { translation: en }
};

// Initialize i18next
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'es', // Default language
    fallbackLng: 'es',
    interpolation: {
      escapeValue: false // React already escapes values
    },
    react: {
      useSuspense: false
    }
  });

export default i18n;
