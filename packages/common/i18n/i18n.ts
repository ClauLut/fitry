import i18n from "i18next";
import Backend from 'i18next-http-backend';
import { initReactI18next } from "react-i18next";
import { useClient } from "react-supabase";
import translationJsonDe from './locales/de/translation.json';
import translationJsonEn from './locales/en/translation.json';

const getUserLanguage = () => {
  const userLanguage = window.navigator.language;
  if(userLanguage == "de") {
    return "de";
  } else {
    return "en"
  }
}


i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
  debug: true,
  lng: getUserLanguage(),
  fallbackLng: "en",
  resources: {
    en: {
      translation: translationJsonEn
    },
    de: {
      translation: translationJsonDe
    }
  }
});

export default i18n;

document.documentElement.lang = i18n.language  // <---- this line right here
