import type { LangCode } from '../languages.ts';

import { ar } from './ar.ts';
import { de } from './de.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { fr } from './fr.ts';
import { hi } from './hi.ts';
import { id } from './id.ts';
import { ja } from './ja.ts';
import { ko } from './ko.ts';
import { pt } from './pt.ts';
import { ru } from './ru.ts';
import { zh } from './zh.ts';

/** The shape every language's strings must have. English defines it. */
export type UIStrings = typeof en;

/**
 * Typed as `Record<LangCode, UIStrings>` so adding a language to the registry
 * without adding its strings file is a compile error.
 */
export const UI: Record<LangCode, UIStrings> = { en, ar, es, fr, pt, de, ru, zh, hi, id, ja, ko };

/** UI strings for a language. */
export function useTranslations(lang: LangCode): UIStrings {
  return UI[lang];
}
