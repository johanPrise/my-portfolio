import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import fr from './locales/fr.json';

const resources = {
  en: { translation: en },
  fr: { translation: fr },
};

// Garde <html lang> à jour pour les lecteurs d'écran et la traduction automatique
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language;
});

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: Object.keys(resources),
    fallbackLng: 'en',
    detection: {
      // Le choix du visiteur d'abord, sinon la langue de son navigateur
      order: ['localStorage', 'navigator'],
      // Nouvelle clé : l'ancienne contient 'en' chez tous les anciens visiteurs, sans qu'ils l'aient choisi
      lookupLocalStorage: 'portfolio-language',
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false, // React protège déjà le texte affiché
    },
    react: {
      useSuspense: false,
    },
  });

export default i18n;
