export const peopleStyle = String.raw`
:root {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-synthesis: none;
}

* { box-sizing: border-box; }
html { min-width: 320px; background: #000; scroll-behavior: smooth; }
body {
  --paper: #000;
  --ink: #fff;
  --muted: #868686;
  --line: #222;
  --accent: #d9ac18;
  margin: 0;
  min-width: 320px;
  min-height: 100dvh;
  overflow-x: hidden;
  background: var(--paper);
  color: var(--ink);
  transition: background-color 700ms ease-in, color 700ms ease-in;
  color-scheme: dark;
}
body[data-theme="beige"] {
  --paper: #D1BDAB;
  --ink: #1A1A1A;
  --muted: #545454;
  --line: rgba(26,26,26,.24);
  --accent: #178255;
  color-scheme: light;
}
body[data-theme="sage"] {
  --paper: #D4D4C6;
  --ink: #1A1A1A;
  --muted: #545454;
  --line: rgba(26,26,26,.24);
  --accent: #178255;
  color-scheme: light;
}
body[data-theme="peach"] {
  --paper: #E9A98F;
  --ink: #1A1A1A;
  --muted: #545454;
  --line: rgba(26,26,26,.24);
  --accent: #178255;
  color-scheme: light;
}
body[data-theme="tan"] {
  --paper: #f0dba8;
  --ink: #1A1A1A;
  --muted: #545454;
  --line: rgba(26,26,26,.28);
  --accent: #178255;
  color-scheme: light;
}

::selection { background: #ECDDC1; color: #1A1A1A; }
a { color: inherit; }
button { font: inherit; }
img { display: block; max-width: 100%; }
.skip-link {
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 20;
  padding: 12px 16px;
  background: #fff;
  color: #000;
  transform: translateY(-160%);
}
.skip-link:focus { transform: translateY(0); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 5px; }

.archive-shell { width: min(1118px, calc(100% - 64px)); margin-inline: auto; }
.hero {
  position: relative;
  min-height: 100dvh;
  overflow: hidden;
  background: #000;
  color: #fff;
}
.hero::before {
  content: "PEOPLE";
  position: absolute;
  left: -0.055em;
  bottom: -0.2em;
  color: transparent;
  -webkit-text-stroke: 1px #222;
  font: 700 clamp(120px, 25vw, 380px)/.8 Georgia, serif;
  letter-spacing: -.08em;
  pointer-events: none;
}
.hero-top {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 88px;
  border-bottom: 1px solid #222;
  font-size: 13px;
  letter-spacing: .08em;
}
.home-link {
  text-decoration: none;
  border-bottom: 1px dotted currentColor;
  transition: color 180ms ease-out;
}
.home-link:hover { color: #d9ac18; }
.archive-mark { color: #868686; }
.hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(300px, .85fr);
  gap: 64px;
  align-items: center;
  min-height: calc(100dvh - 88px);
  padding-block: 72px 96px;
}
.hero-copy { position: relative; z-index: 2; }
.hero-kicker {
  margin: 0 0 28px;
  color: #d9ac18;
  font-size: 13px;
  letter-spacing: .18em;
  animation: hero-enter 400ms ease-out both;
}
.hero h1 {
  max-width: 8em;
  margin: 0;
  font-family: Georgia, "Songti SC", "STSong", "Noto Serif CJK SC", serif;
  font-size: clamp(56px, 7.2vw, 104px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -.055em;
  animation: hero-enter 400ms 80ms ease-out both;
}
.hero-intro {
  max-width: 30em;
  margin: 36px 0 0;
  color: #a3a3a3;
  font-size: 18px;
  line-height: 1.8;
  animation: hero-enter 400ms 160ms ease-out both;
}
.hero-intro strong { color: #fff; font-weight: 600; }
.scroll-note {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 48px;
  color: #868686;
  font-size: 13px;
  animation: hero-enter 400ms 240ms ease-out both;
}
.scroll-note::before { content: ""; width: 48px; height: 1px; background: #545454; }
.hero-gallery {
  position: relative;
  height: min(62vh, 610px);
  min-height: 480px;
}
.hero-portrait {
  position: absolute;
  width: 42%;
  margin: 0;
  animation: portrait-drift 9s ease-in-out infinite alternate;
}
.hero-portrait:nth-child(1) { top: 2%; left: 0; z-index: 1; }
.hero-portrait:nth-child(2) { top: 20%; right: 0; z-index: 2; animation-delay: -3s; }
.hero-portrait:nth-child(3) { bottom: 0; left: 19%; z-index: 3; animation-delay: -6s; }
.portrait-button {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: zoom-in;
}
.portrait-button img {
  width: 100%;
  border: 0;
  box-shadow: none;
  transition: transform 240ms ease-out, filter 240ms ease-out;
}
.portrait-button:hover img { transform: translateY(-4px); filter: brightness(1.06); }

.chapter { position: relative; padding-block: 128px; }
.chapter-heading {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(260px, .7fr);
  gap: 64px;
  align-items: end;
  margin-bottom: 80px;
}
.chapter-label {
  margin: 0 0 18px;
  color: var(--muted);
  font-size: 12px;
  letter-spacing: .2em;
  text-transform: uppercase;
}
.chapter h2 {
  margin: 0;
  font-family: Georgia, "Songti SC", "STSong", "Noto Serif CJK SC", serif;
  font-size: clamp(42px, 5.2vw, 64px);
  line-height: 1.12;
  letter-spacing: -.045em;
}
.chapter-intro {
  max-width: 34em;
  margin: 0;
  color: var(--muted);
  font-size: 17px;
  line-height: 1.85;
}
.profile-list { border-top: 1px solid var(--line); }
.profile {
  display: grid;
  grid-template-columns: minmax(180px, .52fr) minmax(0, 1fr);
  gap: 48px;
  padding-block: 42px;
  border-bottom: 1px solid var(--line);
}
.profile:nth-child(even) { padding-left: 12%; }
.profile h3 {
  margin: 0;
  font-size: clamp(24px, 2.8vw, 34px);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -.025em;
  overflow-wrap: anywhere;
}
.profile h3 span { display: block; margin-top: 8px; color: var(--muted); font-size: 14px; font-weight: 400; letter-spacing: 0; }
.profile-body { max-width: 65ch; font-size: 17px; line-height: 1.85; }
.media-profile {
  grid-template-columns: minmax(160px, .46fr) minmax(0, 1fr) minmax(190px, .52fr);
  gap: 32px;
  align-items: center;
  padding-left: 0;
}
.media-profile .chapter-figure { width: 100%; margin: 0; }
.media-profile .portrait-button { display: flex; justify-content: center; align-items: center; }
.media-profile .portrait-button img { width: auto; max-width: 100%; max-height: 340px; }
.ancient-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(260px, .65fr);
  gap: 56px;
  align-items: center;
  border-bottom: 1px solid var(--line);
}
.ancient-entries .profile {
  grid-template-columns: minmax(145px, .65fr) minmax(0, 1fr);
  gap: 28px;
  padding-block: 32px;
}
.ancient-entries .profile:nth-child(even) { padding-left: 8%; }
.ancient-entries .profile:last-child { border-bottom: 0; }
.ancient-group { width: 100%; margin: 0; padding-block: 32px; }
.ancient-group .portrait-button img { width: 100%; max-height: 340px; object-fit: contain; }
.ancient-group figcaption { max-width: 38ch; margin-inline: auto; }
.profile-body p { margin: 0 0 14px; }
.profile-body p:last-child { margin-bottom: 0; }
.profile-role { color: var(--muted); }
.profile-quote {
  margin: 0;
  font-family: Georgia, "Songti SC", "STSong", "Noto Serif CJK SC", serif;
  font-size: 20px;
  line-height: 1.75;
}
.known {
  margin: 0 0 12px !important;
  color: var(--muted);
  font-size: 12px;
  letter-spacing: .14em;
}
.profile a { text-decoration-thickness: 1px; text-underline-offset: 4px; }
.strike { opacity: .72; }
.chapter-figure { margin: 0 0 88px; }
.chapter-figure figcaption,
.hero-portrait figcaption {
  margin-top: 12px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
}
.newcomers {
  padding-block: 104px 72px;
}
.newcomers-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 9%; }
.newcomers h2 { margin-bottom: 28px; }
.newcomers p { max-width: 58ch; font-size: 17px; line-height: 1.9; }
.newcomers strong { font-weight: 650; }
.archive-footer {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  margin-top: 72px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 12px;
}
.lightbox {
  width: 100vw;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 56px 24px 28px;
  border: 0;
  background: rgba(0,0,0,.94);
  color: #fff;
  overflow: auto;
}
.lightbox::backdrop { background: #000; }
.lightbox figure { display: grid; place-items: center; min-height: calc(100dvh - 130px); margin: 0; }
.lightbox img { max-width: min(1100px, 94vw); max-height: 82dvh; object-fit: contain; }
.lightbox figcaption { margin-top: 16px; color: #a3a3a3; font-size: 13px; text-align: center; }
.lightbox-close {
  position: fixed;
  top: 16px;
  right: 20px;
  width: 44px;
  height: 44px;
  border: 1px solid #545454;
  border-radius: 50%;
  background: #000;
  color: #fff;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  transition: border-color 180ms ease-out, color 180ms ease-out;
}
.lightbox-close:hover { border-color: #d9ac18; color: #d9ac18; }

@keyframes hero-enter {
  from { opacity: 0; transform: translateY(22px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes portrait-drift {
  from { transform: translate3d(0,-7px,0); }
  to { transform: translate3d(0,9px,0); }
}
`;

