import uzTranslations from '../translations/uz.json';
import cyTranslations from '../translations/cy.json';
import ruTranslations from '../translations/ru.json';
import enTranslations from '../translations/en.json';

// Define the structure of our translations
interface TranslationKeys {
  [key: string]: string | TranslationKeys | any;
}

// Define available languages
export type Language = 'uz' | 'cy' | 'ru' | 'en';

// Translation data for each language
const translations: Record<Language, any> = {
  uz: uzTranslations,
  cy: cyTranslations,
  ru: ruTranslations,
  en: enTranslations
};

// Default language
const DEFAULT_LANGUAGE: Language = 'uz';

// Get nested translation value using dot notation (e.g., 'navigation.home')
const getNestedTranslation = (obj: any, path: string): string => {
  const keys = path.split('.');
  let current: any = obj;
  
  for (const key of keys) {
    if (typeof current === 'string') {
      return current;
    }
    current = current[key];
    if (!current) {
      return path; // Return the path if translation not found
    }
  }
  
  return typeof current === 'string' ? current : path;
};

// Translation hook
export const useTranslation = () => {
  // Get current language from localStorage or default to Uzbek
  const getCurrentLanguage = (): Language => {
    if (typeof window !== 'undefined') {
      const storedLang = localStorage.getItem('language');
      if (storedLang && storedLang in translations) {
        return storedLang as Language;
      }
    }
    return DEFAULT_LANGUAGE;
  };

  // Set language in localStorage and trigger update
  const setLanguage = (lang: Language) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', lang);
      window.dispatchEvent(new CustomEvent('languageChanged', { detail: lang }));
    }
  };

  // Get translation for a key
  const t = (key: string): string => {
    const currentLang = getCurrentLanguage();
    const translation = translations[currentLang];
    return getNestedTranslation(translation, key);
  };

  // Get current language
  const currentLanguage = getCurrentLanguage();

  // Get language options for dropdown
  const languageOptions = Object.entries(translations).map(([code, data]) => ({
    code: code as Language,
    name: data.language
  }));

  return {
    t,
    currentLanguage,
    setLanguage,
    languageOptions
  };
};

// Utility function to get translations object for a specific language
export const getTranslations = (lang: Language) => {
  return translations[lang];
};