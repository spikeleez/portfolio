/** English text to its translation. */
export type Dictionary = Record<string, string>;

export type Translate = (text: string) => string;

/**
 * Looks each text up in the dictionaries, in order. Text without an entry stays in English,
 * so an edited original never shows an outdated translation.
 */
export function createTranslate(...dictionaries: Dictionary[]): Translate {
  return (text) => dictionaries.find((dictionary) => Object.hasOwn(dictionary, text))?.[text] ?? text;
}
