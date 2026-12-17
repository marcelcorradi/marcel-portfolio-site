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

  /**
   * The WCAG 2.2 reference (/tools/wcag, decided 2026-12-17). The criteria's
   * own words are in src/content/wcag/copy; these are the page around them.
   */
  wcag: {
    seoTitle: "WCAG 2.2 checklist and quick reference",
    seoDescription:
      "All WCAG 2.2 success criteria in plain words, with who each one helps and how to test it. Filter by level and role, then export the test steps as a checklist.",
    eyebrow: "Free tool · WCAG 2.2",
    title: "WCAG 2.2 checklist",
    intro:
      "All 86 success criteria of WCAG 2.2, plus the one it removed, in plain words. Filter by level, role or who it helps, open a criterion to see how to meet it and how to test it, and export the test steps as a checklist for a ticket.",
    credit:
      "Original text based on WCAG 2.2 by the W3C. This is not an official W3C document: for conformance, the W3C text is the reference.",
    readSpec: "Read WCAG 2.2 at W3C",

    /** The row on /tools. */
    toolName: "WCAG 2.2 checklist",
    toolKind: "Reference",
    toolDescription:
      "Every WCAG 2.2 criterion in plain words, with who it helps, how to test it, pass and fail examples, live tools for contrast and target size, and test steps you can export as a checklist.",
    toolAction: "Open the checklist",

    filters: "Filter the criteria",
    search: "Search",
    searchPlaceholder: "Contrast, keyboard, 2.4.7",
    level: "Level",
    principle: "Principle",
    role: "Role",
    affects: "Helps",
    any: "Any",
    newIn22: "New in 2.2",
    automatable: "Partly automatable",
    clearFilters: "Clear filters",
    results: (shown: number, total: number) =>
      shown === total ? `${total} criteria` : `${shown} of ${total} criteria`,
    noResults: "No criterion matches these filters.",

    exportHeading: "Test checklist",
    exportText: (count: number) =>
      `Turns the ${count} criteria on screen into their test steps, as a Markdown checklist for a ticket or a review doc. Filter first to narrow it down.`,
    copyMarkdown: "Copy as Markdown",
    downloadMarkdown: "Download .md",
    copied: "Copied. Paste it into your ticket or doc.",
    copyFailed: "This browser blocked the copy. Use the download instead.",
    exportTitle: "WCAG 2.2 test checklist",
    exportAll: "All criteria",
    exportNote: (scope: string, url: string, date: string) => `${scope}. From ${url} on ${date}.`,
    exportFile: "wcag-2-2-test-checklist",

    roles: { design: "Design", dev: "Development", content: "Content" },
    disabilities: {
      blind: "Blind",
      "low-vision": "Low vision",
      "color-vision": "Colour blindness",
      deaf: "Deaf and hard of hearing",
      motor: "Motor",
      cognitive: "Cognitive",
      "seizures-motion": "Seizures and motion",
    },
    principles: {
      perceivable: "Perceivable",
      operable: "Operable",
      understandable: "Understandable",
      robust: "Robust",
    },
    guidelines: {
      "1.1": "Text Alternatives",
      "1.2": "Time-based Media",
      "1.3": "Adaptable",
      "1.4": "Distinguishable",
      "2.1": "Keyboard Accessible",
      "2.2": "Enough Time",
      "2.3": "Seizures and Physical Reactions",
      "2.4": "Navigable",
      "2.5": "Input Modalities",
      "3.1": "Readable",
      "3.2": "Predictable",
      "3.3": "Input Assistance",
      "4.1": "Compatible",
    },
    levelName: (level: string) => `Level ${level}`,
    removed: "Removed in 2.2",
    since: (version: string) => `Since WCAG ${version}`,
    newBadge: (version: string) => `New in ${version}`,
    readAtW3c: "Read it at W3C",

    breadcrumb: "Breadcrumb",
    tools: "Tools",
    hubCrumb: "WCAG 2.2",
    plain: "In plain words",
    helps: "Who it helps",
    meet: "How to meet it",
    tryIt: "Try it",
    test: "How to test it",
    fails: "Common failures",
    example: "Example",
    failsCode: "Fails",
    passesCode: "Passes",
    related: "Related criteria",
    source: "Official source",
    sourceText: (id: string) =>
      `The normative text of ${id}, its intent, examples and techniques are in W3C's Understanding document.`,
    sourceLink: (id: string) => `Understanding ${id} at W3C`,
    previous: "Previous",
    next: "Next",
    allCriteria: "All criteria",
    pageNav: "Previous and next criteria",
    notFound: "Criterion not found",

    designAuditHeading: "Check it with Design Audit",
    designAuditText:
      "Design Audit, my free Chrome extension, runs axe-core on the pages you browse. These axe rules check part of this criterion automatically:",
    designAuditNote:
      "Automated checks never cover a criterion completely. Test the rest by hand, with the steps above.",
    designAuditCta: "Add Design Audit to Chrome",
    hubAuditHeading: "Audit any page with Design Audit",
    hubAuditText: (count: number) =>
      `Design Audit, my free Chrome extension, audits the page you have open against WCAG with axe-core, and reads its design tokens, colours, type and spacing. It checks part of ${count} criteria on this list automatically.`,
    hubAuditNote:
      "Automated checks never cover a criterion completely: the test steps on each criterion page cover the rest.",
    hubAuditFilter: (count: number) => `See the ${count} criteria it checks`,

    contrast: {
      heading: "Contrast checker",
      foreground: "Text or foreground colour",
      background: "Background colour",
      ratio: "Contrast ratio",
      sample: "Sample text in the chosen colours",
      invalid: "Enter a hex colour like #1a2b3c.",
      swap: "Swap colours",
      checks: [
        { label: "Normal text, AA", min: 4.5 },
        { label: "Large text, AA", min: 3 },
        { label: "Interface parts and graphics, AA", min: 3 },
        { label: "Normal text, AAA", min: 7 },
        { label: "Large text, AAA", min: 4.5 },
      ],
      passes: "Passes",
      failsLabel: "Fails",
    },
    target: {
      heading: "Target size preview",
      size: "Target size",
      gap: "Space between targets",
      minimum: "2.5.8 Target Size (Minimum), AA",
      enhanced: "2.5.5 Target Size (Enhanced), AAA",
      passes: "Passes",
      failsLabel: "Fails",
      explain:
        "The dashed circles are 24 px wide and centred on each target. At level AA, a target smaller than 24 px still passes if its circle does not overlap a neighbour or its circle.",
      figure: (size: number, gap: number) =>
        `Three targets of ${size} px with ${gap} px between them`,
    },
    spacing: {
      heading: "Text spacing test",
      apply: "Apply the 1.4.12 spacing",
      values:
        "Line height 1.5, paragraph spacing 2 times the font size, letter spacing 0.12 and word spacing 0.16 times the font size.",
      cardTitle: "Order summary",
      cardText:
        "Two items, shipped together. Delivery in three to five working days, with tracking sent by email.",
      button: "Pay now",
      fixedLabel: "Fixed height, clips the text",
      flexibleLabel: "Grows with the text",
    },
    reflow: {
      heading: "Reflow preview",
      caption:
        "Both frames are 320 px wide, the width of a desktop page zoomed to 400%. Scroll inside each one.",
      fixed: "Fixed width: scrolls sideways",
      responsive: "Responsive: one column",
      itemTitle: "Wireless mouse",
      itemPrice: "$49",
      itemText: "Quiet clicks, two years of battery.",
    },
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
