import type { Locale } from "./config";
import en from "./messages/en.json";
import id from "./messages/id.json";

export type Dictionary = typeof id;

const dictionaries: Record<Locale, Dictionary> = { id, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
