"use client"

import * as React from "react"

/* ------------------------------------------------------------------ types */

export type MascotPortfolioHeroProps = {
  /**
   * Height of the hero. Must be a definite length — the poster is fitted to
   * this box, so a percentage collapses to 0px unless every ancestor up to
   * `<html>` has a real height. Never pass `"100%"`.
   */
  height?: string
  /** Floor for the height, so the headline stays legible. */
  minHeight?: string

  /* ---- top rule ---- */
  /** Set in the green half of the index pill, top left. */
  index?: string
  /** Set beside the index, inside the same pill. */
  discipline?: string
  /** The bold line beside the pill. */
  tagline?: string
  /** Centre-right, set inside braces: `{ first / second }`. */
  collection?: [string, string]
  /** Top right, two lines beside the green dot. */
  reel?: [string, string]

  /* ---- headline ---- */
  /** First headline line, before the arrow. */
  year?: string
  /** First headline line, after the arrow. */
  initials?: string
  /** The ringed stamp beside the first line. */
  badge?: string
  /** Makes the badge a link (e.g. "#connect-explore"). */
  badgeHref?: string
  /** Second headline line. */
  line2?: string
  /** Third headline line. Its last letter gets the looping swash. */
  line3?: string
  /** Fourth line, the big one — set before the vertical tag. */
  word?: string
  /** The vertical label between `word` and the bracketed letters. */
  verticalTag?: string
  /** Set between the two arcs, followed by an asterisk. */
  bracketed?: string
  /** Short professional introduction text below the headline. */
  intro?: string

  /* ---- pill and services ---- */
  /** White half of the pill. */
  seekingLabel?: string
  /** Green half of the pill. */
  seeking?: string
  /** Turns the green half into a link. */
  href?: string
  /** The row along the bottom edge. */
  services?: string[]

  /* ---- the character ---- */
  showCharacter?: boolean
  /** Cycled through, one per click on the character. */
  greetings?: string[]
  skin?: string
  beanie?: string
  shirt?: string
  /** The leather tag on the beanie cuff. */
  tag?: string

  /* ---- palette ---- */
  /** The green: index pill, dot, seeking pill, hover rules. */
  accent?: string
  /** The sheet. */
  paper?: string
  /** Type, rules and the room. */
  ink?: string
  className?: string
}

const SANS_STACK =
  '"Inter","Helvetica Neue",Helvetica,Arial,system-ui,sans-serif'
const DISPLAY_STACK =
  '"Archivo Black","Arial Black","Helvetica Neue",Helvetica,Arial,system-ui,sans-serif'

/* The character's sheet. Every coordinate in the figure lives in this box. */
const CW = 600
const CH = 1180

/* --------------------------------------------------------------- the gaze */

export function aim(px: number, py: number, cx: number, cy: number, rx: number, ry: number) {
  const sat = (v: number) => v / Math.sqrt(1 + v * v)
  return [sat((px - cx) / rx), sat((py - cy) / ry)]
}

export function approach(cur: number, target: number, dt: number, rate: number) {
  return target + (cur - target) * Math.exp(-rate * dt)
}

export function pose(x: number, y: number, near: number) {
  return {
    body: { dx: x * 4, dy: 0 },
    head: { dx: x * 10, dy: y * 7, rot: x * 4 },
    ears: { dx: -x * 7, dy: -y * 3, lead: 1 + x * 0.16, trail: 1 - x * 0.16 },
    beanie: { dx: x * 13, dy: y * 4 },
    tag: { dx: x * 7, dy: 0 },
    blush: { dx: x * 20, dy: y * 14 },
    face: { dx: x * 28, dy: y * (y < 0 ? 11 : 20) },
    nose: { dx: x * 10, dy: y * 7 },
    eyes: { dx: x * 4, dy: y * 4, scale: 1 + near * 0.14 },
    brows: { dx: x * 3, dy: y * 2 + Math.min(0, y) * 3 - near * 9 },
  }
}

export function blink(since: number) {
  const d = 0.15
  if (since < 0 || since > d) return 1
  return 1 - Math.sin((Math.PI * since) / d) * 0.92
}

/* ------------------------------------------------------------- the room */

type Seg = [number, number, number, number]

function room(): { back: Seg[]; rays: Seg[]; depth: string[] } {
  const x0 = 95
  const x1 = 905
  const y0 = 85
  const y1 = 865
  const vx = (x0 + x1) / 2
  const vy = (y0 + y1) / 2
  const cols = 14
  const rows = 11
  const back: Seg[] = []
  const rays: Seg[] = []
  const out = (x: number, y: number): Seg => {
    const dx = x - vx
    const dy = y - vy
    const tx = dx > 0 ? (1000 - x) / dx : dx < 0 ? -x / dx : Infinity
    const ty = dy > 0 ? (1000 - y) / dy : dy < 0 ? -y / dy : Infinity
    const t = Math.min(tx, ty)
    return [x, y, x + dx * t, y + dy * t]
  }
  for (let i = 0; i <= cols; i++) {
    const x = x0 + ((x1 - x0) * i) / cols
    back.push([x, y0, x, y1])
    rays.push(out(x, y0), out(x, y1))
  }
  for (let j = 0; j <= rows; j++) {
    const y = y0 + ((y1 - y0) * j) / rows
    back.push([x0, y, x1, y])
    rays.push(out(x0, y), out(x1, y))
  }
  const depth = [1.07, 1.16, 1.28, 1.45, 1.7].map((s) => {
    const l = vx + (x0 - vx) * s
    const r = vx + (x1 - vx) * s
    const t = vy + (y0 - vy) * s
    const b = vy + (y1 - vy) * s
    return "M" + l + " " + t + "H" + r + "V" + b + "H" + l + "Z"
  })
  return { back, rays, depth }
}

const ROOM = room()

function flowerPath() {
  const n = 180
  const lens = [1, 0.84, 0.95, 0.78, 0.9]
  let d = ""
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2
    const k = Math.floor(((a + Math.PI / 5) / (Math.PI * 2)) * 5) % 5
    const lobe = Math.pow(Math.abs(Math.cos((a * 5) / 2)), 0.9)
    const r = 50 * (0.3 + 0.7 * lobe * lens[k])
    const x = 60 + Math.cos(a - Math.PI / 2) * r
    const y = 60 + Math.sin(a - Math.PI / 2) * r
    d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)
  }
  return d + "Z"
}

const FLOWER = flowerPath()

/* ----------------------------------------------------------------- styles */

