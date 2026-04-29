import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import es from './locales/es/translation.json'
import en from './locales/en/translation.json'
import ca from './locales/ca/translation.json'
import eu from './locales/eu/translation.json'
import gl from './locales/gl/translation.json'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      es: { translation: es },
      en: { translation: en },
      ca: { translation: ca },
      eu: { translation: eu },
      gl: { translation: gl },
    },
    fallbackLng: 'es',
    supportedLngs: ['es', 'en', 'ca', 'eu', 'gl'],
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
