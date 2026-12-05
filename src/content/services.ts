/**
 * The services on /services and /services/<slug>: every word those pages show.
 *
 * Copy lives here rather than in Markdown because a service page is structured
 * (two formats, proof per case, an FAQ) and the case frontmatter parser only
 * reads flat fields. Same pattern as src/content/tools.ts.
 *
 * Rules for editing (portfolio-content): every claim traces to a published
 * case or to content-drafts/services.md. Not claimed as experience: building an
 * MCP server, Storybook, Style Dictionary, Tokens Studio, Cursor setups. No
 * price, no promised durations. No dash joining clauses.
 *
 * The slug is the URL. It is frozen once live: renaming one loses what it has
 * earned in search (see the portfolio-seo skill).
 *
 * Portuguese: services.pt.ts, same shape and the same English slugs as keys.
 * Every edit here goes there too, in the same commit (scripts/check-i18n.mjs
 * fails the build otherwise). Read the copy through the getters at the bottom.
 */

import type { Locale } from "@/i18n/locale"
import { engagementStepsPt, servicesHubPt, servicesPt } from "./services.pt"

export interface ServiceItem {
  title: string
  description: string
}

export interface ServiceFormat {
  /** "Advisory" or "Hands-on", in the page's language. */
  label: string
  summary: string
  items: string[]
}

/** A published case that proves the service, with the fact that matters here. */
export interface ServiceProof {
  slug: string
  fact: string
}

export interface ServiceFaq {
  question: string
  answer: string
}

export interface Service {
  slug: string
  /** Short name, for the hub, the nav of related services and the email subject. */
  name: string
  /** One line for the hub's list. */
  summary: string
  /** The search result title, without the site suffix (query-map.md, approved). */
  seoTitle: string
  /** The search snippet, 140 to 160 characters. */
  seoDescription: string
  /** The page's H1. Says what the client gets, in their words. */
  title: string
  intro: string
  problem: { heading: string; paragraphs: string[] }
  deliverables: ServiceItem[]
  formats: [ServiceFormat, ServiceFormat]
  proof: { intro?: string; items: ServiceProof[] }
  faq: ServiceFaq[]
  /** Related services, by slug, linked at the end of the page. */
  related: string[]
}