const CSS = `
.mph-root{position:relative;width:100%;overflow:hidden;isolation:isolate;background:var(--mph-paper);color:var(--mph-ink);container:mph / size;font-family:var(--mph-sans);-webkit-font-smoothing:antialiased;cursor:default;}
.mph-room{position:absolute;inset:0;width:100%;height:100%;display:block;color:var(--mph-ink);pointer-events:none;}
.mph-room line,.mph-room path{vector-effect:non-scaling-stroke;}
.mph-stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(100cqw,177.78cqh);aspect-ratio:16/9;container:mphs / inline-size;}

.mph-top{position:absolute;left:4.6%;right:4.6%;top:4.4%;display:grid;grid-template-columns:auto auto 1fr auto auto;align-items:center;column-gap:2.4cqw;font-size:1.05cqw;font-weight:800;line-height:1.1;text-transform:uppercase;letter-spacing:.02em;z-index:5;}
.mph-index{display:inline-flex;align-items:center;gap:.9em;border:.12cqw solid var(--mph-ink);border-radius:999px;padding:.12em .9em .12em .12em;font-size:.72em;}
.mph-index b{background:var(--mph-accent);color:var(--mph-ink);border-radius:999px;padding:.3em 1.2em;font-weight:800;}
.mph-tagline{font-size:1.18em;font-weight:900;margin-left:1cqw;}
.mph-brace{grid-column:4;font-size:1.3em;font-weight:700;letter-spacing:.04em;margin-right:2.6cqw;}
.mph-reel{grid-column:5;display:flex;align-items:center;gap:.8em;font-size:.8em;text-align:right;}
.mph-reel i{display:block;width:1.9em;height:1.9em;border-radius:50%;background:var(--mph-accent);border:.12cqw solid var(--mph-ink);flex:none;}

.mph-h1{position:absolute;left:8.8%;top:17.5%;margin:0;font-family:var(--mph-display);font-weight:900;font-size:6.5cqw;line-height:.93;letter-spacing:-.045em;text-transform:uppercase;color:var(--mph-ink);z-index:5;}
.mph-line{display:block;width:max-content;white-space:nowrap;position:relative;}
.mph-line-1{display:block;width:max-content;white-space:nowrap;position:relative;font-size:4.8cqw;line-height:.95;}
.mph-line-main{display:flex;align-items:baseline;flex-wrap:nowrap;gap:.26em;width:max-content;max-width:90cqw;position:relative;font-size:5.3cqw;line-height:1;letter-spacing:-.045em;margin-top:.1em;}
.mph-word{display:inline-flex;align-items:baseline;white-space:nowrap;position:relative;}
.mph-line-main .mph-l4{font-size:1em;letter-spacing:-.02em;margin-top:0;}
.mph-ch{display:inline-block;transition:transform .35s cubic-bezier(.3,1.6,.5,1),color .2s;}
.mph-ch:hover{transform:translateY(-.08em) rotate(-4deg);color:var(--mph-accent);}
.mph-arrow{display:inline-block;width:.6em;height:.6em;margin:0 .06em 0 .1em;vertical-align:-.02em;}
.mph-arrow path{stroke:currentColor;stroke-width:15;fill:none;stroke-linecap:square;}
.mph-badge{position:absolute;top:-.02em;left:calc(100% + .55em);font-family:var(--mph-sans);font-size:.2em;font-weight:800;letter-spacing:0;line-height:1;text-transform:none;border:.13cqw solid var(--mph-ink);border-radius:50%;padding:.75em 1.15em;transform:rotate(-9deg);transition:background .25s,transform .4s cubic-bezier(.3,1.6,.5,1);cursor:default;}
a.mph-badge{cursor:pointer;text-decoration:none;color:inherit;display:inline-block;}
.mph-badge sup{font-size:.7em;margin-left:.1em;}
.mph-badge:hover,a.mph-badge:hover,a.mph-badge:focus-visible{background:var(--mph-accent);transform:rotate(6deg) scale(1.08);outline:none;}
.mph-intro{position:absolute;left:8.8%;top:65.5%;max-width:25.5cqw;margin:0;padding:0;font-family:var(--mph-sans);font-size:1.05cqw;font-weight:600;line-height:1.45;color:var(--mph-ink);opacity:.8;z-index:5;}
.mph-swash{position:relative;display:inline-block;}
.mph-swash svg{position:absolute;left:-.95em;top:.3em;width:2.55em;height:.72em;overflow:visible;pointer-events:none;}
.mph-swash path{fill:none;stroke:var(--mph-ink);stroke-width:.2cqw;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0;animation:mph-draw 1.6s .5s cubic-bezier(.6,0,.2,1) both;}
.mph-h1:hover .mph-swash path{animation:mph-draw 1.1s cubic-bezier(.6,0,.2,1) both;}
.mph-l4{font-size:1.2em;letter-spacing:-.02em;margin-top:.04em;}
.mph-vtag{display:inline-flex;flex-direction:column;align-items:stretch;vertical-align:-.02em;margin:0 .1em 0 .06em;width:.2em;}
.mph-vtag span{display:block;background:var(--mph-ink);color:var(--mph-paper);writing-mode:vertical-rl;font-family:var(--mph-sans);font-size:.105em;font-weight:800;letter-spacing:.12em;padding:.55em 0;text-align:center;}
.mph-vtag i{display:block;height:.34em;background:repeating-linear-gradient(to bottom,var(--mph-ink) 0 .02em,transparent .02em .045em);}
.mph-bracket{position:relative;display:inline-block;padding:0 .08em;}
.mph-bracket svg{position:absolute;left:-.02em;right:-.02em;top:-.1em;bottom:-.12em;width:calc(100% + .04em);height:calc(100% + .22em);overflow:visible;}
.mph-bracket path{fill:none;stroke:var(--mph-ink);stroke-width:.62cqw;stroke-linecap:butt;transition:transform .45s cubic-bezier(.3,1.6,.5,1);}
.mph-bracket:hover .mph-arc-t{transform:translateY(-10px);}
.mph-bracket:hover .mph-arc-b{transform:translateY(10px);}
.mph-star{display:inline-block;font-size:.66em;vertical-align:.5em;margin-left:.02em;transition:transform .6s cubic-bezier(.3,1.6,.5,1);}
.mph-l4:hover .mph-star{transform:rotate(180deg) scale(1.2);}

.mph-pill{position:absolute;left:8.8%;top:76.5%;display:flex;align-items:stretch;font-size:1.6cqw;font-weight:800;line-height:1;cursor:default;user-select:none;z-index:5;}
.mph-pill-a{position:relative;z-index:1;background:#fff;color:var(--mph-ink);border:.16cqw solid var(--mph-ink);border-radius:999px;padding:.72em 1.25em;}
.mph-pill-b{display:inline-flex;align-items:center;gap:.5em;margin-left:-1.4em;padding:.72em 2.2em .72em 2.8em;background:var(--mph-accent);color:var(--mph-ink);border:.16cqw solid var(--mph-ink);border-radius:0 999px 999px 0;text-decoration:none;cursor:default;}
a.mph-pill-b{padding:.72em 3.4em .72em 3.1em;cursor:pointer;transition:background .25s,color .25s,padding .35s cubic-bezier(.3,1.4,.5,1);}
a.mph-pill-b em{font-style:normal;display:inline-block;width:0;overflow:hidden;opacity:0;transition:width .35s,opacity .25s;}
a.mph-pill-b:hover,a.mph-pill-b:focus-visible{background:var(--mph-ink);color:var(--mph-paper);padding-right:2.4em;outline:none;}
a.mph-pill-b:hover em,a.mph-pill-b:focus-visible em{width:1em;opacity:1;}

.mph-flower{position:absolute;left:35.4%;top:64%;width:7.4%;aspect-ratio:1;animation:mph-spin 22s linear infinite;cursor:grab;z-index:4;}
.mph-flower svg{display:block;width:100%;height:100%;overflow:visible;transition:transform .5s cubic-bezier(.3,1.8,.5,1);}
.mph-flower:hover svg{transform:scale(1.18) rotate(40deg);}
.mph-flower path{fill:#fff;stroke:var(--mph-ink);stroke-width:2.6;stroke-linejoin:round;}
.mph-curl{position:absolute;left:43.2%;top:52.5%;width:5.6%;aspect-ratio:1;overflow:visible;pointer-events:none;z-index:4;}
.mph-curl path{fill:none;stroke:var(--mph-ink);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;animation:mph-draw 1.4s 1s cubic-bezier(.6,0,.2,1) both;}

.mph-services{position:absolute;left:4.6%;bottom:4.6%;display:flex;gap:2.8cqw;max-width:58cqw;margin:0;padding:0;list-style:none;font-size:1.15cqw;font-weight:800;z-index:5;}
.mph-services li{position:relative;cursor:default;padding-bottom:.25em;}
.mph-services li::after{content:"";position:absolute;left:0;right:0;bottom:0;height:.18em;background:var(--mph-accent);transform:scaleX(0);transform-origin:left;transition:transform .35s cubic-bezier(.6,0,.2,1);}
.mph-services li:hover::after{transform:scaleX(1);}

.mph-socials{position:absolute;right:4.6%;bottom:4.6%;display:flex;align-items:center;gap:1.4cqw;margin:0;padding:0;list-style:none;z-index:5;}
.mph-socials a{display:flex;align-items:center;justify-content:center;width:2.6cqw;height:2.6cqw;border-radius:50%;border:.14cqw solid var(--mph-ink);color:var(--mph-ink);text-decoration:none;transition:background .25s,color .25s,border-color .25s,transform .25s;}
.mph-socials a:hover,.mph-socials a:focus-visible{background:var(--mph-accent);border-color:var(--mph-accent);color:#fff;transform:scale(1.12);outline:none;}
.mph-socials a svg{width:50%;height:50%;}

.mph-rule{position:absolute;width:0;border-left:.1cqw solid var(--mph-ink);}
.mph-rule::after{content:"";position:absolute;bottom:0;left:-.1cqw;width:1.1cqw;border-top:.1cqw solid var(--mph-ink);transform:rotate(28deg);transform-origin:left;}
.mph-rule-l{left:3.7%;top:23%;height:13%;}
.mph-rule-r{left:94.8%;top:66%;height:13%;}

/* ────────────────────────────────────────────────────────
   3D CHARACTER – 30–35% BIGGER ON RIGHT + SKY DROP ENTRANCE
   ──────────────────────────────────────────────────────── */

@keyframes mph-sky-drop {
  0% {
    transform: translateY(-170vh) rotate(-3.5deg);
    opacity: 0.9;
  }
  55% {
    transform: translateY(-60vh) rotate(-1.5deg);
    opacity: 1;
  }
  78% {
    transform: translateY(-12vh) rotate(0deg);
  }
  /* Impact touchdown at ~0.84s */
  84% {
    transform: translateY(0) scaleY(0.92) scaleX(1.05);
  }
  /* Natural upward physics rebound bounce */
  92% {
    transform: translateY(-26px) scaleY(1.025) scaleX(0.98);
  }
  /* Secondary settle */
  97% {
    transform: translateY(0) scaleY(0.985) scaleX(1.01);
  }
  100% {
    transform: translateY(0) scale(1);
  }
}

.mph-char-wrapper {
  position: absolute;
  right: 7%;
  bottom: 3.8%;
  width: clamp(170px, 21.5cqw, 260px);
  aspect-ratio: 600 / 1180;
  z-index: 25;
  pointer-events: auto;
  cursor: pointer;
  animation: mph-sky-drop 1.18s cubic-bezier(0.33, 0.05, 0.65, 0.95) 0.1s 1 forwards;
  will-change: transform;
}

/* Ground Contact Shadow Animation */
@keyframes mph-shadow-grow {
  0% {
    transform: scale(0.12);
    opacity: 0;
  }
  70% {
    transform: scale(0.55);
    opacity: 0.05;
  }
  84% {
    transform: scale(1.18);
    opacity: 0.22;
  }
  92% {
    transform: scale(0.88);
    opacity: 0.11;
  }
  100% {
    transform: scale(1);
    opacity: 0.14;
  }
}
.mph-ground-shadow {
  transform-origin: 300px 1154px;
  animation: mph-shadow-grow 1.18s cubic-bezier(0.33, 0.05, 0.65, 0.95) 0.1s 1 forwards;
}

/* Landing Dust & Impact Wave Effect */
@keyframes mph-impact-wave {
  0% {
    transform: scale(0.2);
    opacity: 0.85;
    stroke-width: 8;
  }
  50% {
    opacity: 0.55;
    stroke-width: 4;
  }
  100% {
    transform: scale(1.65);
    opacity: 0;
    stroke-width: 1;
  }
}
.mph-impact-group {
  transform-origin: 300px 1154px;
  opacity: 0;
}
.mph-impact-group[data-active="true"] {
  opacity: 1;
}
.mph-impact-group[data-active="true"] .mph-impact-ring-1 {
  transform-box: fill-box;
  transform-origin: center;
  animation: mph-impact-wave 0.7s ease-out 0.95s 1 forwards;
}
.mph-impact-group[data-active="true"] .mph-impact-ring-2 {
  transform-box: fill-box;
  transform-origin: center;
  animation: mph-impact-wave 0.85s ease-out 1.02s 1 forwards;
}

/* Character Interactive Trigger */
.mph-char-interactive {
  pointer-events: auto;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.mph-char-interactive:focus-visible {
  outline: 2px dashed var(--mph-accent);
  outline-offset: 4px;
}
.mph-tagwig {
  transform-box: fill-box;
  transform-origin: 50% 0;
}
.mph-happy .mph-tagwig {
  animation: mph-wiggle 0.9s cubic-bezier(0.3, 1.6, 0.5, 1);
}

/* Waving Greeting Hand Animation */
@keyframes mph-resting-wave {
  0% { opacity: 1; }
  10% { opacity: 0; }
  88% { opacity: 0; }
  100% { opacity: 1; }
}
.mph-arm-resting[data-waving="true"] {
  animation: mph-resting-wave 2.6s ease-in-out forwards;
}

@keyframes mph-waving-sequence {
  0% {
    opacity: 0;
    transform: translateY(35px) scale(0.9);
  }
  12% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  86% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translateY(30px) scale(0.92);
  }
}
.mph-arm-waving {
  opacity: 0;
}
.mph-arm-waving[data-waving="true"] {
  animation: mph-waving-sequence 2.6s cubic-bezier(0.2, 0.9, 0.3, 1) forwards;
}

@keyframes mph-wave-palm-wiggle {
  0%, 100% { transform: rotate(0deg); }
  15% { transform: rotate(-24deg); }
  35% { transform: rotate(18deg); }
  55% { transform: rotate(-22deg); }
  75% { transform: rotate(16deg); }
  90% { transform: rotate(-6deg); }
}
.mph-wave-palm {
  transform-box: fill-box;
  transform-origin: 50% 88%;
}
.mph-arm-waving[data-waving="true"] .mph-wave-palm {
  animation: mph-wave-palm-wiggle 1.9s ease-in-out 0.25s 1;
}

/* Speech Bubble – "Hi , I'm Priyash 👋" */
.mph-char-bubble {
  position: absolute;
  top: 10%;
  right: 86%;
  background: #ffffff;
  color: #111111;
  border: 0.16cqw solid #111111;
  border-radius: 1.4em 1.4em 0.2em 1.4em;
  padding: 0.65em 1.15em;
  font-family: var(--mph-sans);
  font-size: 1.1cqw;
  font-weight: 800;
  line-height: 1.25;
  white-space: nowrap;
  box-shadow: 0.35cqw 0.35cqw 0 var(--mph-accent), 0 10px 28px rgba(0,0,0,0.12);
  pointer-events: auto;
  cursor: pointer;
  opacity: 0;
  transform: scale(0.7) translateY(14px);
  transition: transform 0.45s cubic-bezier(0.3, 1.6, 0.5, 1), opacity 0.3s ease;
  z-index: 30;
}
.mph-char-bubble[data-show="true"] {
  opacity: 1;
  transform: scale(1) translateY(0);
}
.mph-char-bubble::after {
  content: "";
  position: absolute;
  top: 45%;
  right: -0.5cqw;
  width: 0.85cqw;
  height: 0.85cqw;
  background: #ffffff;
  border-top: 0.16cqw solid #111111;
  border-right: 0.16cqw solid #111111;
  transform: rotate(45deg);
}
.mph-char-bubble .mph-wave-emoji {
  display: inline-block;
  animation: mph-emoji-wave 1.1s ease-in-out 1.5s 2;
  transform-origin: 70% 70%;
}
@keyframes mph-emoji-wave {
  0%, 100% { transform: rotate(0deg); }
  10% { transform: rotate(14deg); }
  20% { transform: rotate(-8deg); }
  30% { transform: rotate(14deg); }
  40% { transform: rotate(-4deg); }
  50% { transform: rotate(10deg); }
  60% { transform: rotate(0deg); }
}

@keyframes mph-draw{from{stroke-dashoffset:1;}to{stroke-dashoffset:0;}}
@keyframes mph-spin{to{transform:rotate(360deg);}}
@keyframes mph-wiggle{0%{transform:rotate(0);}25%{transform:rotate(-14deg);}55%{transform:rotate(9deg);}80%{transform:rotate(-4deg);}100%{transform:rotate(0);}}

@container mph (orientation: portrait){
.mph-stage{top:0;transform:translateX(-50%);width:min(100cqw,56.25cqh);height:100cqh;aspect-ratio:auto;}
.mph-top{top:5cqw;left:6%;right:6%;grid-template-columns:auto 1fr auto;font-size:2.5cqw;}
.mph-tagline,.mph-brace{display:none;}
.mph-reel{grid-column:3;}
.mph-h1{left:7%;top:17cqw;font-size:10cqw;}
.mph-line-1{font-size:8.8cqw;}
.mph-line-main{font-size:7.2cqw;flex-wrap:wrap;row-gap:.16em;column-gap:.28em;max-width:90cqw;}
.mph-line-main .mph-l4{font-size:1em;}
.mph-badge{left:calc(100% + .35em);top:.1em;font-size:.22em;}
.mph-intro{left:7%;top:63.5cqw;max-width:70cqw;font-size:2.4cqw;line-height:1.45;z-index:5;}
.mph-pill{left:7%;top:74cqw;font-size:3.3cqw;z-index:5;}
.mph-flower{left:auto;right:6%;top:66cqw;width:13%;}
.mph-curl{left:auto;right:4%;top:44cqw;width:11%;}
.mph-services{left:7%;right:7%;bottom:auto;top:84cqw;flex-wrap:wrap;gap:1.6cqw 5cqw;font-size:3cqw;}
.mph-socials{right:7%;bottom:auto;top:92cqw;gap:3cqw;}
.mph-socials a{width:6cqw;height:6cqw;border-width:.3cqw;}
.mph-rule-l{left:3%;top:22cqw;height:12cqw;}
.mph-rule-r{left:95%;top:auto;bottom:40cqw;height:12cqw;}
.mph-char-wrapper {
  right: 5%;
  bottom: 2%;
  width: clamp(120px, 28cqw, 165px);
}
.mph-char-bubble {
  font-size: 2.7cqw;
  right: 78%;
  top: 5%;
  padding: 0.6em 1em;
}
}

@media (max-width: 1024px) {
  .mph-line-main {
    font-size: clamp(2.2rem, 5cqw, 5.2cqw);
    gap: .24em;
  }
}
@media (max-width: 768px) {
  .mph-line-main {
    flex-wrap: wrap;
    row-gap: .18em;
    column-gap: .26em;
  }
}

@media (prefers-reduced-motion: reduce){
.mph-root *,.mph-root *::after{animation:none!important;transition:none!important;}
.mph-char-wrapper {
  animation: none !important;
  transform: none !important;
}
.mph-ground-shadow {
  animation: none !important;
  transform: none !important;
  opacity: 0.14 !important;
}
.mph-char-bubble[data-show="true"] {
  animation: none !important;
  transform: none !important;
  opacity: 1 !important;
}
.mph-arm-resting {
  opacity: 1 !important;
  animation: none !important;
}
.mph-arm-waving {
  display: none !important;
}
.mph-impact-group {
  display: none !important;
}
}
`

