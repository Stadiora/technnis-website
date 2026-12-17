import { es, type Dict } from './es';
import { en } from './en';

export type Lang = 'es' | 'en';
export type PageKey = 'home' | 'academies';

const dicts: Record<Lang, Dict> = { es, en };

// Returns the copy for a language.
export const t = (lang: Lang): Dict => dicts[lang];

// Path of each page in each language, without the base path.
export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { es: '/', en: '/en/' },
  academies: { es: '/academias/', en: '/en/academies/' },
};

// Prefixes a site path with the deploy base path (needed while the site is served from /<repo>/).
export const withBase = (path: string): string => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;

// Link to a page (and optional #anchor) in the given language.
export const link = (page: PageKey, lang: Lang, hash = ''): string => withBase(routes[page][lang]) + (hash ? `#${hash}` : '');