export const services: Service[] = [
  {
    slug: "ai-ready-design-systems",
    name: "AI-ready design systems",
    summary:
      "Tokens that flow from Figma to code, and skills that keep coding agents inside your design system.",
    seoTitle: "AI-ready design systems for coding agents",
    seoDescription:
      "I make design systems that coding agents follow: tokens that flow from Figma to code, and skills that took an agent from 44% to 98% system conformance.",
    title: "A design system your AI agents actually follow",
    intro:
      "Coding agents are already writing your interface. Without the design system in their context, they write a raw input and a hex color they invented. I set up the system so agents build with it: tokens that leave Figma as data and reach your code, and skills that keep generated screens inside the system.",
    problem: {
      heading: "Why agents drift from the system",
      paragraphs: [
        "Give an agent a prompt and a Figma link and it sees a picture. It does not see that the spacing is a token, that the button has twelve variants, or that your team already has a component for this. So it fills the gaps by guessing, and every guess is a small inconsistency the design system was supposed to prevent.",
        "Speed that reintroduces inconsistency is not speed. The fix is not a better prompt. It is a system a machine can read: decisions stored as data, components the agent knows by name, and rules it gets checked against.",
      ],
    },
    deliverables: [
      {
        title: "Tokens that leave Figma as data",
        description:
          "A token architecture in Figma Variables that exports as structured JSON and converts to the format your code consumes. A designer changes a token, and the value reaches the components without anyone retyping it.",
      },
      {
        title: "Skills that teach agents your system",
        description:
          "Skills and rules that tell a coding agent which components, props and tokens to use, written for your stack and tested on your real screens.",
      },
      {
        title: "A workspace wired to the system",
        description:
          "A VS Code environment where skills read the design system and build front-end prototypes with its real components, and MCP servers such as Figma's set up so the agent reads the source instead of a screenshot.",
      },
      {
        title: "Specs an agent can build from",
        description:
          "Component specs with every variant, property and token name, so an agent implements the component and not a picture of it.",
      },
      {
        title: "A number, not an impression",
        description:
          "Real screens generated with and without the system, graded against assertions such as \"uses the framework's input component\" and \"contains no hardcoded hex\". You see the conformance rate before and after.",
      },
    ],
    formats: [
      {
        label: "Advisory",
        summary:
          "I assess how ready your system is for agents, and your team builds with my guidance.",
        items: [
          "Review of tokens, naming and documentation from an agent's point of view",
          "A prioritized plan: what to structure first, and what can wait",
          "Working sessions with your designers and developers",
          "Review of the skills and rules your team writes",
        ],
      },
      {
        label: "Hands-on",
        summary: "I build it with your team, in your files and your repositories.",
        items: [
          "The token pipeline from Figma to your code format",
          "Skills and rules for your agents, tested on your screens",
          "Editor and MCP setup for designers and front-end developers",
          "A conformance benchmark, before and after",
        ],
      },
    ],
    proof: {
      items: [
        {
          slug: "onfly-design-system",
          fact: "Figma Variables to JSON to SCSS, built as a skill and a script, and a design agent whose system conformance went from 44% to 98%.",
        },
        {
          slug: "spec-forge",
          fact: "A Figma plugin that turns a component into a spec a coding agent can read: layers, variants and the system's own token names.",
        },
        {
          slug: "portfolio-kit",
          fact: "This site was built with Claude Code skills that design and write it. The kit is those skills, free under MIT.",
        },
      ],
    },
    faq: [
      {
        question: "Which AI tools do you work with?",
        answer:
          "I build most of this with Claude Code, in VS Code, and I have set up MCP servers such as Figma's in real work. The token pipeline and the specs are plain data, so your team is not locked into one tool.",
      },
      {
        question: "Do we need a design system first?",
        answer:
          "No. If there is none, the foundation comes first, and it gets built readable by machines from day one. That work is described under design tokens and component libraries.",
      },
      {
        question: "Does this replace our designers or developers?",
        answer:
          "No. The design agent I built at Onfly leaves the machine on purpose at three points: it asks when a story is missing something, escalates to a designer when it cannot make a call, and waits for approval before anything counts as delivered.",
      },
    ],
    related: ["design-tokens-component-libraries", "design-system-consulting"],
  },
  {
    slug: "design-tokens-component-libraries",
    name: "Design tokens and component libraries",
    summary:
      "Token architecture and component libraries in Figma and in code, multi-brand when you need it.",
    seoTitle: "Design tokens and component libraries",
    seoDescription:
      "Design token architecture and component libraries in Figma and in code, multi-brand when needed. Built for Whirlpool, Onfly and Santander's Esfera.",
    title: "A foundation your libraries can stand on",
    intro:
      "Token architecture and component libraries in Figma and in code, built so a decision is made once and every screen follows. Multi-brand when you need it, and adopted without stopping your roadmap.",
    problem: {
      heading: "Values, but no system deciding them",
      paragraphs: [
        "Most products do not lack values. They lack a system that decides them. Auditing Onfly's main screens found 102 type variants, 60 colors with no organization and 101 spacing values. Every one of them was once a reasonable local decision.",
        "And most teams cannot stop to rebuild. At Whirlpool the Figma libraries were already live and in daily use, so the foundation had to arrive as a layer underneath them, linkable, and adopted one library at a time.",
      ],
    },
    deliverables: [
      {
        title: "Token architecture",
        description:
          "Primitive, semantic and component tiers, where semantic tokens point at primitives and nothing downstream owns a number. Change the scale and every layout follows.",
      },
      {
        title: "Multi-brand and multi-platform",
        description:
          "One set of token names shared by every brand, so adding a brand means filling in values instead of forking a library. Desktop and mobile as modes of the same tokens, not duplicate sets.",
      },
      {
        title: "Component libraries in Figma",
        description:
          "Components with auto layout, slots and variants, resolved once and themed by tokens, instead of one component per brand.",
      },
      {
        title: "Components in code",
        description:
          "Components built or updated in your framework with your developers, reading from the same tokens as the Figma library.",
      },
      {
        title: "Documentation and rules",
        description:
          "Usage documentation and system rules, so the library keeps working after the person who built it moves on.",
      },
    ],
    formats: [
      {
        label: "Advisory",
        summary:
          "I design the architecture and review the work, and your team builds it.",
        items: [
          "Review of your current tokens and libraries",
          "A token architecture designed for your brands and platforms",
          "A migration path that keeps current libraries working",
          "Reviews while your team builds",
        ],
      },
      {
        label: "Hands-on",
        summary: "I build the foundation and the libraries with your team.",
        items: [
          "Token architecture built in Figma Variables",
          "Components crafted in Figma, with variants and documentation",
          "Components in code, with your developers",
          "Adoption planned into your product squads' work",
        ],
      },
    ],
    proof: {
      items: [
        {
          slug: "whirlpool-design-system",
          fact: "A global foundation where all 7 brands on web share the same 379 theme tokens, under the same names. Live in its second month.",
        },
        {
          slug: "onfly-design-system",
          fact: "611 tokens and 143 components, connected from Figma to a Vue and Quasar framework, adopted by 5 designers and around 40 developers.",
        },
        {
          slug: "esfera-design-system",
          fact: "224 tokens, 59 components and 443 variants for Santander's loyalty program, delivered in Figma and in code.",
        },
      ],
    },
    faq: [
      {
        question: "Can you work with our existing libraries?",
        answer:
          "Yes, and that is usually the better path. At Whirlpool and at Onfly the libraries and the framework already existed. The foundation went in underneath them, and adoption was incremental.",
      },
      {
        question: "Do you work in code, or only in Figma?",
        answer:
          "Both. I have a Computer Science degree. At Onfly I built the conversion that turns Figma tokens into the SCSS the framework consumes, and at Esfera the components shipped in code alongside the Figma library.",
      },
      {
        question: "How does a team adopt it without a dedicated system team?",
        answer:
          "At Onfly, each delivery updated at least one component that had not been touched yet. Small enough that no squad had to defend it in planning, and it compounds.",
      },
    ],
    related: ["ai-ready-design-systems", "design-system-consulting"],
  },
  {
    slug: "design-system-consulting",
    name: "Design system consulting and audit",
    summary:
      "An audit of your product and your system, a roadmap, and help getting it adopted.",
    seoTitle: "Design system consulting and audit",
    seoDescription:
      "Design system consulting: a product and accessibility audit benchmarked against competitors, stakeholder research, a roadmap and an adoption plan.",
    title: "Know what your design system needs before you build it",
    intro:
      "An outside read on your product and your system: what is inconsistent, what it costs, and what to do first. Then, if you want it, help making the case internally and getting the system adopted.",
    problem: {
      heading: "Find the problem you actually have",
      paragraphs: [
        "A design system fails more often at adoption than at craft. Teams build a library nobody asked for, or keep a system alive that nobody owns. At Onfly the system was not missing. It was orphaned: a framework and a Figma library that had never been connected.",
        "So the first job is finding out which problem you have, and measuring it well enough that the people who fund the work believe it.",
      ],
    },
    deliverables: [
      {
        title: "Product audit",
        description:
          "Color, typography, spacing, grid and components measured across your main screens, and benchmarked against competitors solving the same problem.",
      },
      {
        title: "Accessibility baseline",
        description:
          "An automated WCAG 2.1 A and AA pass, with each violation tied to the criterion it breaks and the fix written next to it.",
      },
      {
        title: "Stakeholder research",
        description:
          "Interviews across design, engineering, product and leadership, organized into evidence you can filter and point at in any meeting.",
      },
      {
        title: "Roadmap and governance",
        description:
          "What to build first, who owns what, how requests reach the system, and how squads adopt it without stopping their roadmaps.",
      },
      {
        title: "The internal case",
        description:
          "When nobody has asked for a design system yet, the argument has to be strong enough for the people who stay to carry it.",
      },
    ],
    formats: [
      {
        label: "Advisory",
        summary: "I diagnose and plan, and your team executes.",
        items: [
          "Audit report with a competitor benchmark and an accessibility baseline",
          "Stakeholder interviews and their findings",
          "A roadmap and a governance model",
          "Support presenting it to leadership",
        ],
      },
      {
        label: "Hands-on",
        summary: "I run the audit and then lead the system with your team.",
        items: [
          "The audit, then the foundation built on its findings",
          "Pilot flows redesigned and turned into system material",
          "An intake process for design system requests",
          "Adoption negotiated into the squads' roadmaps",
        ],
      },
    ],
    proof: {
      items: [
        {
          slug: "onfly-design-system",
          fact: "24 stakeholder interviews and 482 insights, then an audit that found 102 type variants and 26% WCAG compliance on the home page.",
        },
        {
          slug: "esfera-design-system",
          fact: "A design system nobody had asked for, argued for internally until a team was staffed around it.",
        },
        {
          slug: "design-audit",
          fact: "The extension I built to get through the Onfly audit. It collects a site's tokens, colors, type and spacing in minutes, free on the Chrome Web Store.",
        },
      ],
    },
    faq: [
      {
        question: "We already have a design system. Is an audit still useful?",
        answer:
          "Often more useful. Whirlpool's mobile system had a real token structure, but 252 of each theme's 321 tokens were component tokens and only 69 were semantic. An audit finds the shape of the problem, not only the gaps.",
      },
      {
        question: "What do you need from us to start?",
        answer:
          "Access to the product and its main flows, the design files if there are any, and time with the people who will live with the system.",
      },
      {
        question: "Can you also build what the audit recommends?",
        answer:
          "Yes. That is the hands-on format, and the build itself is described under design tokens and component libraries.",
      },
    ],
    related: ["design-tokens-component-libraries", "ai-ready-design-systems"],
  },
  {
    slug: "product-design-ai-prototyping",
    name: "Product design and AI prototyping",
    summary:
      "Flows and interfaces in Figma, then working prototypes built with AI in your own stack.",
    seoTitle: "Product design and AI prototyping in code",
    seoDescription:
      "Product design end to end: flows and interfaces in Figma, then working prototypes built with AI in your stack, using your design system's real components.",
    title: "From a flow in Figma to a prototype that runs",
    intro:
      "Product design end to end: user flows and interfaces in Figma, and then working prototypes built with AI in your own stack, using your design system's real components.",
    problem: {
      heading: "A picture of a flow is not the flow",
      paragraphs: [
        "A clickable Figma prototype shows how a flow looks. It does not show what happens with real data, real states and real components, and that is where most of the open questions are. Front-end time to answer them is usually the scarcest thing on the team.",
        "I design the flow, and then I build it. My background is Computer Science, so a prototype from me runs in your stack instead of standing in for it.",
      ],
    },
    deliverables: [
      {
        title: "Flows and interfaces",
        description:
          "User flows and interface design at desktop and mobile width, grounded in research and taken to stakeholders for approval.",
      },
      {
        title: "Prototypes in code",
        description:
          "Working front-end prototypes built with AI coding tools, in your framework, using your design system's components.",
      },
      {
        title: "Prototypes that respect the system",
        description:
          "Skills that make the agent reach for your components and tokens, so a prototype does not drift from the product it is testing.",
      },
      {
        title: "Small products, shipped",
        description:
          "When it makes sense, a small product taken all the way: design, code, data and deploy.",
      },
    ],
    formats: [
      {
        label: "Advisory",
        summary: "I guide your team's product design and how it prototypes with AI.",
        items: [
          "Review of flows and interfaces",
          "UX direction for a feature or a product",
          "A prototyping workflow with AI, set up in your stack",
          "Coaching for designers who want to prototype in code",
        ],
      },
      {
        label: "Hands-on",
        summary: "I design it and build the prototype.",
        items: [
          "Flows and interfaces designed in Figma",
          "Prototypes built in code with your components",
          "Iterations with your stakeholders and users",
          "A handoff your developers can build from",
        ],
      },
    ],
    proof: {
      intro:
        "Two of these are products I designed and built on my own, not client prototypes. They show the same skill: taking an idea from a flow to something that runs.",
      items: [
        {
          slug: "esfera-design-system",
          fact: "Onboarding and checkout redesigned at desktop and mobile width, and approved with stakeholders before any of it became system material.",
        },
        {
          slug: "atomic-colors",
          fact: "A free web app that turns one color into a full palette, checks it for color blindness and exports it in five formats. Designed and built on my own.",
        },
        {
          slug: "radar-do-scoop",
          fact: "A live site that checks supplement prices every day and flags fake discounts. Bot, site and data pipeline, built end to end.",
        },
      ],
    },
    faq: [
      {
        question: "Which stack do you prototype in?",
        answer:
          "Yours. The point of a prototype in code is that it uses your framework and your components. I have worked with Vue and Quasar at Onfly, and with React on this site and on my own tools.",
      },
      {
        question: "Is the prototype production code?",
        answer:
          "It is real code in your stack, but it is a prototype: built to answer design questions fast. Your developers decide what moves into production.",
      },
      {
        question: "Do you do research too?",
        answer:
          "Yes. Desk research, benchmarking, heuristic reviews and usability tests, scaled to what the decision needs.",
      },
    ],
    related: ["ai-ready-design-systems", "design-tokens-component-libraries"],
  },
]

