/**
 * How to reach Marcel, in one place. The Home's Contact section and every
 * services page read from here.
 *
 * Email only, on purpose: no phone or WhatsApp number anywhere on the site,
 * because a number in the HTML gets scraped and spammed (decided 2026-12-05).
 * Marcel hands WhatsApp over by email to real leads.
 */

import { messages } from "@/i18n/messages"
import type { Locale } from "@/i18n/locale"

export const EMAIL = "marcelcorradi@hotmail.com"
export const LINKEDIN = "https://www.linkedin.com/in/marcel-c-84b26931/"

/**
 * A mailto link for a project inquiry. The subject names the service, so
 * Marcel can tell where a lead came from, and the body is the short brief the
 * page asks for, ready to fill in.
 */
export function projectMailto(subject: string, locale: Locale = "en"): string {
  const body = messages[locale].contact.mailtoBody.join("\n")
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
