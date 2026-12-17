import type { CopyTable } from "../types"

/** Principle 2, Operable. English is the source: edit pt/operable.ts in the same commit. */
export const operable: CopyTable = {
  "2.1.1": {
    title: "Keyboard",
    summary:
      "Everything you can do with a mouse also works with a keyboard alone, without timing tricks. The exception is input that depends on the path, like drawing.",
    plain: [
      "Every link, button, form field, menu, dialog and custom widget must be reachable and usable with the keyboard: Tab to move, Enter or Space to activate, arrow keys inside composite widgets.",
      "The only exception is when the function itself depends on the path of the movement, such as drawing a signature, not just its end points.",
    ],
    helps:
      "Blind people using screen readers, people with motor disabilities using keyboards, switches or voice control, and power users.",
    meet: {
      dev: [
        "Use native button, a with href, input and select. They are keyboard ready for free.",
        "When you build a custom control, add tabindex=\"0\", the right role and key handlers for Enter, Space and arrows.",
        "Make scrollable regions focusable so they can be scrolled with the keyboard.",
      ],
      design: [
        "Spec the keyboard interaction of each component (which key does what), the same way you spec hover.",
        "Avoid interactions that only exist on hover or drag without an alternative.",
      ],
    },
    test: [
      "Put the mouse away and complete every main task with Tab, Shift+Tab, Enter, Space, arrows and Escape.",
      "Run axe or Design Audit to catch scrollable regions and frames that cannot get focus.",
    ],
    fails: [
      "Clickable divs and spans with no keyboard support.",
      "Menus that open only on hover.",
      "Custom dropdowns that ignore arrow keys.",
    ],
  },

  "2.1.2": {
    title: "No Keyboard Trap",
    summary:
      "If keyboard focus can move into a component, it can move out with the keyboard too. When leaving takes more than Tab or arrows, the page says how.",
    plain: [
      "A keyboard trap is a place where focus goes in and cannot come out: an embedded player, a rich text editor, a map. The user is stuck and has to reload the page.",
    ],
    helps: "Anyone using only a keyboard or a switch device, including screen reader users.",
    meet: {
      dev: [
        "Test every embedded widget and third party iframe for a way out with Tab, Shift+Tab or Escape.",
        "Modals should keep focus inside on purpose, but always close with Escape and a close button.",
      ],
    },
    test: [
      "Tab into every component and try to leave in both directions with standard keys.",
    ],
    fails: [
      "A code editor that captures Tab with no other way out.",
      "A third party chat widget that keeps focus once opened.",
    ],
  },

  "2.1.3": {
    title: "Keyboard (No Exception)",
    summary:
      "At level AAA, everything works with a keyboard with no exceptions at all, not even path-based input like drawing, which needs a keyboard method too.",
    plain: [
      "The strict version of 2.1.1. Even features that depend on the path of a movement must offer a keyboard way to do the same job, such as drawing with arrow keys or entering coordinates.",
    ],
    helps: "People who cannot use a pointing device at all.",
    meet: {
      dev: [
        "Give drawing and drag tools a keyboard mode: arrow keys to move, Enter to place, typed values for exact positions.",
      ],
    },
    test: ["Complete every task, including drawing and dragging, with the keyboard only."],
    fails: ["A signature pad with no typed or keyboard alternative."],
  },

  "2.1.4": {
    title: "Character Key Shortcuts",
    summary:
      "Single key shortcuts, like pressing S to save, can be turned off, remapped to include a modifier key, or only work while their component has focus.",
    plain: [
      "Shortcuts made of one letter, number or symbol are easy to trigger by accident, especially by people using voice control, where spoken words become keystrokes. If you offer them, give one of three escape hatches: turn them off, remap them, or limit them to when the relevant component has focus.",
    ],
    helps: "People using speech input, and people with motor disabilities who hit keys by accident.",
    meet: {
      dev: [
        "Prefer shortcuts with a modifier (Ctrl, Alt, Cmd).",
        "If you ship single key shortcuts, add a setting to disable or remap them.",
      ],
    },
    test: [
      "List the app's shortcuts. For each single character one, check it can be disabled, remapped, or only works on focus.",
    ],
    fails: ["Gmail style one letter shortcuts with no setting to turn them off."],
  },

  "2.2.1": {
    title: "Timing Adjustable",
    summary:
      "When there is a time limit, users can turn it off, adjust it, or extend it with a simple action and enough warning, unless it is real time or essential.",
    plain: [
      "Session timeouts, timed forms and auto-advancing screens must let the user turn the limit off, set it to at least ten times longer, or get a warning with at least 20 seconds to extend it with a simple action, at least ten times.",
      "Exceptions: real-time events like auctions, limits that are essential, and limits longer than 20 hours.",
    ],
    helps:
      "People who read slowly, people with motor disabilities, screen reader users and anyone who gets interrupted.",
    meet: {
      design: [
        "Design the timeout warning dialog: how long is left, and one clear button to continue.",
      ],
      dev: [
        "Announce the warning to screen readers and move focus to it.",
        "Avoid meta refresh to redirect or reload pages on a timer.",
      ],
    },
    test: [
      "Find every time limit and let it run out: were you warned, and could you extend it?",
      "Run axe or Design Audit to catch meta refresh redirects.",
    ],
    fails: [
      "A banking session that logs out silently after 5 minutes.",
      "A page that refreshes itself every 30 seconds.",
    ],
  },

  "2.2.2": {
    title: "Pause, Stop, Hide",
    summary:
      "Moving, blinking, scrolling or auto-updating content that starts on its own and lasts over 5 seconds needs a control to pause, stop or hide it.",
    plain: [
      "Carousels, tickers, animated banners and live feeds pull attention away from the content. If something moves, blinks or scrolls automatically for more than 5 seconds alongside other content, give a control to pause, stop or hide it. If it auto-updates, let users pause it or control how often it updates.",
    ],
    helps:
      "People with attention or cognitive disabilities, people with vestibular disorders, and screen reader users whose reading gets disrupted.",
    meet: {
      design: [
        "Give every carousel a visible pause button, and do not autoplay by default if you can avoid it.",
      ],
      dev: [
        "Never use blink or marquee. Respect prefers-reduced-motion.",
        "Stop auto-rotation when a carousel receives focus or hover.",
      ],
    },
    test: [
      "Look for anything that moves for more than 5 seconds and check there is a pause, stop or hide control reachable by keyboard.",
    ],
    fails: [
      "Auto-rotating hero carousels with no pause button.",
      "Looping animated backgrounds behind text.",
    ],
  },

  "2.2.3": {
    title: "No Timing",
    summary:
      "At level AAA, timing is not part of the experience at all, except for non-interactive synchronized media and real-time events, so nobody has to race a clock.",
    plain: [
      "The strict version of 2.2.1. Instead of letting users adjust a time limit, there are none, apart from synchronized media and real-time events.",
    ],
    helps: "People who need much more time to read, think or act.",
    meet: { design: ["Remove countdowns and timed steps from flows and quizzes."] },
    test: ["Check that no task has a time limit."],
    fails: ["A timed quiz with no untimed mode."],
  },

  "2.2.4": {
    title: "Interruptions",
    summary:
      "At level AAA, users can postpone or suppress interruptions, such as alerts and updates, except emergencies, so they can keep focus on the task at hand.",
    plain: [
      "Pop-up notices, chat prompts and content updates break concentration. Let users turn them off or delay them. Only emergencies may interrupt.",
    ],
    helps: "People with attention and cognitive disabilities, and screen reader users.",
    meet: {
      design: ["Add a notification setting to pause non-urgent updates."],
      dev: ["Avoid pushing content updates without user action."],
    },
    test: ["Find every interruption and check it can be postponed or switched off."],
    fails: ["A chat bubble that pops up every minute."],
  },

  "2.2.5": {
    title: "Re-authenticating",
    summary:
      "At level AAA, when a session expires, users can sign in again and carry on without losing data, so a timeout does not throw away a long form.",
    plain: [
      "If someone takes a long time and their session times out, they can log back in and continue with what they had entered.",
    ],
    helps: "People who need more time, and people who must step away mid-task.",
    meet: {
      dev: ["Save form state locally or on the server so it survives re-authentication."],
    },
    test: ["Let a session expire mid-form, sign in again, and check the data is still there."],
    fails: ["A long application form that empties after a timeout."],
  },

  "2.2.6": {
    title: "Timeouts",
    summary:
      "At level AAA, users are warned how long they can be inactive before losing data, unless the data is kept for more than 20 hours of inactivity.",
    plain: [
      "If inactivity can cause data loss, tell people up front, for example \"your cart is kept for 30 minutes\", so they can plan.",
    ],
    helps: "People with cognitive disabilities who take breaks or need more time.",
    meet: {
      design: ["Show the inactivity limit at the start of the task."],
      content: ["Write the warning plainly, with the actual time."],
    },
    test: ["Find timeouts that lose data and check users are warned in advance."],
    fails: ["A checkout that drops the cart after inactivity without saying so."],
  },

  "2.3.1": {
    title: "Three Flashes or Below Threshold",
    summary:
      "Nothing flashes more than three times in any one second, unless the flashes stay below the general and red flash thresholds, to avoid triggering seizures.",
    plain: [
      "Flashing content can trigger seizures in people with photosensitive epilepsy. Keep any flashing to three times per second or less, or keep it small and low in contrast enough to stay below the thresholds. Saturated red flashes are the most dangerous.",
    ],
    helps: "People with photosensitive epilepsy and other seizure disorders.",
    meet: {
      design: ["Avoid flashing effects entirely in UI, ads and transitions."],
      content: ["Check videos and GIFs for strobe effects before publishing."],
    },
    test: [
      "Look for flashing content and count the flashes per second. For video, use a photosensitivity analysis tool like PEAT.",
    ],
    fails: ["A video with strobe lighting or rapid scene cuts."],
  },

  "2.3.2": {
    title: "Three Flashes",
    summary:
      "At level AAA, nothing flashes more than three times in any one second at all. There is no threshold exception, even for small or low contrast flashes.",
    plain: [
      "The strict version of 2.3.1: the size and contrast thresholds do not apply. Three flashes per second is the hard ceiling.",
    ],
    helps: "People with photosensitive epilepsy.",
    meet: {
      design: ["Design without flashing effects."],
      content: ["Edit flashing scenes out of video."],
    },
    test: ["Check every animation and video for more than three flashes per second."],
    fails: ["A small blinking indicator that flashes four times per second."],
  },

  "2.3.3": {
    title: "Animation from Interactions",
    summary:
      "At level AAA, motion triggered by interaction, like parallax or zooming transitions, can be turned off, unless the animation is essential to the function.",
    plain: [
      "Large motion on scroll or click can cause dizziness and nausea in people with vestibular disorders. Offer a way to disable non-essential motion, the most common being to honour the operating system's reduce motion setting.",
    ],
    helps: "People with vestibular disorders, migraines and attention difficulties.",
    meet: {
      design: ["Define a reduced motion version of each transition: fade instead of slide or zoom."],
      dev: ["Wrap non-essential animation in a prefers-reduced-motion media query."],
    },
    test: [
      "Turn on reduce motion in the operating system and check that parallax, zooms and large slides stop.",
    ],
    fails: ["Parallax scrolling that ignores the reduce motion setting."],
  },

  "2.4.1": {
    title: "Bypass Blocks",
    summary:
      "Pages offer a way to skip repeated blocks, like the header and navigation, with a skip link, landmarks or headings, so keyboard users reach the content fast.",
    plain: [
      "Without a shortcut, keyboard users have to tab through the whole menu on every page. A skip to content link, proper landmarks (header, nav, main) and headings all give a way past.",
    ],
    helps: "Keyboard users and screen reader users, on every single page.",
    meet: {
      dev: [
        "Add a skip link as the first focusable element, visible on focus, that jumps to main.",
        "Use landmark elements: header, nav, main, footer.",
      ],
      design: ["Design the skip link's focused state."],
    },
    test: [
      "Press Tab on page load: the first stop should be a skip link that works.",
      "Run axe or Design Audit to check for a skip link, landmark or heading.",
    ],
    fails: ["A mega menu with 60 links before the content and no way past."],
  },

  "2.4.2": {
    title: "Page Titled",
    summary:
      "Every page has a title that describes its topic or purpose, so people know where they are from browser tabs, history and the first thing a screen reader says.",
    plain: [
      "The title element is the first thing a screen reader announces and what shows in tabs and bookmarks. Make it unique and descriptive, with the specific page first and the site name after.",
    ],
    helps: "Screen reader users, people with cognitive disabilities and anyone with many tabs open.",
    meet: {
      content: ["Write titles as \"Specific page · Site\", for example \"Order 1042 · Acme\"."],
      dev: ["Update document.title on every route change in single page apps."],
    },
    test: [
      "Check each page's title is present, unique and describes it.",
      "In single page apps, navigate and check the title changes.",
    ],
    fails: ["Every route of a React app titled \"React App\"."],
  },

  "2.4.3": {
    title: "Focus Order",
    summary:
      "When focus moves through a page in sequence, it follows an order that keeps the meaning and the task intact, usually the same order you read the layout.",
    plain: [
      "Tab order comes from the DOM order and tabindex. If focus jumps around, or a dialog opens without focus moving into it, people lose their place.",
    ],
    helps: "Keyboard users, screen reader users and people with attention or memory difficulties.",
    meet: {
      dev: [
        "Keep DOM order aligned with visual order and avoid positive tabindex values.",
        "Move focus into dialogs when they open and back to the trigger when they close.",
      ],
      design: ["Annotate focus order on complex screens, like forms in two columns."],
    },
    test: ["Tab through the page and check the sequence makes sense and nothing is skipped."],
    fails: [
      "tabindex=\"5\" scattered through the page.",
      "A modal that opens while focus stays behind it.",
    ],
  },

  "2.4.4": {
    title: "Link Purpose (In Context)",
    summary:
      "The purpose of each link is clear from its text, or from its text plus its sentence, list item or table cell, so links still make sense on their own.",
    plain: [
      "Screen reader users often pull up a list of all links. \"Click here\" and \"Read more\" repeated ten times tell them nothing. The link text, plus context that code can associate with it, must say where it goes.",
    ],
    helps: "Screen reader users scanning links, and people with cognitive disabilities.",
    meet: {
      content: [
        "Write link text that names the destination: \"Read the pricing guide\", not \"Click here\".",
      ],
      dev: [
        "If a design needs short visible text, extend the accessible name with visually hidden text.",
        "Give image links an alt that describes the destination.",
      ],
    },
    test: [
      "List all links with a screen reader or extension: can you tell where each one goes?",
      "Run axe or Design Audit to find links with no accessible name.",
    ],
    fails: [
      "Many \"Read more\" links with no hidden context.",
      "Icon-only links with no name.",
    ],
  },

  "2.4.5": {
    title: "Multiple Ways",
    summary:
      "Users have more than one way to find a page within a site, such as navigation, search, a sitemap or related links, except for steps inside a process.",
    plain: [
      "Some people navigate menus, others search, others prefer an index. Offering at least two ways lets each person use the one that works for them. Pages that are a step in a process, like checkout, are exempt.",
    ],
    helps: "People with cognitive disabilities, screen reader users and people with low vision.",
    meet: { design: ["Pair the main navigation with search, a sitemap or a list of related pages."] },
    test: ["Pick a few deep pages and check you can reach each one in at least two ways."],
    fails: ["A large site with only a hamburger menu and no search."],
  },

  "2.4.6": {
    title: "Headings and Labels",
    summary:
      "Headings and labels describe the topic or purpose of what they introduce, so people can scan a page and understand each field before they fill it in.",
    plain: [
      "This is about the words, not whether headings and labels exist (that is 1.3.1 and 3.3.2). A heading should say what the section is about, and a label should say what to enter.",
    ],
    helps: "Screen reader users jumping between headings, and people with cognitive disabilities.",
    meet: {
      content: [
        "Write headings that summarise the section, not clever ones that hide it.",
        "Use labels that name the expected input, with the format when it matters.",
      ],
      design: ["Avoid duplicate labels, like two fields both called \"Name\"."],
    },
    test: ["Read only the headings and labels: do they describe the content and fields?"],
    fails: ["Sections titled \"More\" and \"Other\", and fields labelled \"Field 1\"."],
  },

  "2.4.7": {
    title: "Focus Visible",
    summary:
      "Anything that can receive keyboard focus shows a visible focus indicator, so keyboard users always know where they are and what they are about to activate.",
    plain: [
      "Removing the browser's focus outline without a replacement leaves keyboard users blind to their position. Every focusable element needs a visible focus state.",
    ],
    helps: "Keyboard users, people with low vision, and people with attention difficulties.",
    meet: {
      design: [
        "Design a focus state for every interactive component, and make it a token so it stays consistent.",
      ],
      dev: [
        "Never write outline: none without a replacement. Use :focus-visible to show it for keyboard users.",
      ],
    },
    test: ["Tab through the whole page: can you always see which element has focus?"],
    fails: ["A global outline: none in the CSS reset."],
  },

  "2.4.8": {
    title: "Location",
    summary:
      "At level AAA, users can tell where they are within a set of pages, through breadcrumbs, a highlighted menu item or the current step in a process.",
    plain: [
      "Orientation cues help people who get lost: a breadcrumb trail, the current section marked in the navigation, or \"step 2 of 4\" in a flow.",
    ],
    helps: "People with cognitive disabilities and anyone deep in a large site.",
    meet: { design: ["Show the current location in navigation and add breadcrumbs on deep pages."] },
    test: ["On a few deep pages, check you can tell where you are."],
    fails: ["A multi-step form with no indication of progress."],
  },

  "2.4.9": {
    title: "Link Purpose (Link Only)",
    summary:
      "At level AAA, the purpose of every link is clear from the link text alone, without relying on the surrounding sentence, heading or any other context.",
    plain: [
      "The strict version of 2.4.4. The link text by itself must say where it goes, except where the purpose would be ambiguous to everyone.",
    ],
    helps: "Screen reader users navigating by a list of links.",
    meet: { content: ["Write every link as a complete destination: \"Download the 2026 annual report\"."] },
    test: ["Read all links out of context: is each one clear?"],
    fails: ["\"Learn more\" links, even with nearby context."],
  },

  "2.4.10": {
    title: "Section Headings",
    summary:
      "At level AAA, content is organised with section headings, so long pages are easy to scan and navigate, for both sighted readers and screen reader users.",
    plain: [
      "Long text broken into sections with headings is easier to understand and navigate. This applies to content sections, not to interface components.",
    ],
    helps: "People with cognitive disabilities and screen reader users who move by heading.",
    meet: { content: ["Break long pages into sections with descriptive headings."] },
    test: ["Check long pages are divided into headed sections."],
    fails: ["A long policy page as one block of text."],
  },

  "2.4.11": {
    title: "Focus Not Obscured (Minimum)",
    summary:
      "When an element receives keyboard focus, it is not entirely hidden by content the site added, like sticky headers, cookie banners or chat widgets.",
    plain: [
      "New in WCAG 2.2. Sticky headers and footers, cookie bars and floating chat buttons can sit on top of the focused element, so the user cannot see where focus went. At AA, at least part of the focused element must stay visible.",
    ],
    helps: "Keyboard users and people using screen magnification.",
    meet: {
      design: ["Check sticky and floating elements against focused content as the page scrolls."],
      dev: [
        "Use scroll-padding-top equal to the sticky header height so focused elements scroll into view below it.",
        "Let users dismiss cookie banners and chat widgets.",
      ],
    },
    test: ["Tab through the page with sticky elements and banners present: is the focused element ever fully covered?"],
    fails: ["A sticky footer that covers the focused link at the bottom of the viewport."],
  },

  "2.4.12": {
    title: "Focus Not Obscured (Enhanced)",
    summary:
      "At level AAA, no part of the element with keyboard focus is hidden by content the site added, not even partly, so the whole focused element stays visible.",
    plain: [
      "The strict version of 2.4.11: the focused element must be fully visible, not just partly.",
    ],
    helps: "Keyboard users and people using magnification.",
    meet: {
      design: ["Reserve space for sticky elements so they never overlap focused content."],
      dev: ["Combine scroll-padding with layouts that do not overlay content."],
    },
    test: ["Tab through: is any part of a focused element ever covered?"],
    fails: ["A floating action button that covers half of a focused list item."],
  },

  "2.4.13": {
    title: "Focus Appearance",
    summary:
      "At level AAA, the focus indicator is at least as large as a 2 px perimeter around the element and has 3:1 contrast between its focused and unfocused states.",
    plain: [
      "New in WCAG 2.2. It sets a measurable standard for focus indicators: an area at least as big as a 2 CSS pixel thick outline around the component, with at least 3:1 contrast between the pixels in the focused and unfocused states.",
    ],
    helps: "People with low vision and keyboard users who need a clearly visible focus.",
    meet: {
      design: [
        "Define the focus ring as a token: 2 px or more, offset from the element, in a colour with 3:1 against the surroundings.",
      ],
    },
    test: ["Measure the focus indicator's thickness and its contrast against the unfocused state."],
    fails: ["A 1 px light outline, or a subtle background tint as the only focus cue."],
  },

  "2.5.1": {
    title: "Pointer Gestures",
    summary:
      "Anything done with multipoint or path-based gestures, like pinch or swipe, also works with a single pointer tap or click, unless the gesture is essential.",
    plain: [
      "Pinching, two finger gestures and swiping along a path are hard or impossible for many people. Offer a simple single pointer alternative: buttons for zoom, arrows for a carousel.",
    ],
    helps: "People with motor disabilities, people using head pointers or eye tracking, and people with tremors.",
    meet: {
      design: ["Pair every gesture with a visible control: + and - for zoom, arrows for slides."],
      dev: ["Make sure those controls do the same thing as the gesture."],
    },
    test: ["Find every gesture-driven feature and complete it with single taps or clicks."],
    fails: ["A map that zooms only with pinch."],
  },

  "2.5.2": {
    title: "Pointer Cancellation",
    summary:
      "Actions run on pointer release, not on press, or can be aborted or undone, so a slip of the finger never triggers something you did not mean to do.",
    plain: [
      "If an action fires on mousedown or touchstart, there is no chance to back out. Fire on the up event, which is what click does, so users can slide off the target to cancel. Otherwise, provide undo.",
    ],
    helps: "People with motor disabilities and anyone who taps the wrong thing.",
    meet: {
      dev: [
        "Use click events, not mousedown or touchstart, for actions.",
        "Provide undo for destructive actions.",
      ],
    },
    test: ["Press a control, drag the pointer off it, and release: nothing should happen."],
    fails: ["A delete button that fires on mousedown."],
  },

  "2.5.3": {
    title: "Label in Name",
    summary:
      "For controls with visible text, the accessible name contains that same text, ideally at the start, so voice control users can say what they see.",
    plain: [
      "Voice control users activate a button by saying its visible label. If the accessible name is different, for example a button that shows \"Send\" but is named \"Submit form\" in code, the command fails.",
    ],
    helps: "People using speech recognition, and screen reader users who also see the screen.",
    meet: {
      content: ["Keep the visible label and the accessible name the same words."],
      dev: [
        "If you add aria-label, start it with the visible text: \"Send message\", not \"Submit\".",
      ],
    },
    test: ["Compare the visible label of each control with its accessible name in the accessibility tree."],
    fails: ["A \"Buy\" button with aria-label=\"Add product to basket\"."],
  },

  "2.5.4": {
    title: "Motion Actuation",
    summary:
      "Features that work by moving or shaking the device also work with regular controls, and the motion response can be turned off to avoid accidental triggers.",
    plain: [
      "Shake to undo or tilt to scroll fail for people whose device is mounted or who cannot make the movement, and trigger by accident for people with tremors.",
    ],
    helps: "People with motor disabilities and people with mounted devices.",
    meet: {
      design: ["Pair every motion feature with an on-screen control."],
      dev: ["Add a setting to disable motion triggers."],
    },
    test: ["Find motion-triggered features and use them without moving the device, then turn motion off."],
    fails: ["Shake to report a bug with no button alternative."],
  },

  "2.5.5": {
    title: "Target Size (Enhanced)",
    summary:
      "At level AAA, pointer targets are at least 44 by 44 CSS pixels, with exceptions for inline links, equivalent targets and browser default controls.",
    plain: [
      "Large targets are easier to hit for everyone, and essential for people with tremors or limited dexterity. 44 by 44 px matches common platform guidance for touch.",
    ],
    helps: "People with motor disabilities, people with low vision and anyone on a touch screen.",
    meet: {
      design: ["Set 44 px as the minimum hit area in the component library, even when the visible icon is smaller."],
    },
    test: ["Measure the hit area of buttons, icons and controls in DevTools."],
    fails: ["16 px icon buttons in a toolbar."],
  },

  "2.5.6": {
    title: "Concurrent Input Mechanisms",
    summary:
      "At level AAA, the site does not restrict people to one input method. Users can switch between touch, mouse, keyboard and stylus at any time.",
    plain: [
      "Detecting a touch screen and then ignoring the keyboard or mouse breaks things for people who pair a keyboard with a tablet, or use a switch with a phone.",
    ],
    helps: "People who combine input devices, including assistive ones.",
    meet: { dev: ["Support every input method at the same time rather than detecting one."] },
    test: ["On a touch device, connect a keyboard and mouse and use them together."],
    fails: ["A tablet layout that ignores keyboard input."],
  },

  "2.5.7": {
    title: "Dragging Movements",
    summary:
      "Anything done by dragging, like sorting a list or moving a slider, can also be done with a single pointer without dragging, such as tapping or clicking.",
    plain: [
      "New in WCAG 2.2. Dragging means holding down while moving, which is hard for people with tremors or using head pointers. Give a click or tap alternative: up and down buttons for sorting, clicking a position on a slider.",
    ],
    helps: "People with motor disabilities and people using assistive pointers.",
    meet: {
      design: ["Pair every drag interaction with buttons or a menu that does the same thing."],
      dev: ["Make sliders respond to a click on the track, and lists to move up or down controls."],
    },
    test: ["For every draggable element, complete the task with taps or clicks only."],
    fails: ["A kanban board where cards only move by drag and drop."],
  },

  "2.5.8": {
    title: "Target Size (Minimum)",
    summary:
      "Pointer targets are at least 24 by 24 CSS pixels, or have enough space around them, so people do not hit the wrong control. Inline links are exempt.",
    plain: [
      "New in WCAG 2.2. A target smaller than 24 by 24 px still passes if a 24 px circle centred on it does not overlap another target or its circle. Other exceptions: an equivalent control elsewhere on the page, links inside sentences, browser default controls, and sizes that are essential.",
    ],
    helps: "People with motor disabilities and tremors, people with low vision, and anyone on a small touch screen.",
    meet: {
      design: [
        "Make 24 px the minimum hit area in the library, and space small icon buttons so their 24 px circles do not overlap.",
      ],
      dev: ["Use padding or a pseudo-element to enlarge the hit area of small icons."],
    },
    test: [
      "Measure small targets in DevTools and check size or spacing. axe has a target-size rule, off by default, and Design Audit does not run it.",
      "Try the target size preview on this criterion's page.",
    ],
    fails: ["Close buttons of 16 px placed right next to other controls."],
  },
}
