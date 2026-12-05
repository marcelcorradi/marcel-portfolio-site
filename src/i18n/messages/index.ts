import { useLocale, type Locale } from "@/i18n/locale"
import { en, type Messages } from "./en"
import { pt } from "./pt"

export const messages: Record<Locale, Messages> = { en, pt }

/** The interface strings for the language of the page being rendered. */
export function useMessages(): Messages {
  return messages[useLocale()]
}

export type { Messages }
