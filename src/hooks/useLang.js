import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { strings } from '../i18n/strings.js';
import { site } from '../config/site.js';

const KEY = 'athal.lang';
const LangContext = createContext(null);

function readStored() {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'ar' || v === 'en' ? v : null;
  } catch {
    return null;
  }
}

function applyToDocument(lang) {
  const root = document.documentElement;
  root.lang = lang;
  root.dir = strings[lang].dir;
  document.title = lang === 'ar' ? 'محمد عذال — معرض الأعمال' : 'Mohammed Athal — Portfolio';
}

export function useLangState() {
  const [lang, setLangRaw] = useState(() => readStored() || site.defaultLanguage);
  const [switching, setSwitching] = useState(false);

  useEffect(() => { applyToDocument(lang); }, [lang]);

  const setLang = useCallback((next) => {
    if (next === lang) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const commit = () => {
      setLangRaw(next);
      try { localStorage.setItem(KEY, next); } catch { /* storage unavailable */ }
    };
    if (reduce) return commit();
    setSwitching(true);
    setTimeout(() => {
      commit();
      requestAnimationFrame(() => setSwitching(false));
    }, 220);
  }, [lang]);

  return { lang, setLang, t: strings[lang], switching };
}

export const LangProvider = LangContext.Provider;
export const useLang = () => useContext(LangContext);

/** Pick the right language from a { ar, en } object. */
export const pick = (obj, lang) => (obj && typeof obj === 'object' ? obj[lang] ?? obj.en : obj);
