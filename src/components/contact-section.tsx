import { ContactButtons } from "@/components/contact-buttons"
import { ArrowLink } from "@/components/service-blocks"

export function ContactSection() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-12 pb-20 sm:pt-20">
      {/* About and Contact are two sections in one block: they share a column and
          read as one closing move, but each owns its own id so the nav can land
          on the right one. They were a single #contact section before, which put
          the Contact link at the top of the About copy. */}
      <section id="about" className="scroll-mt-24">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          About
        </h2>
        <div className="mt-6 max-w-2xl">
          <p className="text-lg leading-relaxed text-muted-foreground">
            I'm Marcel, a Product Designer specialized in Design Systems, with
            13+ years in tech and a Computer Science degree. I build the
            technical foundation that lets design and engineering move fast
            together.
          </p>
        </div>
      </section>

      {/* Contact — the close */}
      <section
        id="contact"
        className="mt-14 scroll-mt-24 border-t border-border pt-14"
      >
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Contact
          </h2>
          {/* Availability badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Available for work
          </span>
        </div>

        {/* Two audiences, side by side (decided 2026-12-05): a role, or a
            project. The services pages carry the detail for the second. */}
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
          Let's talk. I'm open to Design Systems and Product Design roles, and
          to projects with teams that need a design system built, fixed or made
          ready for AI. The fastest way to reach me is email or LinkedIn.
        </p>

        <ContactButtons />

        <p className="mt-6">
          <ArrowLink to="/services">See how I work with teams</ArrowLink>
        </p>
      </section>
    </div>
  )
}
