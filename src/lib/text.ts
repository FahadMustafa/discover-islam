/**
 * Text helpers, kept free of Astro imports so they can be unit tested directly
 * — the same reason missing-translations.ts stands apart from content.ts.
 */

/**
 * The first sentence of a note.
 *
 * The source register's `notes` are written for whoever maintains it: they
 * record what was fetched, what returned 404 and which translator sits behind a
 * link. A reader looking for the Quran in their language needs one line, so the
 * Quran page shows only the opening sentence and the Sources page keeps the
 * whole thing. Sentence detection is naive on purpose — a full stop, question
 * mark or exclamation followed by whitespace or the end of the string — which
 * suits this prose and would mis-split on an abbreviation like "U.S." if one
 * ever appeared.
 */
export function firstSentence(text: string): string {
  const trimmed = text.trim();
  const match = /^[\s\S]*?[.!?](?=\s|$)/.exec(trimmed);
  return match === null ? trimmed : match[0];
}
