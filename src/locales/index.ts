// Site language. To add one, copy en.ts, translate it and list it in `locales`.
// Each language is typed as `Locale`, so the type check reports missing texts.
import en from './en';

export type Locale = typeof en;

const locales = { en } satisfies Record<string, Locale>;

/** Language the site is built in. */
const active: keyof typeof locales = 'en';

export const t: Locale = locales[active];

/** Entries of the language menu in the footer. */
export const languages = Object.entries(locales).map(([id, locale]) => ({ id, name: locale.name, current: id === active }));
