import { Mail } from "lucide-react"
import { EMAIL, LINKEDIN } from "@/content/contact"
import { useMessages } from "@/i18n/messages"

// Lucide dropped brand icons, so LinkedIn is an inline SVG.
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0z" />
    </svg>
  )
}

/**
 * The site's two ways to reach Marcel, as the pair of pill buttons the Home's
 * Contact introduced. The services pages pass a mailto that names the service.
 * Full width stacked on mobile, inline from sm up.
 */
export function ContactButtons({
  emailHref = `mailto:${EMAIL}`,
  emailLabel,
}: {
  emailHref?: string
  emailLabel?: string
}) {
  const t = useMessages().contact
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a
        href={emailHref}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:py-2.5"
      >
        <Mail className="size-4" aria-hidden="true" />
        {emailLabel ?? t.email}
      </a>
      <a
        href={LINKEDIN}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-2.5"
      >
        <LinkedInIcon className="size-4" />
        LinkedIn
      </a>
    </div>
  )
}
