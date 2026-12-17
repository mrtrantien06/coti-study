import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { StudyLanguage } from '../types/curriculum';
import { bi as resolveBi } from './bilingual';

const STORAGE_KEY = 'fpt_study_lang_v1';

export interface LanguageContextValue {
  lang: StudyLanguage;
  setLang: (next: StudyLanguage) => void;
  toggleLang: () => void;
  t: (vi: string, en: string) => string;
  bi: (viText: string | undefined, enText: string | undefined) => string;
}

function readInitialLanguage(): StudyLanguage {
  if (typeof window === 'undefined') return 'vi';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'vi';
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<StudyLanguage>(() => readInitialLanguage());

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // ignore storage errors
      }
    }
  }, [lang]);

  const setLang = useCallback((next: StudyLanguage) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'vi' ? 'en' : 'vi'));
  }, []);

  const t = useCallback(
    (vi: string, en: string) => {
      return lang === 'en' ? en : vi;
    },
    [lang]
  );

  const bi = useCallback(
    (viText: string | undefined, enText: string | undefined) => {
      return resolveBi(viText, enText, lang);
    },
    [lang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t,
      bi
    }),
    [lang, setLang, toggleLang, t, bi]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useStudyLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: 'vi',
      setLang: () => undefined,
      toggleLang: () => undefined,
      t: (vi: string) => vi,
      bi: (viText?: string, enText?: string) => resolveBi(viText, enText, 'vi')
    };
  }
  return ctx;
}
