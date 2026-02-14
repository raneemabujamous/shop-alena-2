import { createContext, useContext } from 'react';
import { en } from './locales/en';

const I18nContext = createContext(null);

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return context;
}

export function I18nProvider({ children }) {
  const t = (key) => {
    const keys = key.split('.');
    let value = en;
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) return key;
    }
    return value;
  };

  const value = {
    language: 'en',
    t,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

