import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { translations } from '../constants/translations';

type Language = 'EN' | 'MK';
type Currency = 'MKD' | 'EUR';

interface SettingsContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  t: (key: string) => string;
  formatCurrency: (amount: number) => string;
  colors: typeof lightColors;
}

const lightColors = {
  background: '#F8FAFC',
  card: '#FFFFFF',
  text: '#1E293B',
  textSecondary: '#64748B',
  primary: '#0062ff',
  primaryLight: '#EFF6FF',
  border: '#E2E8F0',
  textMuted: '#94A3B8',
};

const darkColors = {
  background: '#0a0d23',
  card: '#1E293B',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  primary: '#0062ff',
  primaryLight: '#1E3A5F',
  border: '#334155',
  textMuted: '#94A3B8',
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('EN');
  const [currency, setCurrencyState] = useState<Currency>('MKD');
  const [isDarkMode, setIsDarkModeState] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedLang = await AsyncStorage.getItem('language');
      const savedCurrency = await AsyncStorage.getItem('currency');
      const savedTheme = await AsyncStorage.getItem('theme');
      
      if (savedLang) setLanguageState(savedLang as Language);
      if (savedCurrency) setCurrencyState(savedCurrency as Currency);
      if (savedTheme) setIsDarkModeState(savedTheme === 'dark');
    } catch (e) {
      console.log('Error loading settings');
    }
  };

  const setLanguage = async (lang: Language) => {
    setLanguageState(lang);
    await AsyncStorage.setItem('language', lang);
  };

  const setCurrency = async (curr: Currency) => {
    setCurrencyState(curr);
    await AsyncStorage.setItem('currency', curr);
  };

  const setIsDarkMode = async (dark: boolean) => {
    setIsDarkModeState(dark);
    await AsyncStorage.setItem('theme', dark ? 'dark' : 'light');
  };

  const t = (key: string): string => {
    return (translations[language] as any)[key] || key;
  };

  const formatCurrency = (amount: number): string => {
    if (currency === 'EUR') {
      return `€${(amount / 61.5).toFixed(0)}`;
    }
    return `${amount.toLocaleString()} ден`;
  };

  const colors = isDarkMode ? darkColors : lightColors;

  return (
    <SettingsContext.Provider value={{
      language, setLanguage,
      currency, setCurrency,
      isDarkMode, setIsDarkMode,
      t, formatCurrency, colors
    }}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