export interface ServicesHub {
  seoTitle: string
  seoDescription: string
  eyebrow: string
  title: string
  intro: string
  formats: [ServiceFormat, ServiceFormat]
  credentials: string
}

/** The hub page, /services. */
export const servicesHub: ServicesHub = {
  seoTitle: "Design system and product design services",
  seoDescription:
    "Design system consulting and hands-on work: AI-ready design systems, design tokens and component libraries, audits, and product design with prototypes in code.",
  eyebrow: "Services",
  title: "Design systems that work in Figma, in code and for AI agents",
  intro:
    "I help product teams build, fix and scale their design systems, and design the products on top of them. As an advisor to your team, or hands-on inside it. I work remotely from Brazil.",
  formats: [
    {
      label: "Advisory",
      summary:
        "I diagnose, plan and review. Your team builds, and I keep it on course.",
      items: [
        "Audits and architecture reviews",
        "Roadmaps and governance",
        "Working sessions and reviews with your team",
      ],
    },
    {
      label: "Hands-on",
      summary:
        "I build with your team, in your Figma files and your repositories.",
      items: [
        "Tokens, components and libraries",
        "Pipelines and skills for AI agents",
        "Flows, interfaces and prototypes in code",
      ],
    },
  ],
  credentials:
    "13+ years in tech, a Computer Science degree, and design systems for Whirlpool, Onfly and Santander's Esfera.",
}