/* ------------------------------------------------------------- component */

type Layers = Partial<
  Record<
    | "body" | "head" | "earL" | "earR" | "beanie" | "tag" | "blush"
    | "face" | "nose" | "eyes" | "brows",
    SVGGElement | null
  >
>

const DEFAULT_SERVICES = ["Software Development", "AI / ML", "DSA & Algorithms", "Problem Solving"]
const DEFAULT_GREETINGS = [
  "Hi , I'm Priyash 👋",
  "Welcome to my Portfolio!",
  "I love building things with code!",
  "AI + Software Dev = My vibe 🤖",
  "DSA nerd reporting for duty 🧠",
  "Let's build something awesome!",
  "Okay, you can stop clicking me :)",
]

export default function MascotPortfolioHero({
  height = "100svh",
  minHeight = "440px",
  index = "01/01",
  discipline = "IT · Software Dev",
  tagline = "Code · Build · Solve",
  collection = ["Selected", "Works"],
  reel = ["Portfolio @ 2026", "IT · AI/ML"],
  year = "2026",
  initials = "PP",
  badge = "Hire me",
  badgeHref,
  line2 = "Priyash",
  line3 = "Pagare",
  word = "Dev",
  verticalTag = "Code",
  bracketed = "S",
  intro,
  seekingLabel = "Open to*",
  seeking = "Software Dev / AI roles",
  href,
  services = DEFAULT_SERVICES,
  showCharacter = false,
  greetings = DEFAULT_GREETINGS,
  skin = "#f7cfb0",
  beanie = "#1d1d1f",
  shirt = "#18181a",
  tag = "#b98158",
  accent = "#5fb57a",
  paper = "#ebebea",
  ink = "#111111",
  className,
}: MascotPortfolioHeroProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const charWrapRef = React.useRef<HTMLDivElement>(null)
  const isNavigatingRef = React.useRef(false)

  // Character animation states
  const [hasLanded, setHasLanded] = React.useState(false)
  const [showGreeting, setShowGreeting] = React.useState(false)
  const [isWaving, setIsWaving] = React.useState(false)
  const [happy, setHappy] = React.useState(false)
  const [greetingIdx, setGreetingIdx] = React.useState(0)

  const uid = React.useId().replace(/:/g, "")
  const id = (name: string) => `mph-${name}-${uid}`
  const u = (name: string) => `url(#${id(name)})`

  const layers = React.useRef<Layers>({})
  const setLayer = (k: keyof Layers) => (el: SVGGElement | null) => {
    layers.current[k] = el
  }

  // Entrance timing sequence:
  // 0.0s - 0.95s: Sky drop freefall
  // 0.95s - 1.18s: Landing impact & bounce
  // 1.25s: Settle completed, cursor tracking starts
  // 1.35s: Greeting speech bubble pops in + waving arm animation starts: "Hi! Welcome to my Portfolio 👋"
  // 3.95s: Waving arm lowers smoothly to resting position
  React.useEffect(() => {
    if (!showCharacter) return

    const settleTimer = setTimeout(() => {
      setHasLanded(true)
    }, 1180)

    const greetingTimer = setTimeout(() => {
      setShowGreeting(true)
      setIsWaving(true)
    }, 1350)

    const waveEndTimer = setTimeout(() => {
      setIsWaving(false)
    }, 3950)

    return () => {
      clearTimeout(settleTimer)
      clearTimeout(greetingTimer)
      clearTimeout(waveEndTimer)
    }
  }, [showCharacter])

  // Mouse Click Navigation: Clicking the empty landing-page background or character
  // smoothly navigates to the About Me section (#about).
  // Clicking buttons or navigation links does not trigger this navigation.
  const handleLandingClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null
    if (target && target.closest("a, button, [role='button']:not(.mph-char-interactive), input, textarea")) {
      return
    }

    if (isNavigatingRef.current) return
    isNavigatingRef.current = true

    // Wiggle tag for responsive tactile feedback
    setHappy(true)
    setTimeout(() => setHappy(false), 900)

    const aboutSection = document.getElementById("about")
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" })
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
    }

    setTimeout(() => {
      isNavigatingRef.current = false
    }, 1200)
  }

  // Interactive tap / click on character
  const handleMascotClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setHappy(true)
    setShowGreeting(true)
    setGreetingIdx((prev) => (prev + 1) % greetings.length)
    setTimeout(() => setHappy(false), 1400)

    // Smoothly scroll down to About section
    if (!isNavigatingRef.current) {
      isNavigatingRef.current = true
      const aboutSection = document.getElementById("about")
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: "smooth" })
      }
      setTimeout(() => {
        isNavigatingRef.current = false
      }, 1200)
    }
  }

  // Full cursor gaze tracking & blinking (active after landing)
  React.useEffect(() => {
    if (!showCharacter) return
    const wrap = charWrapRef.current
    if (!wrap) return

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    let still = mq.matches
    const onMq = () => { still = mq.matches }
    mq.addEventListener("change", onMq)

    let px = 0
    let py = 0
    let lastMove = -1e9
    let gx = 0
    let gy = 0
    let near = 0
    let prev = performance.now()
    let nextBlink = prev + 1800
    let blinkAt = -1e9
    let raf = 0

    const onMove = (e: MouseEvent | PointerEvent) => {
      px = e.clientX
      py = e.clientY
      lastMove = performance.now()
    }
    const onLeave = () => { lastMove = -1e9 }

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    window.addEventListener("blur", onLeave)

    const tr = (dx: number, dy: number) => `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`
    const L = layers.current

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - prev) / 1000)
      prev = now

      const r = wrap.getBoundingClientRect()
      const cx = r.left + r.width * 0.5
      const cy = r.top + r.height * 0.35
      let tx = 0
      let ty = 0
      let tn = 0
      const idle = now - lastMove > 3500

      if (!idle) {
        const reach = Math.max(window.innerWidth, window.innerHeight)
        ;[tx, ty] = aim(px, py, cx, cy, reach * 0.35, reach * 0.3)
        const dist = Math.hypot(px - cx, py - cy)
        tn = Math.max(0, 1 - dist / (r.width * 0.6))
      } else if (!still) {
        const t = now / 1000
        tx = Math.sin(t * 0.45) * 0.45 + Math.sin(t * 1.1) * 0.1
        ty = Math.sin(t * 0.31 + 1) * 0.2
      }

      const rate = still ? 30 : 7
      gx = approach(gx, tx, dt, rate)
      gy = approach(gy, ty, dt, rate)
      near = approach(near, tn, dt, 8)
      const p = pose(gx, gy, near)
      const breathe = still ? 0 : Math.sin(now / 620) * 1.5

      if (!still && now > nextBlink) {
        blinkAt = now
        nextBlink = now + (Math.random() < 0.2 ? 260 : 2200 + Math.random() * 3200)
      }
      const open = still ? 1 : blink((now - blinkAt) / 1000)

      L.body?.setAttribute("transform", tr(p.body.dx, p.body.dy + breathe * 0.4))
      L.head?.setAttribute(
        "transform",
        tr(p.head.dx, p.head.dy + breathe) + " rotate(" + p.head.rot.toFixed(2) + " 300 560)",
      )
      L.earL?.setAttribute("transform", tr(p.ears.dx, p.ears.dy) + " translate(138 380) scale(" + p.ears.lead.toFixed(3) + " 1) translate(-138 -380)")
      L.earR?.setAttribute("transform", tr(p.ears.dx, p.ears.dy) + " translate(462 380) scale(" + p.ears.trail.toFixed(3) + " 1) translate(-462 -380)")
      L.beanie?.setAttribute("transform", tr(p.beanie.dx, p.beanie.dy))
      L.tag?.setAttribute("transform", tr(p.tag.dx, p.tag.dy))
      L.blush?.setAttribute("transform", tr(p.blush.dx, p.blush.dy))
      L.face?.setAttribute("transform", tr(p.face.dx, p.face.dy))
      L.nose?.setAttribute("transform", tr(p.nose.dx, p.nose.dy))
      L.brows?.setAttribute("transform", tr(p.brows.dx, p.brows.dy))
      L.eyes?.setAttribute(
        "transform",
        tr(p.eyes.dx, p.eyes.dy) +
          " translate(300 350) scale(" + p.eyes.scale.toFixed(3) + " " + (p.eyes.scale * open).toFixed(3) + ") translate(-300 -350)",
      )
    }

    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      mq.removeEventListener("change", onMq)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("blur", onLeave)
    }
  }, [])

  const chars = (s: string) =>
    Array.from(s).map((c, i) => (
      <span key={i} className="mph-ch">
        {c === " " ? "\u00a0" : c}
      </span>
    ))

  const l3 = Array.from(line3)
  const l3Head = l3.slice(0, -1).join("")
  const l3Tail = l3[l3.length - 1] ?? ""

  const vars = {
    "--mph-accent": accent,
    "--mph-paper": paper,
    "--mph-ink": ink,
    "--mph-sans": SANS_STACK,
    "--mph-display": DISPLAY_STACK,
    height,
    minHeight,
  } as React.CSSProperties

  const pillInner = (
    <>
      {seeking}
      <em aria-hidden="true">→</em>
    </>
  )

  const currentGreeting = greetings[greetingIdx] || "Hi! Welcome to my Portfolio 👋"

  return (
    <div
      ref={rootRef}
      className={"mph-root" + (className ? " " + className : "")}
      style={vars}
    >
      <style>{CSS}</style>

      {/* ── Room Perspective Background Grid ── */}
      <svg className="mph-room" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.13">
          {ROOM.back.map((s, i) => (
            <line key={"b" + i} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} />
          ))}
          {ROOM.rays.map((s, i) => (
            <line key={"r" + i} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} />
          ))}
          {ROOM.depth.map((d, i) => (
            <path key={"d" + i} d={d} />
          ))}
        </g>
      </svg>

      <div className="mph-stage">
        {/* Top bar */}
        <header className="mph-top">
          <span className="mph-index">
            <b>{index}</b>
            {discipline}
          </span>
          <span className="mph-tagline">{tagline}</span>
          <span className="mph-brace">
            {"{"}
            {collection[0]}/{collection[1]}
            {"}"}
          </span>
          <span className="mph-reel">
            <i aria-hidden="true" />
            <span>
              {reel[0]}
              <br />
              {reel[1]}
            </span>
          </span>
        </header>

        <span className="mph-rule mph-rule-l" aria-hidden="true" />
        <span className="mph-rule mph-rule-r" aria-hidden="true" />

        {/* Headline */}
        <h1 className="mph-h1" aria-label={[year, initials, line2, line3, word + bracketed].join(" ")}>
          <span className="mph-line mph-line-1" aria-hidden="true">
            {chars(year)}
            <svg className="mph-arrow" viewBox="0 0 100 100">
              <path d="M14 14 L84 84 M84 30 V84 H30" />
            </svg>
            {chars(initials)}
            {badgeHref ? (
              <a href={badgeHref} className="mph-badge" aria-label={badge}>
                {badge}
                <sup>@</sup>
              </a>
            ) : (
              <span className="mph-badge">
                {badge}
                <sup>@</sup>
              </span>
            )}
          </span>
          {/* PRIYASH PAGARE DEV'S - Arranged horizontally on a single line */}
          <span className="mph-line mph-line-main" aria-hidden="true">
            <span className="mph-word">{chars(line2)}</span>
            <span className="mph-word">
              {chars(l3Head)}
              <span className="mph-swash">
                <span className="mph-ch">{l3Tail}</span>
                <svg viewBox="0 0 255 72" preserveAspectRatio="none">
                  <path
                    pathLength={1}
                    d="M6 44 C40 18 150 4 222 14 C262 20 258 48 214 58 C150 72 60 70 30 60 C10 53 20 40 60 34"
                  />
                </svg>
              </span>
            </span>
            <span className="mph-word mph-l4">
              {chars(word)}
              <span className="mph-vtag">
                <span>{verticalTag}</span>
                <i />
              </span>
              <span className="mph-bracket">
                <svg viewBox="0 0 100 120" preserveAspectRatio="none">
                  <path className="mph-arc-t" vectorEffect="non-scaling-stroke" d="M4 16 Q50 -8 96 16" />
                  <path className="mph-arc-b" vectorEffect="non-scaling-stroke" d="M4 104 Q50 128 96 104" />
                </svg>
                {bracketed}
              </span>
              <span className="mph-star">*</span>
            </span>
          </span>
        </h1>

        {intro && (
          <p className="mph-intro">
            {intro}
          </p>
        )}

        <svg className="mph-curl" viewBox="0 0 100 100" aria-hidden="true">
          <path
            pathLength={1}
            d="M92 8 C70 6 52 22 58 40 C63 56 84 52 80 36 C76 22 50 30 40 48 C32 62 26 74 16 84 M14 66 L14 86 L34 86"
          />
        </svg>

        <div className="mph-pill" role="status" aria-label={`${seekingLabel} ${seeking}`}>
          <span className="mph-pill-a">{seekingLabel}</span>
          {href ? (
            <a className="mph-pill-b" href={href}>
              {pillInner}
            </a>
          ) : (
            <span className="mph-pill-b">
              {seeking}
            </span>
          )}
        </div>

        <div className="mph-flower" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <path d={FLOWER} />
            <circle cx="60" cy="60" r="4" fill="none" stroke={ink} strokeWidth="2" />
          </svg>
        </div>

        {/* ── 3D Character Container (Falling from Sky, Landing on Right) ── */}
        {showCharacter && (
          <div ref={charWrapRef} className="mph-char-wrapper" aria-label="Developer Mascot">
            {/* Animated Greeting Speech Bubble: "Hi , I'm Priyash 👋" */}
            <div
              className="mph-char-bubble"
              data-show={showGreeting ? "true" : "false"}
              role="status"
              aria-live="polite"
              onClick={handleMascotClick}
            >
              {currentGreeting.includes("👋") ? (
                <>
                  {currentGreeting.replace("👋", "").trim()} <span className="mph-wave-emoji">👋</span>
                </>
              ) : (
                currentGreeting
              )}
            </div>

          {/* Complete 3D Character SVG (30–35% Larger) */}
          <svg
            viewBox={`0 0 ${CW} ${CH}`}
            className={happy ? "mph-happy" : ""}
            style={{ display: "block", width: "100%", height: "100%", overflow: "visible" }}
            aria-hidden="true"
          >
            <defs>
              <radialGradient id={id("shade")} cx="46%" cy="40%" r="62%">
                <stop offset="0.55" stopColor="#7a2e14" stopOpacity="0" />
                <stop offset="1" stopColor="#7a2e14" stopOpacity="0.34" />
              </radialGradient>
              <radialGradient id={id("hi")} cx="36%" cy="30%" r="42%">
                <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={id("blush")}>
                <stop offset="0" stopColor="#ff6f6f" stopOpacity="0.55" />
                <stop offset="1" stopColor="#ff6f6f" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={id("knit")} cx="38%" cy="22%" r="80%">
                <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
                <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
                <stop offset="1" stopColor="#000" stopOpacity="0.35" />
              </radialGradient>
              <radialGradient id={id("eye")} cx="40%" cy="35%" r="70%">
                <stop offset="0" stopColor="#3a3a3c" />
                <stop offset="1" stopColor="#050505" />
              </radialGradient>
              <radialGradient id={id("nose")} cx="42%" cy="36%" r="66%">
                <stop offset="0" stopColor="#ff9c82" stopOpacity="0.18" />
                <stop offset="1" stopColor="#b8583a" stopOpacity="0.42" />
              </radialGradient>
              <linearGradient id={id("neck")} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#6b2a14" stopOpacity="0.45" />
                <stop offset="0.5" stopColor="#6b2a14" stopOpacity="0.08" />
              </linearGradient>
              <linearGradient id={id("cloth")} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.1" />
                <stop offset="1" stopColor="#000" stopOpacity="0.3" />
              </linearGradient>
              <filter id={id("fuzz")} x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <clipPath id={id("mouth")}>
                <path d="M218 440 Q300 458 382 440 Q376 524 300 530 Q224 524 218 440 Z" />
              </clipPath>
              <clipPath id={id("cuff")}>
                <path d="M114 262 Q300 222 486 262 L490 322 Q300 286 110 322 Z" />
              </clipPath>
            </defs>

            {/* ── Landing Impact Shockwave & Dust ── */}
            <g className="mph-impact-group" data-active="true">
              <ellipse
                className="mph-impact-ring-1"
                cx="300"
                cy="1154"
                rx="140"
                ry="18"
                fill="none"
                stroke={accent}
                strokeWidth="4"
              />
              <ellipse
                className="mph-impact-ring-2"
                cx="300"
                cy="1154"
                rx="200"
                ry="22"
                fill="none"
                stroke="#111111"
                strokeWidth="3"
                opacity="0.4"
              />
              {/* Subtle dust particles on impact */}
              <circle cx="160" cy="1146" r="4" fill="#111111" opacity="0.3" />
              <circle cx="210" cy="1158" r="3" fill={accent} opacity="0.5" />
              <circle cx="390" cy="1158" r="3" fill={accent} opacity="0.5" />
              <circle cx="440" cy="1146" r="4" fill="#111111" opacity="0.3" />
            </g>

            {/* Ground Contact Shadows (scale with falling descent) */}
            <g className="mph-ground-shadow">
              <ellipse cx="300" cy="1154" rx="220" ry="16" fill="#000" opacity="0.09" />
              <ellipse cx="218" cy="1148" rx="68" ry="11" fill="#000" opacity="0.14" />
              <ellipse cx="382" cy="1148" rx="68" ry="11" fill="#000" opacity="0.14" />
            </g>

            {/* Interactive Character Trigger */}
            <g
              className="mph-char-interactive"
              onClick={handleMascotClick}
              role="button"
              tabIndex={0}
              aria-label="Click developer character to navigate to About Me"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  handleMascotClick(e as unknown as React.MouseEvent)
                }
              }}
            >
              {/* Pants / Legs */}
              <g id={id("legs")}>
                <path
                  d="M176 856 C164 920 160 990 178 1072 L266 1072 C256 990 270 920 286 856 Z"
                  fill="#1c1c20"
                />
                <path
                  d="M176 856 C164 920 160 990 178 1072 L266 1072 C256 990 270 920 286 856 Z"
                  fill={u("cloth")}
                />
                <path
                  d="M314 856 C330 920 344 990 334 1072 L422 1072 C440 990 436 920 424 856 Z"
                  fill="#1c1c20"
                />
                <path
                  d="M314 856 C330 920 344 990 334 1072 L422 1072 C440 990 436 920 424 856 Z"
                  fill={u("cloth")}
                />

                {/* Creases */}
                <path d="M182 966 Q220 974 256 964" fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M344 964 Q380 974 418 966" fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />

                {/* Ankle Cuffs */}
                <rect x="176" y="1062" width="90" height="13" rx="4" fill="#141416" stroke="#000" strokeOpacity="0.35" strokeWidth="1.5" />
                <rect x="332" y="1062" width="90" height="13" rx="4" fill="#141416" stroke="#000" strokeOpacity="0.35" strokeWidth="1.5" />

                {/* Left Sneaker */}
                <g id={id("shoeL")}>
                  <path d="M164 1128 C164 1118 176 1112 218 1112 C260 1112 278 1118 278 1128 L278 1144 C278 1149 268 1151 218 1151 C168 1151 164 1149 164 1144 Z" fill="#ffffff" stroke="#d5d5d3" strokeWidth="2" />
                  <line x1="166" y1="1135" x2="276" y2="1135" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M174 1072 L266 1072 L274 1112 C274 1124 260 1128 218 1128 C176 1128 166 1124 166 1112 Z" fill="#18181a" stroke="#000" strokeOpacity="0.4" strokeWidth="2" />
                  <ellipse cx="218" cy="1118" rx="36" ry="11" fill="#ffffff" opacity="0.95" />
                  <path d="M198 1083 Q218 1086 238 1083 M196 1093 Q218 1096 240 1093 M194 1103 Q218 1106 242 1103" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                </g>

                {/* Right Sneaker */}
                <g id={id("shoeR")}>
                  <path d="M322 1128 C322 1118 334 1112 382 1112 C424 1112 436 1118 436 1128 L436 1144 C436 1149 426 1151 382 1151 C338 1151 322 1149 322 1144 Z" fill="#ffffff" stroke="#d5d5d3" strokeWidth="2" />
                  <line x1="324" y1="1135" x2="434" y2="1135" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M334 1072 L426 1072 L434 1112 C434 1124 424 1128 382 1128 C340 1128 326 1124 326 1112 Z" fill="#18181a" stroke="#000" strokeOpacity="0.4" strokeWidth="2" />
                  <ellipse cx="382" cy="1118" rx="36" ry="11" fill="#ffffff" opacity="0.95" />
                  <path d="M362 1083 Q382 1086 402 1083 M360 1093 Q382 1096 404 1093 M358 1103 Q382 1106 406 1103" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                </g>
              </g>

              {/* Upper Body & Jacket */}
              <g ref={setLayer("body")}>
                <path
                  d="M62 600 C44 656 46 724 68 810 L128 832 L168 848 L432 848 L472 832 L532 810 C554 724 556 656 538 600 C506 586 430 584 394 584 L206 584 C170 584 94 586 62 600 Z"
                  fill={shirt}
                />
                <path
                  d="M62 600 C44 656 46 724 68 810 L128 832 L168 848 L432 848 L472 832 L532 810 C554 724 556 656 538 600 C506 586 430 584 394 584 L206 584 C170 584 94 586 62 600 Z"
                  fill={u("cloth")}
                />

                {/* Neck */}
                <path d="M246 500 L354 500 L360 600 Q300 624 240 600 Z" fill={skin} />
                <path d="M246 500 L354 500 L360 600 Q300 624 240 600 Z" fill={u("neck")} />

                {/* Lapels */}
                <path d="M236 566 Q262 604 300 628 L250 668 Q214 628 194 594 Z" fill={shirt} />
                <path d="M364 566 Q338 604 300 628 L350 668 Q386 628 406 594 Z" fill={shirt} />
                <path
                  d="M236 566 Q262 604 300 628 L250 668 Q214 628 194 594 Z M364 566 Q338 604 300 628 L350 668 Q386 628 406 594 Z"
                  fill="#fff"
                  opacity="0.07"
                  stroke="#000"
                  strokeOpacity="0.4"
                  strokeWidth="2"
                />

                {/* Zipper / Buttons */}
                <rect x="288" y="628" width="24" height="216" fill="#fff" opacity="0.05" stroke="#000" strokeOpacity="0.35" strokeWidth="2" />
                <circle cx="300" cy="656" r="6" fill="#2a2a2c" stroke="#000" strokeOpacity="0.5" />
                <circle cx="300" cy="700" r="6" fill="#2a2a2c" stroke="#000" strokeOpacity="0.5" />
                <circle cx="300" cy="744" r="6" fill="#2a2a2c" stroke="#000" strokeOpacity="0.5" />
                <circle cx="300" cy="788" r="6" fill="#2a2a2c" stroke="#000" strokeOpacity="0.5" />

                {/* Pockets */}
                <path d="M136 754 L204 766" stroke="#000" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
                <path d="M464 754 L396 766" stroke="#000" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />

                {/* Left Hand (resting normally) */}
                <rect x="64" y="800" width="34" height="14" rx="4" transform="rotate(-15 81 807)" fill="#141416" />
                <ellipse cx="78" cy="828" rx="16" ry="18" fill={skin} />
                <ellipse cx="78" cy="828" rx="16" ry="18" fill={u("shade")} />

                {/* Right Arm: Resting Hand */}
                <g className="mph-arm-resting" data-waving={isWaving ? "true" : "false"}>
                  <rect x="502" y="800" width="34" height="14" rx="4" transform="rotate(15 519 807)" fill="#141416" />
                  <ellipse cx="522" cy="828" rx="16" ry="18" fill={skin} />
                  <ellipse cx="522" cy="828" rx="16" ry="18" fill={u("shade")} />
                </g>

                {/* Right Arm: Raised Waving Greeting */}
                <g className="mph-arm-waving" data-waving={isWaving ? "true" : "false"}>
                  {/* Raised Forearm Sleeve */}
                  <path d="M472 730 L522 710 L546 620 L504 612 Z" fill={shirt} />
                  <path d="M472 730 L522 710 L546 620 L504 612 Z" fill={u("cloth")} />
                  {/* Raised Sleeve Cuff */}
                  <rect x="502" y="604" width="38" height="15" rx="4" transform="rotate(-12 521 611)" fill="#141416" />
                  {/* Waving Palm & Fingers */}
                  <g className="mph-wave-palm">
                    <ellipse cx="524" cy="578" rx="19" ry="22" fill={skin} />
                    <ellipse cx="524" cy="578" rx="19" ry="22" fill={u("shade")} />
                    {/* Thumb */}
                    <path d="M504 576 Q496 564 502 554 Q512 550 514 562 Z" fill={skin} />
                    {/* Fingers */}
                    <rect x="510" y="542" width="7" height="20" rx="3.5" fill={skin} transform="rotate(-6 513 552)" />
                    <rect x="519" y="538" width="7" height="22" rx="3.5" fill={skin} />
                    <rect x="528" y="540" width="7" height="21" rx="3.5" fill={skin} transform="rotate(5 531 550)" />
                    <rect x="536" y="545" width="6.5" height="17" rx="3.2" fill={skin} transform="rotate(12 539 553)" />
                  </g>
                </g>

                {/* Belt */}
                <rect x="168" y="844" width="264" height="14" rx="3" fill="#141416" stroke="#000" strokeOpacity="0.4" strokeWidth="1.5" />
                <rect x="286" y="841" width="28" height="20" rx="4" fill="none" stroke="#d5d5d8" strokeWidth="3" />
                <line x1="300" y1="843" x2="300" y2="859" stroke="#d5d5d8" strokeWidth="2.5" />
              </g>

              {/* Head, Face & Beanie */}
              <g ref={setLayer("head")}>
                {/* Ears */}
                <g ref={setLayer("earL")}>
                  <ellipse cx="138" cy="380" rx="46" ry="60" fill={skin} />
                  <ellipse cx="138" cy="380" rx="46" ry="60" fill={u("shade")} />
                  <path d="M150 348 Q118 360 124 392 Q130 416 150 414" fill="none" stroke="#a24c2e" strokeOpacity="0.35" strokeWidth="7" strokeLinecap="round" />
                  <ellipse cx="136" cy="392" rx="24" ry="22" fill={u("blush")} />
                </g>
                <g ref={setLayer("earR")}>
                  <ellipse cx="462" cy="380" rx="46" ry="60" fill={skin} />
                  <ellipse cx="462" cy="380" rx="46" ry="60" fill={u("shade")} />
                  <path d="M450 348 Q482 360 476 392 Q470 416 450 414" fill="none" stroke="#a24c2e" strokeOpacity="0.35" strokeWidth="7" strokeLinecap="round" />
                  <ellipse cx="464" cy="392" rx="24" ry="22" fill={u("blush")} />
                </g>

                {/* Face base */}
                <path d="M300 150 C402 150 470 226 470 348 C470 472 396 562 300 562 C204 562 130 472 130 348 C130 226 198 150 300 150 Z" fill={skin} />
                <path d="M300 150 C402 150 470 226 470 348 C470 472 396 562 300 562 C204 562 130 472 130 348 C130 226 198 150 300 150 Z" fill={u("shade")} />
                <path d="M300 150 C402 150 470 226 470 348 C470 472 396 562 300 562 C204 562 130 472 130 348 C130 226 198 150 300 150 Z" fill={u("hi")} />

                {/* Blush */}
                <g ref={setLayer("blush")}>
                  <ellipse cx="190" cy="430" rx={happy ? 50 : 44} ry={happy ? 34 : 30} fill={u("blush")} />
                  <ellipse cx="410" cy="430" rx={happy ? 50 : 44} ry={happy ? 34 : 30} fill={u("blush")} />
                </g>

                <g ref={setLayer("face")}>
                  {/* Eyebrows */}
                  <g ref={setLayer("brows")}>
                    <path d={happy ? "M198 292 Q230 270 264 286" : "M198 300 Q230 282 264 294"} fill="none" stroke="#3b2518" strokeWidth="22" strokeLinecap="round" />
                    <path d={happy ? "M336 286 Q370 270 402 292" : "M336 294 Q370 282 402 300"} fill="none" stroke="#3b2518" strokeWidth="22" strokeLinecap="round" />
                  </g>

                  {/* Eyes */}
                  <g ref={setLayer("eyes")}>
                    {happy ? (
                      <>
                        <path d="M214 356 Q240 324 266 356" fill="none" stroke="#111" strokeWidth="13" strokeLinecap="round" />
                        <path d="M334 356 Q360 324 386 356" fill="none" stroke="#111" strokeWidth="13" strokeLinecap="round" />
                      </>
                    ) : (
                      <>
                        <ellipse cx="240" cy="350" rx="25" ry="31" fill={u("eye")} />
                        <circle cx="231" cy="336" r="8.5" fill="#fff" />
                        <circle cx="250" cy="361" r="3.5" fill="#fff" opacity="0.8" />
                        <ellipse cx="360" cy="350" rx="25" ry="31" fill={u("eye")} />
                        <circle cx="351" cy="336" r="8.5" fill="#fff" />
                        <circle cx="370" cy="361" r="3.5" fill="#fff" opacity="0.8" />
                      </>
                    )}
                  </g>

                  {/* Cheek star */}
                  <path d="M420 382 L423.5 391 L433 391.5 L425.6 397.5 L428.2 406.8 L420 401.5 L411.8 406.8 L414.4 397.5 L407 391.5 L416.5 391 Z" fill="#2a1a14" />

                  {/* Mouth */}
                  <g transform={happy ? "translate(300 440) scale(1.06 1.12) translate(-300 -440)" : undefined}>
                    <path d="M218 440 Q300 458 382 440 Q376 524 300 530 Q224 524 218 440 Z" fill="#3d0f0f" />
                    <g clipPath={u("mouth")}>
                      <ellipse cx="300" cy="530" rx="46" ry="22" fill="#d9575a" />
                      <path d="M210 436 Q300 456 390 436 L390 474 Q300 490 210 474 Z" fill="#fff" />
                      <path d="M236 516 Q300 500 364 516 L364 540 L236 540 Z" fill="#f3efe9" />
                      <path d="M262 452 V484 M300 456 V488 M338 452 V484" stroke="#000" strokeOpacity="0.08" strokeWidth="2" />
                    </g>
                    <path d="M218 440 Q300 458 382 440 Q376 524 300 530 Q224 524 218 440 Z" fill="none" stroke="#8a3524" strokeOpacity="0.45" strokeWidth="3" />
                    <path d="M208 432 Q212 442 220 446 M392 432 Q388 442 380 446" fill="none" stroke="#a24c2e" strokeOpacity="0.4" strokeWidth="4" strokeLinecap="round" />
                  </g>

                  {/* Nose */}
                  <g ref={setLayer("nose")}>
                    <ellipse cx="300" cy="414" rx="28" ry="12" fill="#6b2a14" opacity="0.14" />
                    <ellipse cx="300" cy="398" rx="29" ry="26" fill={skin} />
                    <ellipse cx="300" cy="398" rx="29" ry="26" fill={u("nose")} />
                    <ellipse cx="291" cy="387" rx="10" ry="8" fill="#fff" opacity="0.45" />
                  </g>
                </g>

                {/* Beanie */}
                <g ref={setLayer("beanie")}>
                  <g transform="translate(0 -22)">
                    <g filter={u("fuzz")}>
                      <path d="M126 300 C112 168 196 88 300 88 C404 88 488 168 474 300 Z" fill={beanie} />
                      <path d="M126 300 C112 168 196 88 300 88 C404 88 488 168 474 300 Z" fill={u("knit")} />
                      <path d="M114 262 Q300 222 486 262 L490 322 Q300 286 110 322 Z" fill={beanie} />
                      <g clipPath={u("cuff")} stroke="#fff" strokeOpacity="0.08" strokeWidth="5">
                        {Array.from({ length: 34 }, (_, i) => (
                          <line key={i} x1={112 + i * 11.4} y1="220" x2={112 + i * 11.4} y2="330" />
                        ))}
                      </g>
                      <path d="M114 262 Q300 222 486 262 L490 322 Q300 286 110 322 Z" fill="#000" opacity="0.18" />
                      <path d="M112 292 Q300 254 488 292" fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth="3" />
                    </g>

                    {/* Beanie Tag */}
                    <g ref={setLayer("tag")}>
                      <g className="mph-tagwig">
                        <g transform="rotate(-7 190 272)">
                          <rect x="172" y="238" width="36" height="64" rx="5" fill={tag} />
                          <rect x="172" y="238" width="36" height="64" rx="5" fill={u("cloth")} />
                          <rect x="177" y="243" width="26" height="54" rx="3" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.6" strokeDasharray="3 3" />
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </svg>
        </div>
        )}

        {/* Services row */}
        <ul className="mph-services">
          {services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        {/* Socials */}
        <div className="mph-socials" aria-label="Social links">
          <a
            href="https://github.com/priyash0001"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/priyash-pagare-188669382"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