export const peopleResponsiveStyle = String.raw`
@media (max-width: 960px) {
  .archive-shell { width: min(100% - 48px, 760px); }
  .hero-grid { grid-template-columns: 1fr .72fr; gap: 32px; }
  .hero h1 { font-size: clamp(52px, 8vw, 76px); }
  .hero-gallery { min-height: 420px; }
  .chapter { padding-block: 96px; }
  .chapter-heading { gap: 36px; margin-bottom: 64px; }
  .profile { gap: 32px; }
  .profile:nth-child(even) { padding-left: 6%; }
  .media-profile {
    grid-template-columns: minmax(130px, .42fr) minmax(0, 1fr) minmax(160px, .48fr);
    gap: 24px;
    padding-left: 0;
  }
  .ancient-grid { grid-template-columns: minmax(0, 1.25fr) minmax(220px, .75fr); gap: 32px; }
  .ancient-entries .profile { grid-template-columns: minmax(120px, .55fr) minmax(0, 1fr); gap: 20px; }
  .ancient-entries .profile:nth-child(even) { padding-left: 0; }
}

@media (max-width: 700px) {
  .archive-shell { width: calc(100% - 40px); }
  .hero-top { min-height: 72px; }
  .archive-mark { font-size: 11px; }
  .hero-grid {
    display: block;
    min-height: calc(100dvh - 72px);
    padding-block: 64px 80px;
  }
  .hero h1 { max-width: 7em; font-size: clamp(48px, 15vw, 68px); }
  .hero-intro { margin-top: 28px; font-size: 17px; }
  .hero-gallery {
    position: absolute;
    inset: auto -20px 30px auto;
    width: 48%;
    height: 260px;
    min-height: 0;
    opacity: .32;
    pointer-events: none;
  }
  .hero-portrait { width: 48%; }
  .hero-portrait:nth-child(3) { display: none; }
  .hero-copy { max-width: 100%; }
  .scroll-note { margin-top: 36px; }
  .chapter { padding-block: 80px; }
  .chapter-heading { display: block; margin-bottom: 48px; }
  .chapter h2 { font-size: 40px; }
  .chapter-intro { margin-top: 24px; font-size: 16px; }
  .profile { display: block; padding-block: 32px; }
  .profile:nth-child(even) { padding-left: 0; }
  .profile h3 { margin-bottom: 20px; font-size: 27px; }
  .media-profile .chapter-figure { width: min(68%, 280px); margin: 32px auto 0; }
  .ancient-grid { display: flex; flex-direction: column; gap: 0; }
  .ancient-entries { width: 100%; }
  .ancient-group { width: min(88%, 420px); margin: 36px auto; padding: 0; }
  .profile-body { font-size: 16px; line-height: 1.85; }
  .profile-quote { font-size: 18px; }
  .chapter-figure { margin-bottom: 56px; }
  .newcomers { padding-block: 72px 48px; }
  .newcomers-inner { display: block; }
  .newcomers-inner > div + div { margin-top: 32px; }
  .newcomers p { font-size: 16px; }
  .archive-footer { flex-direction: column; margin-top: 48px; }
}

@media (max-width: 380px) {
  .archive-shell { width: calc(100% - 32px); }
  .hero h1 { font-size: 46px; }
  .hero-intro { font-size: 16px; }
  .archive-mark { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  body { transition: none; }
  .hero-kicker,
  .hero h1,
  .hero-intro,
  .scroll-note,
  .hero-portrait {
    animation: none;
  }
  .portrait-button img,
  .home-link,
  .lightbox-close {
    transition: none;
  }
}
`;
