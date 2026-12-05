/**
 * Every interface string the site shows, in English: the source.
 *
 * pt.ts is typed as `Messages`, so a key added here and not translated there
 * fails `tsc -b`, and the build with it. Content with its own structure
 * (services, cards, tools, cases) has its own Portuguese file next to it.
 *
 * Editing a string here changes this file's hash in scripts/i18n-sources.json:
 * the build then fails until pt.ts is updated and the hash restamped
 * (node scripts/check-i18n.mjs --stamp). Same rule as every other source.
 */
export const en = {
  meta: {
    defaultTitle: "Product Designer for Design Systems",
    defaultDescription:
      "Product Designer specialized in Design Systems, with a Computer Science degree. Design systems for Onfly, Whirlpool and Esfera, plus five products built end to end.",
    pageNotFound: "Page not found",
    caseNotFound: "Case not found",
    serviceNotFound: "Service not found",
    toolsTitle: "Free design system tools",
    toolsDescription:
      "Free tools for design systems work: a Chrome extension that audits a UI against WCAG, a semantic colour palette generator, a Figma spec plugin and a portfolio kit.",
  },

  nav: {
    home: "Home",
    work: "Work",
    services: "Services",
    tools: "My tools",
    about: "About",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    theme: "Theme",
    language: "Language",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    /** The switch to the other language, written in that language. */
    otherLanguageShort: "PT",
    otherLanguageName: "Português",
    otherLanguageLabel: "Ler em português",
  },

  hero: {
    role: "Product Designer specializing in Design Systems",
    intro:
      "I own design systems end to end, from design tokens and component architecture to governance. I also build the tools that ship them, with code and AI.",
    seeWork: "See work",
    getInTouch: "Get in touch",
  },

  work: {
    heading: "Selected work",
    designSystems: "Design Systems",
    builtWithAI: "Built with AI",
    viewCase: "View case",
  },

  whatIDo: {
    heading: "What I do",
    seeService: "See the service",
    areas: [
      {
        title: "Design Systems",
        description:
          "Design tokens, component architecture, and governance. I build systems teams actually adopt, from primitives to Design Ops.",
      },
      {
        title: "Product Design",
        description:
          "User flows, prototypes, and interface design. End to end UX/UI, grounded in research and usability.",
      },
      {
        title: "Design Engineering",
        description:
          "A Computer Science background that lets me speak the developers' language, own the design-to-code handoff, and prototype in real code.",
      },
      {
        title: "AI applied to design",
        description:
          "I build tools, agents, and automations that accelerate design work, without waiting on engineering.",
      },
    ],
  },

  about: {
    heading: "About",
    text: "I'm Marcel, a Product Designer specialized in Design Systems, with 13+ years in tech and a Computer Science degree. I build the technical foundation that lets design and engineering move fast together.",
  },

  contact: {
    heading: "Contact",
    available: "Available for work",
    text: "Let's talk. I'm open to Design Systems and Product Design roles, and to projects with teams that need a design system built, fixed or made ready for AI. The fastest way to reach me is email or LinkedIn.",
    seeServices: "See how I work with teams",
    email: "Email",
    /** The brief a project email opens with. */
    mailtoBody: [
      "Hi Marcel,",
      "",
      "Company:",
      "What we are building:",
      "What is not working today:",
      "Timeline:",
      "",
    ],
  },

  footer: {
    builtWith: "Built with React & shadcn/ui",
  },

  case: {
    role: "Role",
    when: "When",
    scope: "Scope",
    outcome: "Outcome",
    onThisPage: "On this page",
    needThis: "Need this for your team?",
    seeService: "See the service",
    backHome: "Back to home",
    notFound: "Case not found",
    seeWork: "See the work",
    logoOf: (company: string) => `${company} logo`,
    caseOf: (name: string) => `${name} case`,
    enlarge: (title: string) => `Enlarge: ${title}`,
    problem: "Problem",
    fix: "Fix",
    viewport: "Viewport",
    steps: "Steps",
    variant: "Variant",
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    close: "Close",
    /** "× 7 brands" on the token tiers figure. */
    brands: "brands",
  },

  tools: {
    eyebrow: "My tools",
    title: "Tools I built, free to use",
    intro:
      "I would rather show what my tools are worth by giving them away. These are the ones I built for design work, each with the case that explains how.",
    free: "Free",
    howBuilt: "How I built it",
    supportHeading: "Support the tools",
    supportText:
      "They are free, with nothing locked behind a payment. If one of them helps your work, you can support it by sending any amount via PayPal to this email:",
    copy: "Copy PayPal email",
    copied: "Copied",
    copyFailed: "Could not copy the email. Please copy it manually.",
    copiedAnnounce: "PayPal email copied to the clipboard.",
  },

  services: {
    back: "Services",
    startProject: "Start a project",
    whatIDeliver: "What I deliver",
    twoWays: "Two ways to work",
    twoWaysIntro:
      "Advise your team, or build with it. A project can start as one and become the other.",
    whereDone: "Where I have done this",
    howItWorks: "How it works",
    questions: "Questions",
    related: "Related",
    relatedLabel: "Related services",
    allServices: "All services",
    seeAll: "See all services",
    notFound: "Service not found",
    whatICanDo: "What I can do for your team",
    seeService: "See the service",
    projectSubject: (name: string) => `Project: ${name}`,
    inquirySubject: "Project inquiry",
    ctaHeading: "Tell me about your project",
    ctaBadge: "Taking new projects",
    ctaText:
      "Email works best. Tell me what you are building, what is not working today, and when you need it. The email opens with those questions already in it.",
    ctaEmail: "Email me about a project",
  },

  notFound: {
    title: "This page doesn't exist",
    text: "The link may be out of date, or the address slightly off. The work is all on the home page.",
    seeWork: "See the work",
    backHome: "Back home",
  },

  /** JSON-LD for the Person on every page. Mirrors the Home's "What I do". */
  schema: {
    jobTitle: "Product Designer, Design Systems",
    personDescription:
      "Product Designer specializing in Design Systems. Owns design systems end to end, from design tokens and component architecture to governance, and builds the tools that ship them, with code and AI.",
    knowsAbout: [
      "Design systems",
      "Design tokens",
      "Component architecture",
      "Design system governance",
      "Design Ops",
      "Product design",
      "Prototyping",
      "Design engineering",
      "Accessibility",
    ],
  },
}

export type Messages = typeof en
