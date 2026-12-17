/**
 * Pass and fail code examples, by criterion. Code reads the same in both
 * languages, so it lives here and not in the copy. Keep each one short: the
 * smallest snippet that shows the difference.
 */
export interface CodeExample {
  fail: string
  pass: string
}

export const examples: Record<string, CodeExample> = {
  "1.1.1": {
    fail: `<button>\n  <svg><!-- magnifier --></svg>\n</button>\n<img src="hero.jpg" alt="hero.jpg">`,
    pass: `<button aria-label="Search">\n  <svg aria-hidden="true"><!-- magnifier --></svg>\n</button>\n<img src="divider.svg" alt="">`,
  },
  "1.3.1": {
    fail: `<div class="title">Shipping</div>\n<span>Email</span>\n<input type="email">`,
    pass: `<h2>Shipping</h2>\n<label for="email">Email</label>\n<input id="email" type="email">`,
  },
  "1.3.2": {
    fail: `<!-- the price reads before the product -->\n<div style="display:flex; flex-direction:row-reverse">\n  <p>$49</p>\n  <h3>Wireless mouse</h3>\n</div>`,
    pass: `<div style="display:flex">\n  <h3>Wireless mouse</h3>\n  <p>$49</p>\n</div>`,
  },
  "1.3.4": {
    fail: `/* manifest.webmanifest */\n{ "orientation": "portrait" }`,
    pass: `/* manifest.webmanifest */\n{ "orientation": "any" }`,
  },
  "1.3.5": {
    fail: `<input type="text" name="mail" autocomplete="off">`,
    pass: `<input type="email" name="mail" autocomplete="email">\n<input type="tel" name="phone" autocomplete="tel">`,
  },
  "1.4.1": {
    fail: `a { color: #2563eb; text-decoration: none; }\n.field--error { border-color: red; }`,
    pass: `p a { color: #2563eb; text-decoration: underline; }\n.field--error { border-color: red; }\n/* plus an icon and a text message */`,
  },
  "1.4.3": {
    fail: `.muted { color: #999999; background: #ffffff; } /* 2.85:1 */`,
    pass: `.muted { color: #595959; background: #ffffff; } /* 7:1 */`,
  },
  "1.4.4": {
    fail: `<meta name="viewport"\n  content="width=device-width, maximum-scale=1, user-scalable=no">`,
    pass: `<meta name="viewport" content="width=device-width, initial-scale=1">`,
  },
  "1.4.10": {
    fail: `.layout { width: 1200px; }`,
    pass: `.layout {\n  max-width: 1200px;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));\n}`,
  },
  "1.4.11": {
    fail: `input { border: 1px solid #e5e5e5; } /* 1.26:1 on white */`,
    pass: `input { border: 1px solid #8a8a8a; } /* 3.45:1 on white */`,
  },
  "1.4.12": {
    fail: `.btn { height: 40px; overflow: hidden; }`,
    pass: `.btn { min-height: 40px; padding-block: 0.5rem; }`,
  },
  "1.4.13": {
    fail: `trigger.onmouseleave = () => tooltip.hidden = true\n// leaving the trigger hides it, even toward the tooltip`,
    pass: `document.addEventListener("keydown", (e) => {\n  if (e.key === "Escape") tooltip.hidden = true\n})\n// and keep it open while the pointer is over the tooltip`,
  },
  "2.1.1": {
    fail: `<div class="btn" onclick="save()">Save</div>`,
    pass: `<button type="button" onclick="save()">Save</button>`,
  },
  "2.1.2": {
    fail: `editor.addEventListener("keydown", (e) => {\n  if (e.key === "Tab") e.preventDefault() // no way out\n})`,
    pass: `editor.addEventListener("keydown", (e) => {\n  if (e.key === "Escape") nextFocusable.focus()\n})\n// and tell users: "Press Esc to leave the editor"`,
  },
  "2.1.4": {
    fail: `document.addEventListener("keydown", (e) => {\n  if (e.key === "s") save()\n})`,
    pass: `document.addEventListener("keydown", (e) => {\n  if ((e.ctrlKey || e.metaKey) && e.key === "s") save()\n})`,
  },
  "2.2.2": {
    fail: `<marquee>Sale ends tonight</marquee>`,
    pass: `@media (prefers-reduced-motion: reduce) {\n  .carousel { animation: none; }\n}\n/* plus a visible pause button */`,
  },
  "2.3.3": {
    fail: `.hero { transition: transform 1s; } /* parallax for everyone */`,
    pass: `@media (prefers-reduced-motion: no-preference) {\n  .hero { transition: transform 1s; }\n}`,
  },
  "2.4.1": {
    fail: `<body>\n  <nav><!-- 60 links --></nav>\n  <div class="content">…</div>\n</body>`,
    pass: `<body>\n  <a class="skip-link" href="#main">Skip to content</a>\n  <nav><!-- 60 links --></nav>\n  <main id="main">…</main>\n</body>`,
  },
  "2.4.2": {
    fail: `<title>React App</title>`,
    pass: `<title>Order 1042 · Acme</title>`,
  },
  "2.4.3": {
    fail: `<input tabindex="3" name="city">\n<input tabindex="1" name="name">\n<input tabindex="2" name="email">`,
    pass: `<input name="name">\n<input name="email">\n<input name="city">`,
  },
  "2.4.4": {
    fail: `<a href="/pricing">Read more</a>`,
    pass: `<a href="/pricing">Read more<span class="sr-only"> about pricing</span></a>`,
  },
  "2.4.7": {
    fail: `*:focus { outline: none; }`,
    pass: `:focus-visible {\n  outline: 2px solid var(--ring);\n  outline-offset: 2px;\n}`,
  },
  "2.4.11": {
    fail: `header { position: sticky; top: 0; height: 80px; }`,
    pass: `header { position: sticky; top: 0; height: 80px; }\nhtml { scroll-padding-top: 96px; }`,
  },
  "2.5.2": {
    fail: `deleteBtn.addEventListener("mousedown", remove)`,
    pass: `deleteBtn.addEventListener("click", remove)\n// click fires on release: slide off to cancel`,
  },
  "2.5.3": {
    fail: `<button aria-label="Submit form">Send</button>`,
    pass: `<button aria-label="Send message">Send</button>`,
  },
  "2.5.8": {
    fail: `.icon-btn { width: 16px; height: 16px; margin: 0; }`,
    pass: `.icon-btn { min-width: 24px; min-height: 24px; }`,
  },
  "3.1.1": {
    fail: `<html>`,
    pass: `<html lang="pt-BR">`,
  },
  "3.1.2": {
    fail: `<p>He said: Je ne sais pas.</p>`,
    pass: `<p>He said: <span lang="fr">Je ne sais pas.</span></p>`,
  },
  "3.2.2": {
    fail: `<select onchange="location = this.value">…</select>`,
    pass: `<select id="country">…</select>\n<button type="submit">Apply</button>`,
  },
  "3.3.1": {
    fail: `<input id="email" class="error">`,
    pass: `<input id="email" aria-invalid="true" aria-describedby="email-error">\n<p id="email-error">Enter an email like name@example.com</p>`,
  },
  "3.3.2": {
    fail: `<input type="text" placeholder="Date of birth">`,
    pass: `<label for="dob">Date of birth (DD/MM/YYYY)</label>\n<input id="dob" type="text" inputmode="numeric">`,
  },
  "3.3.8": {
    fail: `<input type="password" onpaste="return false">`,
    pass: `<input type="password" autocomplete="current-password">`,
  },
  "4.1.2": {
    fail: `<div class="toggle on" onclick="toggle()"></div>`,
    pass: `<button role="switch" aria-checked="true" onclick="toggle()">\n  Notifications\n</button>`,
  },
  "4.1.3": {
    fail: `toast.textContent = "Copied" // seen, never heard`,
    pass: `<div role="status"></div> <!-- in the page from the start -->\n\nstatus.textContent = "Copied"`,
  },
}
