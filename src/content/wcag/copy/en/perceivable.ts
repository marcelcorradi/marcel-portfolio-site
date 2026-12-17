import type { CopyTable } from "../types"

/** Principle 1, Perceivable. English is the source: edit pt/perceivable.ts in the same commit. */
export const perceivable: CopyTable = {
  "1.1.1": {
    title: "Non-text Content",
    summary:
      "Every image, icon and control that carries meaning needs a text alternative that does the same job. Decorative images stay hidden from screen readers.",
    plain: [
      "Anything that is not text, such as an image, an icon, a chart or an image button, needs a text alternative that serves the same purpose. A screen reader reads that text, braille displays show it, and it appears when an image fails to load.",
      "The alternative describes the purpose, not the pixels. A magnifier icon that submits a search is \"Search\", not \"magnifying glass\". Decoration gets an empty alternative so assistive technology skips it.",
    ],
    helps:
      "Blind people using screen readers or braille, people with low vision who rely on text, and anyone on a slow connection where images never arrive.",
    meet: {
      design: [
        "Mark every image in the design file as informative, functional or decorative, and write the alternative text for the first two in the spec.",
        "Give icon-only buttons a name in the component spec, the same way you name a variant.",
      ],
      dev: [
        "Use alt on img, an accessible name (aria-label or visually hidden text) on icon buttons, and alt=\"\" on decorative images.",
        "Give inline SVG role=\"img\" and a title or aria-label when it carries meaning, aria-hidden=\"true\" when it does not.",
      ],
      content: [
        "Describe what the image tells the reader in this context, in a sentence or less.",
        "For charts and diagrams, give the key takeaway in the alt and the full data in the text or a table nearby.",
      ],
    },
    test: [
      "Run an automated check (axe or Design Audit) to find images and controls with no alternative at all.",
      "Read every alternative in context: does it give the same information or function as the image?",
      "Turn on a screen reader and tab through icon buttons: each one should announce what it does.",
    ],
    fails: [
      "Icon buttons with no accessible name, announced as just \"button\".",
      "Alt text that repeats the file name (\"IMG_2041.jpg\") or says \"image of\".",
      "Decorative images with descriptive alt, adding noise to every page.",
    ],
  },

  "1.2.1": {
    title: "Audio-only and Video-only (Prerecorded)",
    summary:
      "Prerecorded audio without video needs a transcript. Prerecorded video without audio needs a text description or an audio track that tells what is on screen.",
    plain: [
      "A podcast episode or a voice memo needs a text transcript with everything that is said and every meaningful sound. A silent video, like a product animation or a screen recording without narration, needs a text description or an audio track that explains what happens.",
      "It only applies when the media is not itself an alternative for text already on the page.",
    ],
    helps:
      "Deaf and hard of hearing people for audio, blind people for silent video, and anyone who would rather read than listen.",
    meet: {
      content: [
        "Publish a transcript next to every audio file, with speaker names and relevant sounds.",
        "For a silent video, write what happens step by step, or record a short narrated version.",
      ],
      dev: [
        "Link the transcript right next to the player, not in a separate page that is hard to find.",
      ],
    },
    test: [
      "List every audio-only and video-only file on the page.",
      "Check that each one has a transcript or a description that covers all of its information.",
    ],
    fails: [
      "A podcast page with only the player and a two-line summary.",
      "A silent product demo with no description of the steps shown.",
    ],
  },

  "1.2.2": {
    title: "Captions (Prerecorded)",
    summary:
      "Prerecorded video with sound needs synchronized captions with the dialogue, who is speaking and the sounds that matter, so it works with the audio off.",
    plain: [
      "Captions show what is said, in sync with the video, plus who says it and the sounds that change the meaning, like a doorbell or laughter. Captions have to be accurate, so auto-generated ones rarely qualify until someone corrects them.",
      "The exception is a video that is itself an alternative for text on the page and is labelled as such.",
    ],
    helps:
      "Deaf and hard of hearing people, people who watch with the sound off, and people reading in a second language.",
    meet: {
      content: [
        "Edit auto-generated captions before publishing: names, jargon and numbers are where they go wrong.",
        "Include speaker identification and meaningful sound effects in brackets.",
      ],
      dev: [
        "Use a player that supports closed captions (a track element with WebVTT, or the platform's captions) and keeps the toggle reachable by keyboard.",
      ],
    },
    test: [
      "Play each video with captions on and the sound off: can you follow everything?",
      "Spot check timing: captions should appear with the speech, not seconds later.",
    ],
    fails: [
      "Unedited automatic captions full of wrong words.",
      "Open captions burned in that miss off-screen speakers and sounds.",
    ],
  },

  "1.2.3": {
    title: "Audio Description or Media Alternative (Prerecorded)",
    summary:
      "Prerecorded video needs audio description of what is only shown on screen, or a full text alternative, so blind people get the same information.",
    plain: [
      "When a video shows things that the soundtrack never says, such as a chart on screen, a name on a slide or an action without narration, a blind viewer misses them. At level A you can solve this with either an audio description track or a full text alternative of the video.",
      "If the narration already says everything that matters, no extra description is needed.",
    ],
    helps: "Blind people and people with low vision who cannot see the details on screen.",
    meet: {
      content: [
        "Write the script so the narration names what appears on screen (\"the chart shows sales doubling in March\").",
        "When that is not possible, publish a text alternative that covers both the speech and the visuals.",
      ],
    },
    test: [
      "Listen to the video without looking: is anything important missing?",
      "If so, check for an audio description track or a complete text alternative.",
    ],
    fails: [
      "A tutorial that says \"click here, then here\" while the screen shows where.",
      "Key numbers shown only as on-screen text.",
    ],
  },

  "1.2.4": {
    title: "Captions (Live)",
    summary:
      "Live video with audio, like webinars, events and streams, needs real-time captions from a human captioner or a tool accurate enough to follow the speech.",
    plain: [
      "Live content needs captions while it happens, not afterwards. That usually means a professional real-time captioner (CART) or a speech recognition service checked for accuracy on your speakers and vocabulary.",
    ],
    helps: "Deaf and hard of hearing people who want to take part as the event happens.",
    meet: {
      content: [
        "Book live captioning when you plan the event, and share names and jargon with the captioner in advance.",
        "Choose a streaming platform that can show live captions to every viewer.",
      ],
    },
    test: [
      "Join a live session with the sound off and check that captions appear and are readable.",
    ],
    fails: [
      "Captions added only to the recording, days later.",
      "Raw automatic captions that garble names and technical terms.",
    ],
  },

  "1.2.5": {
    title: "Audio Description (Prerecorded)",
    summary:
      "At level AA, prerecorded video needs an audio description of the visual information the soundtrack misses. A text alternative alone is no longer enough here.",
    plain: [
      "This is the AA step up from 1.2.3: the text alternative option goes away, and the video itself must describe what is shown, either in the main soundtrack or in a described version.",
      "The easiest path is integrated description: write and narrate the video so it never relies on visuals alone.",
    ],
    helps: "Blind people and people with low vision who follow the video by ear.",
    meet: {
      content: [
        "Plan description at script stage: say what is on screen as part of the narration.",
        "For existing videos, produce a described version and offer it from the same player.",
      ],
    },
    test: [
      "Listen with your eyes closed: every piece of information that matters should be audible.",
    ],
    fails: [
      "Marketing videos with music only and the message in on-screen text.",
    ],
  },

  "1.2.6": {
    title: "Sign Language (Prerecorded)",
    summary:
      "At level AAA, prerecorded video with audio also offers sign language interpretation, for Deaf people whose first language is signed, not written.",
    plain: [
      "Captions are written language, and for many Deaf people a sign language is their first language. This criterion asks for a sign language interpreter in the video or a signed version of it.",
      "Use the sign language of your audience, such as ASL in the US or Libras in Brazil.",
    ],
    helps: "Deaf people who read a sign language more fluently than written text.",
    meet: {
      content: [
        "Record an interpreter with the video, large enough to read hand shapes and facial expression.",
        "Prioritise the videos that matter most: onboarding, services and public information.",
      ],
    },
    test: [
      "Check that each prerecorded video has a sign language version, and that the interpreter is visible and big enough.",
    ],
    fails: ["An interpreter window so small the hands cannot be read."],
  },

  "1.2.7": {
    title: "Extended Audio Description (Prerecorded)",
    summary:
      "At level AAA, when pauses in the audio are too short to describe what matters, the video pauses so an extended audio description can explain it, then continues.",
    plain: [
      "Standard audio description fits in the natural pauses of the soundtrack. When the video is dense and there is no room, extended description pauses the video, describes, and resumes.",
    ],
    helps: "Blind people watching information-dense videos, such as training and tutorials.",
    meet: {
      content: [
        "Produce a described version that freezes the frame where the description needs more time.",
      ],
    },
    test: [
      "Listen to the described version: is every important visual covered, even in fast scenes?",
    ],
    fails: ["Descriptions that skip details because there was no pause to fit them."],
  },

  "1.2.8": {
    title: "Media Alternative (Prerecorded)",
    summary:
      "At level AAA, every prerecorded video has a full text alternative, like a screenplay with dialogue and visual description, readable without watching.",
    plain: [
      "A media alternative is a document that tells the whole video in text: who says what, what is shown, and what happens. It is the only way some people, such as deafblind people using braille, can get the content.",
    ],
    helps: "Deafblind people using braille, and anyone who prefers reading to watching.",
    meet: {
      content: [
        "Write the alternative from the script and the edit, then check it against the final video.",
        "Link it right next to the player.",
      ],
    },
    test: [
      "Read the alternative without watching, then watch the video: did the text miss anything?",
    ],
    fails: ["A transcript of speech only, with nothing about what is shown."],
  },

  "1.2.9": {
    title: "Audio-only (Live)",
    summary:
      "At level AAA, live audio without video, such as a radio stream or a voice broadcast, has a live text alternative, usually real-time captions or a script.",
    plain: [
      "A live audio stream, like an audio-only webinar or radio, needs text that follows along in real time. A script works if the speakers follow it exactly.",
    ],
    helps: "Deaf and hard of hearing people who want to follow live audio.",
    meet: {
      content: [
        "Provide real-time text through a captioning service, or publish the script when speakers read from one.",
      ],
    },
    test: ["Follow a live session using only the text: does it keep up?"],
    fails: ["A live audio stream with a recording transcribed days later."],
  },

  "1.3.1": {
    title: "Info and Relationships",
    summary:
      "Structure you can see, such as headings, lists, tables, labels and groups, must also exist in the code, so assistive technology conveys the same relationships.",
    plain: [
      "When a design shows that something is a heading, a list, a table, a required field or a group of options, that meaning must be in the markup, not only in the styling. Bold text that looks like a heading is just text to a screen reader.",
      "This is the criterion that makes semantic HTML matter: h1 to h6, ul and ol, table with th, label tied to its input, fieldset and legend.",
    ],
    helps:
      "Blind people using screen readers, who navigate by headings, lists and landmarks, and people with cognitive disabilities using tools that restyle content.",
    meet: {
      design: [
        "Annotate the heading levels, landmarks and form groups in the design spec, so they do not depend on the developer guessing.",
        "Design components with their semantics in mind: a tab set, a table and a list each have a role.",
      ],
      dev: [
        "Use native elements first: headings, lists, tables with th and scope, label with for, fieldset and legend.",
        "When you build a custom widget, add the ARIA roles and relationships the native element would have had.",
      ],
    },
    test: [
      "Check the heading outline with a browser extension or the accessibility tree: does it match the visual hierarchy?",
      "Turn off CSS: does the page still read in a sensible structure?",
      "Run axe or Design Audit for broken lists, tables without headers and orphaned ARIA roles.",
    ],
    fails: [
      "Headings made with bold divs, and real heading tags used just for font size.",
      "Layout grids built as data tables, and data tables built with divs.",
      "Form fields whose visible label is not tied to the input.",
    ],
  },

  "1.3.2": {
    title: "Meaningful Sequence",
    summary:
      "When the order of content changes its meaning, the reading order in the code must match it, so screen readers present it in the right sequence.",
    plain: [
      "Screen readers read the DOM in order. If CSS positions things so the visual order differs from the code order, and that order matters, people hear the content scrambled.",
    ],
    helps: "Blind people using screen readers, and anyone viewing the page with styles turned off or zoomed into one column.",
    meet: {
      dev: [
        "Keep the DOM order the same as the visual order. Be careful with flex order, grid placement and absolute positioning.",
      ],
      design: [
        "When a layout reflows on mobile, define the order of blocks explicitly, so the code can follow it.",
      ],
    },
    test: [
      "Read the page with a screen reader or with CSS off, and compare to the visual reading order.",
      "Tab through: the sequence should follow the layout.",
    ],
    fails: [
      "A price placed visually next to a product but coming much later in the code.",
      "Columns that read across rows instead of down each column.",
    ],
  },

  "1.3.3": {
    title: "Sensory Characteristics",
    summary:
      "Instructions cannot rely only on shape, colour, size, position or sound. \"Click the round button on the right\" fails people who cannot see the layout.",
    plain: [
      "Instructions like \"press the green button\", \"see the box on the left\" or \"wait for the beep\" assume a sense the reader might not have. Add a reference that survives without that sense, usually the visible label.",
    ],
    helps:
      "Blind people, people with low vision who see only part of the screen, people with colour blindness and people who rely on clear text references.",
    meet: {
      content: [
        "Refer to controls by their label: \"select Continue\", not \"the arrow below\".",
        "When you mention a position, add the name too: \"use the Filters panel on the left\".",
      ],
      design: [
        "Give every control a visible text label that instructions can point to.",
      ],
    },
    test: [
      "Search the interface and help text for words like left, right, above, below, round, square, red, green and beep, and check each one has another way to identify the thing.",
    ],
    fails: [
      "\"Required fields are in red\" as the only way to know.",
      "\"Click the icon in the top right corner\" with no name for the icon.",
    ],
  },

  "1.3.4": {
    title: "Orientation",
    summary:
      "Content must work in both portrait and landscape and cannot lock the screen to one orientation, unless a specific orientation is essential, like a piano app.",
    plain: [
      "Some people have their device mounted in a fixed position, on a wheelchair for example, and cannot rotate it. If the site forces portrait or landscape, they are locked out.",
    ],
    helps: "People with motor disabilities whose device is mounted, and anyone who cannot rotate their phone.",
    meet: {
      design: [
        "Design every screen to work in both orientations, even if one is the main one.",
      ],
      dev: [
        "Do not lock orientation with the Screen Orientation API or CSS transforms that rotate the page.",
      ],
    },
    test: [
      "Open each screen on a phone and a tablet in portrait and in landscape: everything should be available in both.",
    ],
    fails: [
      "A \"please rotate your device\" overlay that blocks the content.",
      "An app manifest locked to portrait.",
    ],
  },

  "1.3.5": {
    title: "Identify Input Purpose",
    summary:
      "Fields that ask for the user's own data, like name, email, phone or address, declare their purpose with autocomplete, so browsers and tools can fill them.",
    plain: [
      "When a field collects information about the person filling it in, the code must say what it is, using the HTML autocomplete values (name, email, tel, street-address, bday and others). Browsers then autofill it, and assistive tools can show familiar icons.",
    ],
    helps:
      "People with cognitive disabilities who struggle to remember or type personal details, and people with motor disabilities for whom typing is slow or painful.",
    meet: {
      dev: [
        "Add the right autocomplete token to every field about the user: given-name, family-name, email, tel, postal-code, cc-number and so on.",
        "Do not turn autocomplete off on these fields.",
      ],
    },
    test: [
      "Inspect each personal data field and check its autocomplete value against the HTML list.",
      "Run axe or Design Audit to catch invalid autocomplete values.",
    ],
    fails: [
      "autocomplete=\"off\" on a checkout form.",
      "Made-up values like autocomplete=\"user-email\".",
    ],
  },

  "1.3.6": {
    title: "Identify Purpose",
    summary:
      "At level AAA, the purpose of components, icons and regions can be read by software, so personal tools can adapt them, for example with familiar symbols.",
    plain: [
      "Beyond form fields, this asks that landmarks, icons and controls expose their purpose in a way software can read, so a user's tools can personalise them: replace icons with ones they know, hide extras, or simplify the page.",
    ],
    helps: "People with cognitive disabilities who use personalisation tools to make interfaces familiar.",
    meet: {
      dev: [
        "Use landmarks (header, nav, main, footer) and semantic elements consistently.",
        "Name icons and controls clearly, and follow emerging personalisation semantics where you can.",
      ],
    },
    test: [
      "Check that every region has a landmark and every icon or control has a programmatic purpose.",
    ],
    fails: ["Pages built from unlabelled divs, with no landmarks at all."],
  },

  "1.4.1": {
    title: "Use of Color",
    summary:
      "Colour cannot be the only way to show information, an action or a state. Pair it with text, an icon, a pattern or an underline, so everyone gets the message.",
    plain: [
      "A red border for an error, a green dot for online, or a blue word for a link all rely on seeing colour. Add a second cue: an error icon and message, a status label, an underline on links inside text.",
      "Colour can still be used. It just cannot be the only signal.",
    ],
    helps: "People with colour blindness, people with low vision, and anyone on a monochrome or washed out screen.",
    meet: {
      design: [
        "Check every state in the component library (error, success, selected, disabled) in greyscale: is it still clear?",
        "Underline links in body text, or give them another non-colour cue.",
        "Give chart series patterns, labels or direct annotations, not only colours.",
      ],
    },
    test: [
      "View the page in greyscale or with a colour blindness simulator and look for meaning that disappears.",
      "Run axe or Design Audit to find links in text that differ only by colour.",
    ],
    fails: [
      "Form errors shown only as a red border.",
      "A chart legend that matches series by colour alone.",
      "Links in a paragraph with no underline and low contrast against the text.",
    ],
  },

  "1.4.2": {
    title: "Audio Control",
    summary:
      "Audio that plays by itself for over 3 seconds needs a way to pause or stop it, or a volume control of its own. Better yet, never autoplay sound.",
    plain: [
      "Screen reader users hear the page through audio. Sound that starts on its own drowns out the screen reader, and they may not be able to find the control to stop it.",
    ],
    helps: "Blind people using screen readers, and people who are easily distracted by sound.",
    meet: {
      design: ["Default to silent. Let the user start any audio."],
      dev: [
        "Avoid autoplay with sound. If it is unavoidable, put a pause control first in the focus order.",
      ],
    },
    test: [
      "Load each page and listen: does any sound start on its own and last more than 3 seconds?",
      "If so, check you can stop it quickly with the keyboard.",
    ],
    fails: ["A background video with sound that starts on page load."],
  },

  "1.4.3": {
    title: "Contrast (Minimum)",
    summary:
      "Text needs a contrast ratio of at least 4.5:1 against its background, and large text at least 3:1. Logos, decorative text and disabled controls are exempt.",
    plain: [
      "Contrast ratio compares the luminance of text and background, from 1:1 (no contrast) to 21:1 (black on white). Normal text needs 4.5:1. Large text, 24 px regular or about 18.7 px bold and up, needs 3:1.",
      "It covers every state of text: placeholders, hover and focus states, error messages and text over images. Exceptions: logos, purely decorative text and text in inactive (disabled) controls.",
    ],
    helps:
      "People with low vision, people with colour blindness, older people, and everyone reading a phone in sunlight.",
    meet: {
      design: [
        "Build contrast into the colour tokens: pair each foreground token with the backgrounds it may sit on and record the ratio.",
        "Check the hard cases: grey secondary text, placeholder text, text on brand colours and text over photos.",
      ],
      dev: [
        "Use the design tokens instead of one-off colours, so a fix in the token fixes every use.",
        "Put a solid or scrim background behind text on images.",
      ],
    },
    test: [
      "Run axe or Design Audit: color-contrast catches most text on solid backgrounds.",
      "Check by hand what tools miss: text on gradients and images, hover and focus states, and messages that appear after an action.",
      "Use the contrast checker on this criterion's page for any pair you are unsure of.",
    ],
    fails: [
      "Light grey body text (#999 on white is 2.85:1).",
      "Placeholder text used as the label, at low contrast.",
      "White text on a bright brand colour that only passes at large sizes.",
    ],
  },

  "1.4.4": {
    title: "Resize Text",
    summary:
      "Text must be resizable up to 200% without assistive technology and without losing content or function. Never block zoom, and let layouts grow with the text.",
    plain: [
      "People enlarge text with browser zoom or the text size setting. At 200%, nothing should be cut off, overlap or stop working.",
    ],
    helps: "People with low vision, and many older readers.",
    meet: {
      design: [
        "Design components to grow with their content: no fixed heights on text containers, labels that can wrap.",
      ],
      dev: [
        "Use relative units (rem, em) for type and let containers size to content.",
        "Never set maximum-scale=1 or user-scalable=no in the viewport meta tag.",
      ],
    },
    test: [
      "Zoom the browser to 200% and go through each page: is all text readable and every control usable?",
      "Run axe or Design Audit to catch a viewport meta tag that blocks zoom.",
    ],
    fails: [
      "Buttons with fixed heights where enlarged text gets clipped.",
      "user-scalable=no on mobile.",
    ],
  },

  "1.4.5": {
    title: "Images of Text",
    summary:
      "Use real text, not pictures of text, unless the image can be customised or the look is essential, as in a logo. Real text scales, reflows and can be restyled.",
    plain: [
      "Text inside an image blurs when enlarged, cannot change colour or spacing, cannot be translated and is invisible to search. Use styled HTML text instead. Logos and cases where the presentation itself is the point are exceptions.",
    ],
    helps: "People with low vision who zoom or change colours, and people with dyslexia who change fonts and spacing.",
    meet: {
      design: [
        "Keep headlines, banners and buttons as live text in the design, not flattened into images.",
      ],
      content: [
        "When you publish a banner or a quote card, put the words in the page as text too.",
      ],
    },
    test: [
      "Look for text inside images and check whether it could be real text.",
    ],
    fails: ["Promotional banners where the offer exists only inside a JPG."],
  },

  "1.4.6": {
    title: "Contrast (Enhanced)",
    summary:
      "At level AAA, text needs a contrast ratio of at least 7:1, and large text at least 4.5:1, for readers with lower vision who need more than the AA minimum.",
    plain: [
      "The stricter version of 1.4.3. Same exceptions (logos, decoration, disabled controls), higher ratios: 7:1 for normal text and 4.5:1 for large text.",
    ],
    helps: "People with moderately low vision who do not use magnification or contrast tools.",
    meet: {
      design: [
        "Pick a body text and background pair that reaches 7:1, and keep lower contrast greys for non-essential text only at AA.",
        "Consider a high contrast theme built from the same tokens.",
      ],
    },
    test: [
      "Check text pairs against 7:1 (axe has a color-contrast-enhanced rule, off by default) or with the checker on this criterion's page.",
    ],
    fails: ["Body text at 5:1, fine for AA but short of AAA."],
  },

  "1.4.7": {
    title: "Low or No Background Audio",
    summary:
      "At level AAA, prerecorded speech has no background sound, lets you turn it off, or keeps it at least 20 dB quieter than the voice, so speech stays easy to hear.",
    plain: [
      "Music or ambient sound under a voice makes speech hard to separate for people who are hard of hearing. Keep backgrounds out, make them optional, or mix them far below the voice.",
    ],
    helps: "Hard of hearing people, and people with auditory processing difficulties.",
    meet: {
      content: [
        "Mix narration with background music at least 20 dB lower, or offer a voice-only version.",
      ],
    },
    test: ["Listen to the narration: does the background compete with the voice?"],
    fails: ["A podcast intro with loud music over the host talking."],
  },

  "1.4.8": {
    title: "Visual Presentation",
    summary:
      "At level AAA, blocks of text let users choose colours, stay under 80 characters per line, avoid full justification and use generous line and paragraph spacing.",
    plain: [
      "For long text, users can pick foreground and background colours, lines are at most 80 characters wide (40 for Chinese, Japanese and Korean), text is not fully justified, line spacing is at least 1.5 and paragraphs are further apart, and text resizes to 200% without horizontal scrolling.",
    ],
    helps: "People with low vision and people with dyslexia or other reading difficulties.",
    meet: {
      design: [
        "Set a maximum measure for reading text (around 60 to 75 characters) and left alignment.",
        "Use line height of 1.5 or more for body text.",
      ],
      dev: [
        "Respect user colour settings and forced colours mode instead of overriding them.",
      ],
    },
    test: [
      "Measure line length on wide screens, check alignment and spacing, and zoom to 200%.",
    ],
    fails: ["Justified text stretched across a full width desktop column."],
  },

  "1.4.9": {
    title: "Images of Text (No Exception)",
    summary:
      "At level AAA, images of text are used only for pure decoration or when the look is essential, like a logo. There is no exception for customisable images here.",
    plain: [
      "The strict version of 1.4.5. Even images that a user could customise are not allowed. Everything that reads as text should be text.",
    ],
    helps: "People with low vision who need to resize and restyle every piece of text.",
    meet: {
      design: ["Keep all text live, including in illustrations and diagrams where possible."],
      content: ["Rebuild text-heavy graphics, like infographics, as HTML."],
    },
    test: ["Find every image that contains text and check that it is a logo or decoration."],
    fails: ["An infographic delivered as one large image."],
  },

  "1.4.10": {
    title: "Reflow",
    summary:
      "Content reflows to a 320 px wide viewport without scrolling in two directions, so people who zoom to 400% read by scrolling one way, losing nothing.",
    plain: [
      "Zooming a desktop page to 400% leaves a viewport 320 CSS pixels wide. At that width, content should reflow into one column and scroll only vertically. For horizontal text, the equivalent is 256 px tall.",
      "Content that needs two dimensions to make sense, such as maps, data tables, diagrams and toolbars, is exempt.",
    ],
    helps: "People with low vision who zoom in a lot and cannot follow lines that run off the side of the screen.",
    meet: {
      design: [
        "Design a 320 px layout for every page, the same exercise as a small phone screen.",
        "Decide early how tables, sticky headers and side panels behave at that width.",
      ],
      dev: [
        "Use responsive layout (flex wrap, grid with minmax, media queries) instead of fixed widths.",
        "Let long words and URLs wrap with overflow-wrap.",
      ],
    },
    test: [
      "Set the browser to 1280 px wide and zoom to 400%, or set the viewport to 320 px: is there any horizontal scrolling or hidden content?",
      "Use the reflow preview on this criterion's page to see the idea.",
    ],
    fails: [
      "Fixed width containers that force sideways scrolling.",
      "Sticky headers that fill most of the zoomed screen.",
    ],
  },

  "1.4.11": {
    title: "Non-text Contrast",
    summary:
      "Control boundaries, focus indicators and meaningful graphics need 3:1 contrast against adjacent colours, so people can see what is interactive.",
    plain: [
      "Text has 1.4.3. This criterion covers the rest: the border of an input, the outline of a checkbox, the fill of a toggle, the focus ring, and parts of icons and charts that you need to understand them. Each needs at least 3:1 against what is next to it.",
      "Disabled controls and purely decorative graphics are exempt.",
    ],
    helps: "People with low vision and colour blindness who need to find fields, buttons and states.",
    meet: {
      design: [
        "Check the border tokens of inputs, checkboxes and radios against the background, as well as the selected and focus states.",
        "In charts, give lines and slices 3:1 against neighbours, or add separators and labels.",
      ],
    },
    test: [
      "Measure the contrast of control boundaries and states, focus indicators and meaningful icon strokes.",
      "Use the contrast checker on this criterion's page, with 3:1 as the target.",
    ],
    fails: [
      "Light grey input borders (#ddd on white) that make fields invisible.",
      "A selected tab shown only by a pale tint.",
    ],
  },

  "1.4.12": {
    title: "Text Spacing",
    summary:
      "Nothing breaks when users increase spacing to line height 1.5, paragraph spacing 2x, letter spacing 0.12 and word spacing 0.16 times the font size.",
    plain: [
      "Many people use browser extensions to add space between lines, letters and words, which makes text easier to read. Your layout does not have to use these values, but it must not clip, overlap or lose content when they are applied.",
    ],
    helps: "People with dyslexia and low vision who read better with more space.",
    meet: {
      design: ["Give text containers room to grow. Avoid fixed heights on cards, buttons and tabs."],
      dev: [
        "Avoid fixed heights and overflow: hidden on text. Let containers grow with content.",
        "Do not set spacing with inline !important styles that block user overrides.",
      ],
    },
    test: [
      "Apply the four values with a text spacing bookmarklet or the toggle on this criterion's page, then check every component for clipping or overlap.",
      "Run axe or Design Audit to catch inline spacing styles that cannot be overridden.",
    ],
    fails: [
      "Buttons with a fixed height where text gets cut off.",
      "Card titles that overlap the description when line height grows.",
    ],
  },

  "1.4.13": {
    title: "Content on Hover or Focus",
    summary:
      "Tooltips that appear on hover or focus can be dismissed without moving, can be hovered themselves, and stay until the user moves away or closes them.",
    plain: [
      "Three rules for content that appears on hover or focus. Dismissible: Escape closes it without moving the pointer or focus. Hoverable: the pointer can move onto it without it vanishing. Persistent: it stays until hover or focus leaves, the user dismisses it, or the information stops being valid.",
    ],
    helps:
      "People using screen magnifiers, who move the pointer to read, people with motor disabilities, and people who need more time to read.",
    meet: {
      design: [
        "Specify tooltip behaviour in the component: delay, Escape to close, and a gap the pointer can cross.",
        "Do not put essential content only in a tooltip.",
      ],
      dev: [
        "Close on Escape, keep it open while the pointer is over the tooltip, and do not hide it on a timer.",
      ],
    },
    test: [
      "Hover each tooltip and move the pointer onto it: does it stay?",
      "Focus the trigger and press Escape: does it close without moving focus?",
      "Wait: does it disappear on its own?",
    ],
    fails: [
      "Tooltips that vanish when the pointer moves toward them.",
      "Popovers that cover the field you are typing in and cannot be closed.",
    ],
  },
}
