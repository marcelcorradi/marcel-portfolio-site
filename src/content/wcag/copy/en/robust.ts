import type { CopyTable } from "../types"

/** Principle 4, Robust. English is the source: edit pt/robust.ts in the same commit. */
export const robust: CopyTable = {
  "4.1.1": {
    title: "Parsing",
    seoTitle: "WCAG 4.1.1 Parsing, removed in WCAG 2.2",
    summary:
      "Parsing was removed in WCAG 2.2 and is treated as always met for HTML in 2.0 and 2.1. Browsers and assistive technology now repair markup errors themselves.",
    plain: [
      "4.1.1 asked for well-formed markup: complete start and end tags, correct nesting, no duplicate attributes, unique ids. It existed because early assistive technology parsed HTML on its own and broke on errors.",
      "Today browsers build the accessibility tree and repair markup consistently, so W3C removed the criterion in WCAG 2.2 and marked it as always satisfied in 2.0 and 2.1. The problems that still matter, such as duplicate ids that break labels, are caught by 1.3.1 and 4.1.2.",
    ],
    helps: "Nobody directly any more. Its real concerns now live in 1.3.1 and 4.1.2.",
    meet: {
      dev: [
        "Remove 4.1.1 from your audit checklist if you test against WCAG 2.2.",
        "Keep ids unique where they are referenced by labels and ARIA, which 4.1.2 still requires.",
      ],
    },
    test: [
      "Nothing to test for 4.1.1. Test referenced ids under 4.1.2 and structure under 1.3.1.",
    ],
    fails: [
      "Audit reports that still fail pages on 4.1.1 for validator errors with no user impact.",
    ],
  },

  "4.1.2": {
    title: "Name, Role, Value",
    summary:
      "Every interface component exposes its name, its role and its current state or value to assistive technology, and announces changes when they happen.",
    plain: [
      "A screen reader needs to know what each control is (button, checkbox, tab), what it is called (\"Save\"), and what state it is in (checked, expanded, selected). Native HTML elements provide all of this. Custom widgets must add it with ARIA.",
    ],
    helps: "Screen reader users, voice control users and people using switch devices.",
    meet: {
      dev: [
        "Use native elements whenever possible: button, input, select, details.",
        "For custom widgets, follow the ARIA Authoring Practices: role, accessible name, and states like aria-expanded, aria-checked, aria-selected.",
        "Update those states in code when they change.",
      ],
    },
    test: [
      "Inspect each custom control in the browser's accessibility tree: correct role, name and state?",
      "Use a screen reader on toggles, tabs, menus and dialogs: are state changes announced?",
      "Run axe or Design Audit, which check many ARIA and naming rules.",
    ],
    fails: [
      "A div styled as a toggle with no role and no checked state.",
      "An accordion that never updates aria-expanded.",
      "Buttons with an icon and no accessible name.",
    ],
  },

  "4.1.3": {
    title: "Status Messages",
    summary:
      "Status messages, like \"saved\", \"3 results\" or \"added to cart\", are announced by screen readers without moving focus, using live regions or status roles.",
    plain: [
      "When something updates on screen without a page load, sighted users see it. Screen reader users hear nothing unless the message is in a live region (role=\"status\", role=\"alert\" or aria-live).",
    ],
    helps: "Screen reader users and people with cognitive disabilities who need confirmation.",
    meet: {
      dev: [
        "Put status text in a container with role=\"status\" (polite) or role=\"alert\" (urgent) that is in the page before the message arrives.",
        "Keep focus where it is: status messages should not steal it.",
      ],
    },
    test: [
      "With a screen reader on, trigger searches, saves and cart actions: is the result announced?",
    ],
    fails: [
      "A \"Copied\" toast that screen readers never hear.",
      "Search result counts that update silently.",
    ],
  },
}
