import type { Locale } from "../locale";
import { en, type Messages } from "./en";
import { pt } from "./pt";

export type { Messages };

const messages: Record<Locale, Messages> = { en, pt };

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
