'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  LANGUAGES,
  TRANSLATIONS,
  type LanguageCode,
  type TranslationKey,
} from '@/lib/i18n/translations';

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (key) => TRANSLATIONS.en[key],
});

const STORAGE_KEY = 'vrudamm_lang';

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean },
          elementId: string
        ) => void;
      };
    };
  }
}

function setGoogleTranslateCookie(code: LanguageCode) {
  const value = code === 'en' ? '/en/en' : `/en/${code}`;
  document.cookie = `googtrans=${value}; path=/`;
  document.cookie = `googtrans=${value}; path=/; domain=${window.location.hostname}`;
}

function triggerGoogleTranslate(code: LanguageCode) {
  const select = document.querySelector<HTMLSelectElement>('.goog-te-combo');
  if (select) {
    select.value = code;
    select.dispatchEvent(new Event('change'));
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
      if (saved && LANGUAGES.some((l) => l.code === saved)) {
        setLangState(saved);
        document.documentElement.lang = saved;
        setGoogleTranslateCookie(saved);
      }
    } catch {
      // ignore storage errors
    }

    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: 'en,de,es,pt,ru,id,vi,ms',
          autoDisplay: false,
        },
        'google_translate_element'
      );
      const saved = (localStorage.getItem(STORAGE_KEY) as LanguageCode | null) || 'en';
      if (saved !== 'en') {
        setTimeout(() => triggerGoogleTranslate(saved), 400);
      }
    };

    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const setLang = (code: LanguageCode) => {
    setLangState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
      document.documentElement.lang = code;
      setGoogleTranslateCookie(code);
      triggerGoogleTranslate(code);
      if (code === 'en') {
        window.location.reload();
      }
    } catch {
      // ignore storage errors
    }
  };

  const t = (key: TranslationKey): string => {
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key];
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div id="google_translate_element" style={{ display: 'none' }} aria-hidden="true" />
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
