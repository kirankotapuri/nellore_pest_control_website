import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import te from './locales/te.json';
import en from './locales/en.json';
import hi from './locales/hi.json';
import kn from './locales/kn.json';
import ta from './locales/ta.json';

export type SupportedLang = 'te' | 'en' | 'hi' | 'kn' | 'ta';

export const LANGUAGES: { code: SupportedLang; nativeLabel: string; fontUrl?: string }[] = [
  {
    code: 'te',
    nativeLabel: 'తెలుగు',
    fontUrl:
      'https://fonts.googleapis.com/css2?family=Noto+Sans+Telugu:wght@400;600;700;800&display=swap',
  },
  { code: 'en', nativeLabel: 'English' },
  {
    code: 'hi',
    nativeLabel: 'हिन्दी',
    fontUrl:
      'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700;800&display=swap',
  },
  {
    code: 'kn',
    nativeLabel: 'ಕನ್ನಡ',
    fontUrl:
      'https://fonts.googleapis.com/css2?family=Noto+Sans+Kannada:wght@400;600;700;800&display=swap',
  },
  {
    code: 'ta',
    nativeLabel: 'தமிழ்',
    fontUrl:
      'https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;600;700;800&display=swap',
  },
];

function applyLanguageEnvironment(lang: SupportedLang) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  const meta = LANGUAGES.find((l) => l.code === lang);
  if (meta?.fontUrl) {
    const id = `font-${lang}`;
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = meta.fontUrl;
      document.head.appendChild(link);
    }
  }
}

function detectInitialLang(): SupportedLang {
  if (typeof window === 'undefined') return 'te';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang') as SupportedLang | null;
  if (urlLang && LANGUAGES.some((l) => l.code === urlLang)) return urlLang;

  const saved = localStorage.getItem('lang') as SupportedLang | null;
  if (saved && LANGUAGES.some((l) => l.code === saved)) return saved;

  const browser = navigator.language.slice(0, 2) as SupportedLang;
  if (LANGUAGES.some((l) => l.code === browser)) return browser;

  return 'te';
}

const initialLang = detectInitialLang();
applyLanguageEnvironment(initialLang);

i18n.use(initReactI18next).init({
  resources: {
    te: { translation: te },
    en: { translation: en },
    hi: { translation: hi },
    kn: { translation: kn },
    ta: { translation: ta },
  },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

i18n.on('languageChanged', (lng) => {
  const code = lng as SupportedLang;
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('lang', code);
  }
  applyLanguageEnvironment(code);
});

export default i18n;