/** The same four steps on every services page: a real sequence, so numbered. */
export const engagementSteps: ServiceItem[] = [
  {
    title: "Write to me",
    description:
      "A few lines on the product, the team and what is not working. No formal brief needed.",
  },
  {
    title: "We talk",
    description:
      "I reply with questions, and we set up a call to understand the context.",
  },
  {
    title: "A written proposal",
    description:
      "Scope, format and timeline in writing, so we agree on what done means.",
  },
  {
    title: "The work",
    description:
      "Regular check-ins, and everything delivered in your files and repositories.",
  },
]

/**
 * The Portuguese list must mirror this one: same services, same order, same
 * proof and related slugs. Checked when the module loads, so the build's server
 * render fails on a mismatch instead of shipping a half-translated page.
 */
function assertMirrors(en: Service[], pt: Service[]) {
  const shape = (list: Service[]) =>
    JSON.stringify(
      list.map((s) => [s.slug, s.related, s.proof.items.map((p) => p.slug), s.faq.length]),
    )
  if (shape(en) !== shape(pt)) {
    throw new Error(
      "services.pt.ts does not mirror services.ts (slugs, order, proof, related or FAQ count). Translate the change.",
    )
  }
}
assertMirrors(services, servicesPt)

export function getServices(locale: Locale = "en"): Service[] {
  return locale === "pt" ? servicesPt : services
}

