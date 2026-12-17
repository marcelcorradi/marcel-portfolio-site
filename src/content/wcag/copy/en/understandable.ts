import type { CopyTable } from "../types"

/** Principle 3, Understandable. English is the source: edit pt/understandable.ts in the same commit. */
export const understandable: CopyTable = {
  "3.1.1": {
    title: "Language of Page",
    summary:
      "Each page declares its main language in code, with the lang attribute, so screen readers pronounce it correctly and browsers can translate and hyphenate it.",
    plain: [
      "A screen reader picks its voice and pronunciation rules from the page language. Without it, Portuguese text read with English rules is close to unintelligible.",
    ],
    helps: "Screen reader users, people using translation tools, and people with reading difficulties.",
    meet: {
      dev: [
        "Set lang on the html element with a valid code: en, pt-BR, es.",
        "In single page apps with several languages, update it when the language changes.",
      ],
    },
    test: [
      "Check the html element has a lang that matches the content.",
      "Run axe or Design Audit to catch a missing or invalid lang.",
    ],
    fails: ["A Brazilian site with lang=\"en\" left over from the template."],
  },

  "3.1.2": {
    title: "Language of Parts",
    summary:
      "Passages in a different language from the page are marked with their own lang attribute, so screen readers switch pronunciation for those words.",
    plain: [
      "A quote in French on an English page, or an English product name in a Portuguese sentence, should carry its language in the markup. Proper names, technical terms and words absorbed into the language are exceptions.",
    ],
    helps: "Screen reader users and people using translation tools.",
    meet: {
      content: ["Flag quotes and passages in another language when you write them."],
      dev: ["Wrap them in an element with lang, for example <span lang=\"fr\">."],
    },
    test: [
      "Find passages in other languages and check their lang attribute.",
      "Run axe or Design Audit to catch invalid lang values.",
    ],
    fails: ["A language switcher listing \"Português\" and \"Español\" without lang on each."],
  },

  "3.1.3": {
    title: "Unusual Words",
    summary:
      "At level AAA, there is a way to find the meaning of jargon, idioms and words used in an unusual way, such as a glossary, inline definitions or linked terms.",
    plain: [
      "Specialised vocabulary and figurative expressions block understanding for many readers. Provide definitions: in the text, in a glossary, or as links.",
    ],
    helps: "People with cognitive and learning disabilities, and people reading in a second language.",
    meet: { content: ["Define technical terms on first use and keep a glossary for recurring ones."] },
    test: ["Look for jargon and idioms and check each has a definition available."],
    fails: ["A health insurance page full of unexplained terms like coinsurance."],
  },

  "3.1.4": {
    title: "Abbreviations",
    summary:
      "At level AAA, the expanded form or meaning of abbreviations and acronyms is available, written out on first use, in a glossary or in the markup.",
    plain: [
      "Acronyms that are obvious to the team are often opaque to readers, and screen readers may spell or mispronounce them. Expand them.",
    ],
    helps: "People with cognitive disabilities and screen reader users.",
    meet: { content: ["Write the full form on first use: \"Web Content Accessibility Guidelines (WCAG)\"."] },
    test: ["Find abbreviations and check their meaning is available."],
    fails: ["Internal acronyms in customer-facing help text."],
  },

  "3.1.5": {
    title: "Reading Level",
    summary:
      "At level AAA, when text needs more than a lower secondary school reading level, a simpler version or extra content like a summary or images is available.",
    plain: [
      "Complex sentences and dense vocabulary shut out many readers. Write plainly, and where the text has to stay complex, add a summary, illustrations or an easy read version.",
    ],
    helps: "People with cognitive and learning disabilities, and second language readers.",
    meet: { content: ["Use short sentences, common words and the active voice, and add a plain summary to complex pages."] },
    test: ["Run a readability check and read complex pages for a plain summary."],
    fails: ["Terms and conditions with no summary in plain language."],
  },

  "3.1.6": {
    title: "Pronunciation",
    summary:
      "At level AAA, a way to know how a word is pronounced is provided wherever the meaning is ambiguous without it, such as with heteronyms or names.",
    plain: [
      "Some words change meaning with pronunciation. Where that matters, give the pronunciation inline, in a glossary or as audio.",
    ],
    helps: "People with reading difficulties and screen reader users.",
    meet: { content: ["Add pronunciation for ambiguous words and names where meaning depends on it."] },
    test: ["Find words whose meaning depends on pronunciation and check it is provided."],
    fails: ["An ambiguous term in a medical instruction with no pronunciation guide."],
  },

  "3.2.1": {
    title: "On Focus",
    summary:
      "Moving focus to an element never triggers a change of context by itself, like opening a new window, submitting a form or jumping to another page.",
    plain: [
      "Focus is how keyboard users explore. If tabbing onto a field submits a form or opens a popup, they cannot even look around without things changing under them.",
    ],
    helps: "Keyboard users, screen reader users and people with cognitive disabilities.",
    meet: {
      dev: ["Do not run navigation, submission or new windows on focus events."],
      design: ["Changes of context happen on an explicit action, like a button press."],
    },
    test: ["Tab through every control: does anything change context just by receiving focus?"],
    fails: ["A select menu that navigates as soon as it gets focus."],
  },

  "3.2.2": {
    title: "On Input",
    summary:
      "Changing a setting, like picking an option or ticking a checkbox, does not change the context automatically unless users were told beforehand.",
    plain: [
      "Choosing an option in a dropdown should not submit the form or load a new page by itself. Use an explicit button, or warn people in advance that it will happen.",
    ],
    helps: "Screen reader users, keyboard users and people with cognitive disabilities.",
    meet: {
      design: ["Add a Go or Apply button rather than acting on change."],
      dev: ["Avoid navigating or submitting from change events."],
    },
    test: ["Change every form control and watch for unexpected navigation, submission or focus jumps."],
    fails: ["A country dropdown that reloads the page on change."],
  },

  "3.2.3": {
    title: "Consistent Navigation",
    summary:
      "Navigation repeated across pages stays in the same relative order every time, so people learn where things are once and can keep relying on it.",
    plain: [
      "Menus and repeated links should keep their order from page to page. Items can be added or removed, but the ones that stay should not shuffle.",
    ],
    helps: "People with cognitive disabilities, people with low vision using magnification and screen reader users.",
    meet: { design: ["Build navigation as one shared component, so the order cannot drift."] },
    test: ["Compare the navigation on several pages and check the order is consistent."],
    fails: ["A footer whose links change order from page to page."],
  },

  "3.2.4": {
    title: "Consistent Identification",
    summary:
      "Components with the same function are identified the same way across the site, with the same labels, icons and names, so people recognise them every time.",
    plain: [
      "If a search icon is labelled \"Search\" on one page, it should not be \"Find\" on another. Same function, same name and icon.",
    ],
    helps: "People with cognitive disabilities and screen reader users.",
    meet: {
      design: ["Keep icons and labels in the design system and reuse them, not redraw them."],
      content: ["Keep a terminology list for repeated actions."],
    },
    test: ["Compare repeated functions across pages: same label, same icon, same accessible name?"],
    fails: ["\"Save\", \"Submit\" and \"Done\" used for the same action on different screens."],
  },

  "3.2.5": {
    title: "Change on Request",
    summary:
      "At level AAA, changes of context happen only when the user asks, or there is a way to turn automatic changes off, like auto-redirects and new windows.",
    plain: [
      "The strict version of 3.2.1 and 3.2.2: no surprise redirects, popups, new windows or auto-advancing content unless the user requested them.",
    ],
    helps: "People with cognitive disabilities and screen reader users.",
    meet: {
      design: ["Let users trigger every change of context themselves."],
      dev: ["Avoid timed redirects and opening new windows without warning."],
    },
    test: ["Look for automatic redirects, popups and new windows."],
    fails: ["A page that redirects after 5 seconds."],
  },

  "3.2.6": {
    title: "Consistent Help",
    summary:
      "When help such as contact details, chat or an FAQ appears on several pages, it stays in the same relative place each time, so people can find it when stuck.",
    plain: [
      "New in WCAG 2.2. You do not have to offer help, but if pages repeat a help mechanism (contact info, a contact form, a chat, a help page link), keep it in the same order relative to other content.",
    ],
    helps: "People with cognitive disabilities who need help to complete a task.",
    meet: { design: ["Place help in a fixed slot of the layout, like the header or footer, on every page."] },
    test: ["Check help links and widgets appear in the same relative place across pages."],
    fails: ["A support link in the header on some pages and the footer on others."],
  },

  "3.3.1": {
    title: "Error Identification",
    summary:
      "When an input error is detected automatically, the field with the problem is identified and the error is described to the user in text, not colour alone.",
    plain: [
      "A red border is not enough. Say which field has a problem and what it is, in text, near the field, and make sure screen readers hear it.",
    ],
    helps: "Screen reader users, people with colour blindness and people with cognitive disabilities.",
    meet: {
      design: ["Design error states with an icon and a message, not colour alone."],
      dev: [
        "Tie the message to the field with aria-describedby and set aria-invalid=\"true\".",
        "On submit, move focus to the first error or to an error summary.",
      ],
      content: ["Write messages that name the field and the problem."],
    },
    test: ["Submit forms with mistakes and check each error is described in text and announced."],
    fails: ["A form that only turns fields red, with no message."],
  },

  "3.3.2": {
    title: "Labels or Instructions",
    summary:
      "Fields that need input have labels or instructions, including required fields and formats, so people know what to enter before they make a mistake.",
    plain: [
      "Every input needs a visible label, plus instructions where the expected format is not obvious: dates, passwords, phone numbers. Placeholder text that disappears on typing is not a label.",
    ],
    helps: "Everyone, and especially screen reader users and people with cognitive disabilities.",
    meet: {
      design: ["Keep labels visible above or beside fields, and show format hints before input."],
      content: ["State the format and whether a field is required."],
    },
    test: [
      "Check every field has a visible label and needed instructions.",
      "Run axe or Design Audit to catch fields with several conflicting labels.",
    ],
    fails: ["Placeholder-only fields that lose their label as you type."],
  },

  "3.3.3": {
    title: "Error Suggestion",
    summary:
      "When an input error is detected and a correction is known, the suggestion is given to the user, unless that would put security or the purpose at risk.",
    plain: [
      "Do not just say \"invalid date\". Say \"enter the date as DD/MM/YYYY\". If you know how to fix it, tell people.",
    ],
    helps: "People with cognitive disabilities and everyone filling in a form.",
    meet: {
      content: ["Write errors as instructions: what is expected, with an example."],
      dev: ["Generate specific messages per validation rule, not one generic error."],
    },
    test: ["Trigger each validation error and check the message says how to fix it."],
    fails: ["\"Invalid input\" for every kind of error."],
  },

  "3.3.4": {
    title: "Error Prevention (Legal, Financial, Data)",
    summary:
      "For legal commitments, payments and changes to user data, submissions can be reversed, are checked for errors, or are reviewed and confirmed before they go.",
    plain: [
      "When a mistake costs money or has legal weight, one of three safeguards applies: the action can be undone, the input is checked and the user can fix it, or there is a review step to confirm before submitting.",
    ],
    helps: "People with cognitive and motor disabilities, and anyone who makes a typo.",
    meet: {
      design: ["Add a review step before payments and contracts, and undo for deletions."],
      dev: ["Validate before final submission and keep data editable on the review screen."],
    },
    test: ["Go through payment, booking and deletion flows: is there a review, a check or an undo?"],
    fails: ["A one click purchase with no confirmation and no cancellation."],
  },

  "3.3.5": {
    title: "Help",
    summary:
      "At level AAA, context-sensitive help is available where people fill in information, such as hints, examples or a link to an explanation of the field.",
    plain: [
      "Where a form asks for something that needs explaining, give help right there: a hint, an example, or an explanation linked from the field.",
    ],
    helps: "People with cognitive disabilities and anyone facing an unfamiliar form.",
    meet: {
      content: ["Write field hints with examples."],
      design: ["Reserve space for help text in form components."],
    },
    test: ["Check complex fields have help available in context."],
    fails: ["A tax form with no explanation of what each field means."],
  },

  "3.3.6": {
    title: "Error Prevention (All)",
    summary:
      "At level AAA, every submission of information can be reversed, is checked for input errors, or can be reviewed and confirmed before it is final.",
    plain: [
      "The strict version of 3.3.4, extended to every form, not just legal, financial and data ones.",
    ],
    helps: "People with cognitive disabilities and anyone prone to typos.",
    meet: {
      design: ["Add review or undo to all submissions."],
      dev: ["Validate all forms before final submission."],
    },
    test: ["Check every form for a review, a check or an undo."],
    fails: ["A support form that cannot be reviewed before sending."],
  },

  "3.3.7": {
    title: "Redundant Entry",
    summary:
      "Information the user already entered in the same process is filled in for them or offered to select, so nobody has to remember it and type it again.",
    plain: [
      "New in WCAG 2.2. If a checkout asks for the shipping address and then the billing address, offer \"same as shipping\". Exceptions: re-entry that is essential, such as a memory game, security needs like confirming a password, and data that is no longer valid.",
    ],
    helps: "People with cognitive and memory disabilities and people with motor disabilities who find typing hard.",
    meet: {
      design: ["Spot repeated questions in flows and design \"same as\" options or prefilled fields."],
      dev: ["Carry data between steps and prefill it."],
    },
    test: ["Walk through multi-step processes and look for any information asked twice."],
    fails: ["A checkout that asks for the same address twice."],
  },

  "3.3.8": {
    title: "Accessible Authentication (Minimum)",
    summary:
      "Logging in does not rely on a cognitive test, like recalling a password or solving a puzzle, unless there is an alternative or help, such as a password manager.",
    plain: [
      "New in WCAG 2.2. Remembering, transcribing or solving something to log in is a barrier. It passes if there is another method, if the site supports help (paste and password managers), or if the test is recognising objects or the user's own content.",
    ],
    helps: "People with cognitive disabilities, memory or dyslexia.",
    meet: {
      design: ["Offer passkeys, magic links or sign-in with another account."],
      dev: [
        "Never block paste in password and code fields, and use the right autocomplete values.",
        "Avoid CAPTCHAs that require transcribing text.",
      ],
    },
    test: ["Log in using a password manager and paste: does it work? Is any puzzle required without an alternative?"],
    fails: ["A login field that blocks paste, or a text CAPTCHA with no alternative."],
  },

  "3.3.9": {
    title: "Accessible Authentication (Enhanced)",
    summary:
      "At level AAA, logging in does not depend on any cognitive test, not even recognising objects or your own content, unless an alternative method exists.",
    plain: [
      "The strict version of 3.3.8: the exceptions for object recognition and personal content are removed.",
    ],
    helps: "People with cognitive disabilities.",
    meet: {
      design: ["Prefer passkeys and magic links."],
      dev: ["Support password managers and avoid image-based challenges."],
    },
    test: ["Check every login step for any recognition or memory test without an alternative."],
    fails: ["\"Select all the images with traffic lights\" as the only path."],
  },
}
