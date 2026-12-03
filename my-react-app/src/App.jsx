<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Zcendreigh Desoloc</title>
<style>
:root {
  --bg: #ffffff;
  --surface: #ffffff;
  --fg: #000000;
  --muted: #444444;
  --line: #cccccc;
  --accent: #000000;
  --font: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #000000;
    --surface: #000000;
    --fg: #ffffff;
    --muted: #bbbbbb;
    --line: #333333;
    --accent: #ffffff;
    color-scheme: dark;
  }
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 64px; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--fg);
  font-family: var(--font);
  font-size: 17px;
  line-height: 1.65;
  padding-left: max(16px, env(safe-area-inset-left, 0px));
  padding-right: max(16px, env(safe-area-inset-right, 0px));
  padding-block: 0 48px;
}
.wrap { max-width: 720px; margin-inline: auto; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }

/* Top bar */
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--bg);
  border-bottom: 1px solid var(--line);
  margin-inline: calc(-1 * max(16px, env(safe-area-inset-left, 0px)));
  padding-inline: max(16px, env(safe-area-inset-left, 0px));
}
.bar .wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 2px 20px;
  padding-block: 12px;
}
.name { font-weight: 700; font-size: 1.05rem; color: var(--fg); text-decoration: none; }
nav { display: flex; gap: 16px; flex-wrap: wrap; }
nav a { color: var(--muted); text-decoration: none; font-size: 0.92rem; }
nav a:hover { color: var(--accent); }

/* Hero */
.hero { padding-block: 56px 40px; }
.label {
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 600;
  margin: 0 0 10px;
}
h1 {
  font-size: clamp(2rem, 6vw, 2.9rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 16px;
  text-wrap: balance;
}
.lead { color: var(--muted); font-size: 1.1rem; margin: 0 0 24px; max-width: 56ch; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; padding: 0; margin: 0; }
.chips li {
  border: 1px solid var(--line);
  background: var(--surface);
  border-radius: 999px;
  padding: 4px 14px;
  font-size: 0.92rem;
}

/* Sections */
section { padding-block: 32px; border-top: 1px solid var(--line); }
h2 { font-size: 1.5rem; letter-spacing: -0.01em; margin: 0 0 16px; }
p { margin: 0 0 14px; }
p:last-child { margin-bottom: 0; }
.muted { color: var(--muted); }

.cards { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); padding: 0; margin: 0; list-style: none; }
.card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 18px;
  min-width: 0;
}
.card h3 { font-size: 1.1rem; margin: 0 0 6px; }
.card p { color: var(--muted); font-size: 0.97rem; }

.steps { margin: 0; padding: 0; list-style: none; counter-reset: s; display: grid; gap: 14px; }
.steps li { counter-increment: s; display: grid; grid-template-columns: 2rem minmax(0, 1fr); gap: 8px; }
.steps li::before { content: counter(s) "."; color: var(--accent); font-weight: 700; }
.steps strong { display: block; }
.steps span { color: var(--muted); }

.school { background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 20px; }
.school h3 { margin: 0 0 4px; font-size: 1.25rem; }

footer {
  border-top: 1px solid var(--line);
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 20px;
  color: var(--muted);
  font-size: 0.9rem;
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
</style>
</head>
<body>

<header class="bar">
  <div class="wrap">
    <a class="name" href="#top">Zcendreigh Desoloc</a>
    <nav aria-label="Sections">
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#school">School</a>
    </nav>
  </div>
</header>

<main class="wrap" id="top">
  <div class="hero">
    <p class="label">Computer servicing student</p>
    <h1>Hi, I'm Zcendreigh Desoloc.</h1>
    <p class="lead">I'm good at hardware, troubleshooting and CSS. I study computer servicing at Asia Pacific College.</p>
    <ul class="chips">
      <li>Hardware</li>
      <li>Troubleshooting</li>
      <li>CSS</li>
      <li>Computer Servicing</li>
    </ul>
  </div>

  <section id="about">
    <h2>About me</h2>
    <p>I'm a student taking up computer servicing. I enjoy working with the physical parts of a computer, figuring out why something is not working, and getting it running again.</p>
    <p>I also like web design. I use CSS to make pages look clean, readable and easy to use on both phones and computers.</p>
  </section>

  <section id="skills">
    <h2>Skills</h2>
    <ul class="cards">
      <li class="card">
        <h3>Hardware</h3>
        <p>Identifying computer parts, installing them, and replacing the ones that fail.</p>
      </li>
      <li class="card">
        <h3>Troubleshooting</h3>
        <p>Finding the real cause of a problem, fixing it, and checking that it is solved.</p>
      </li>
      <li class="card">
        <h3>CSS</h3>
        <p>Styling web pages with good layouts, spacing and colors that work on any screen.</p>
      </li>
    </ul>
  </section>

  <section id="process">
    <h2>How I troubleshoot</h2>
    <ol class="steps">
      <li><div><strong>Identify</strong><span>Ask what happened and see the problem myself.</span></div></li>
      <li><div><strong>Isolate</strong><span>Test one part at a time until I find the cause.</span></div></li>
      <li><div><strong>Fix</strong><span>Replace, reseat or reconfigure the part at fault.</span></div></li>
      <li><div><strong>Verify</strong><span>Run it again and make sure the problem is gone.</span></div></li>
    </ol>
  </section>

  <section id="school">
    <h2>School</h2>
    <div class="school">
      <h3>Asia Pacific College</h3>
      <p class="muted">Currently studying computer servicing.</p>
    </div>
  </section>

  <footer>
    <span>Zcendreigh Desoloc</span>
    <span>Computer servicing · Asia Pacific College</span>
  </footer>
</main>

</body>
</html>