export function getServicesHub(locale: Locale = "en"): ServicesHub {
  return locale === "pt" ? servicesHubPt : servicesHub
}

export function getEngagementSteps(locale: Locale = "en"): ServiceItem[] {
  return locale === "pt" ? engagementStepsPt : engagementSteps
}

/** By English slug. */
export function getService(slug: string, locale: Locale = "en"): Service | undefined {
  return getServices(locale).find((s) => s.slug === slug)
}

/**
 * The service each case leads to, linked at the end of the case. Explicit
 * rather than derived from the proof lists, because Onfly proves three
 * services and the case should point at the one it argues best.
 */
const CASE_SERVICE: Record<string, string> = {
  "onfly-design-system": "ai-ready-design-systems",
  "whirlpool-design-system": "design-tokens-component-libraries",
  "esfera-design-system": "design-system-consulting",
  "design-audit": "design-system-consulting",
  "spec-forge": "ai-ready-design-systems",
  "portfolio-kit": "ai-ready-design-systems",
  "atomic-colors": "product-design-ai-prototyping",
  "radar-do-scoop": "product-design-ai-prototyping",
}

export function getServiceForCase(
  caseSlug: string,
  locale: Locale = "en",
): Service | undefined {
  const slug = CASE_SERVICE[caseSlug]
  return slug ? getService(slug, locale) : undefined
}
