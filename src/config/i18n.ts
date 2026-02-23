import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enCommon from '@/locales/en/common.json';
import enErrors from '@/locales/en/errors.json';

void i18n.use(initReactI18next).init({
  resources: {
    en: {
      common: enCommon,
      errors: enErrors,
    },
  },
  defaultNS: 'common',
  fallbackLng: 'en',
  lng: 'en',
  interpolation: {
    escapeValue: false,
  },
});
