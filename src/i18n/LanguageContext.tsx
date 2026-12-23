import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type AppLang = 'ar' | 'en';

interface LanguageContextValue {
  lang: AppLang;
  isEn: boolean;
  dir: 'rtl' | 'ltr';
  setLang: (lang: AppLang) => void;
  toggleLang: () => void;
}

const STORAGE_LANG_KEY = 'ai_final_lang_v1';

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLang(): AppLang {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'ar';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLang>(readInitialLang);

  const dir: 'rtl' | 'ltr' = lang === 'en' ? 'ltr' : 'rtl';
  const isEn = lang === 'en';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang, dir]);

  const setLang = (next: AppLang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'ar' ? 'en' : 'ar'));

  return (
    <LanguageContext.Provider value={{ lang, isEn, dir, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
