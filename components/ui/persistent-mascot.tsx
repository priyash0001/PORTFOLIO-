"use client"

import * as React from "react"

const CW = 600
const CH = 1180

function aim(px: number, py: number, cx: number, cy: number, rx: number, ry: number) {
  const sat = (v: number) => v / Math.sqrt(1 + v * v)
  return [sat((px - cx) / rx), sat((py - cy) / ry)]
}

function approach(cur: number, target: number, dt: number, rate: number) {
  return target + (cur - target) * Math.exp(-rate * dt)
}

function pose(x: number, y: number, near: number) {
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

function blink(since: number) {
  const d = 0.15
  if (since < 0 || since > d) return 1
  return 1 - Math.sin((Math.PI * since) / d) * 0.92
}

type Layers = Partial<
  Record<
    | "body" | "head" | "earL" | "earR" | "beanie" | "tag" | "blush"
    | "face" | "nose" | "eyes" | "brows",
    SVGGElement | null
  >
>

export interface PersistentMascotProps {
  className?: string
}

// Module-level guard: ensures entrance sky-drop animation executes strictly ONCE on page load
// and never restarts due to React StrictMode double-mounting or component re-renders.
let hasMountedOnce = false

export default function PersistentMascot({
  className,
}: PersistentMascotProps = {}) {
  const [hasLanded, setHasLanded] = React.useState(hasMountedOnce)
  const [isWaving, setIsWaving] = React.useState(false)
  const [happy, setHappy] = React.useState(false)

  const isWavingRef = React.useRef(false)
  const waveTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const happyTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const uid = React.useId().replace(/:/g, "")
  const id = (name: string) => `pm-${name}-${uid}`
  const u = (name: string) => `url(#${id(name)})`

  const wrapRef = React.useRef<HTMLDivElement | null>(null)
  const speechRef = React.useRef<HTMLDivElement | null>(null)
  const progressRef = React.useRef(0)
  const rafScrollRef = React.useRef(0)
  const hasLandedRef = React.useRef(false)
  const updatePositionRef = React.useRef<() => void>(() => {})

  // Cached geometry to eliminate getBoundingClientRect() forced reflows inside RAF loop
  const cxRef = React.useRef(0)
  const cyRef = React.useRef(0)
  const widthRef = React.useRef(0)

  const layers = React.useRef<Layers>({})
  const setLayer = (k: keyof Layers) => (el: SVGGElement | null) => {
    layers.current[k] = el
  }

  // Base container reference width & height (fixed, animated purely via GPU transform matrix)
  const BW = 220
  const BH = BW * (CH / CW) // 432.667

  // Initial welcome sequence: strictly runs once on fresh page entrance at Page 1
  React.useEffect(() => {
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual"
    }

    if (hasMountedOnce) {
      hasLandedRef.current = true
      setHasLanded(true)
      return
    }
    hasMountedOnce = true

    const isAtTop = typeof window !== "undefined" && window.scrollY < 40

    if (isAtTop) {
      const settleTimer = setTimeout(() => {
        hasLandedRef.current = true
        setHasLanded(true)
        updatePositionRef.current()
      }, 1180)

      const waveTimer = setTimeout(() => {
        setIsWaving(true)
      }, 1350)

      const waveEndTimer = setTimeout(() => {
        setIsWaving(false)
      }, 3950)

      return () => {
        clearTimeout(settleTimer)
        clearTimeout(waveTimer)
        clearTimeout(waveEndTimer)
      }
    } else {
      hasLandedRef.current = true
      setHasLanded(true)
      updatePositionRef.current()
    }
  }, [])

  // Continuous bidirectional scroll-progress interpolation system (GPU Composited)
  React.useEffect(() => {
    const wrap = wrapRef.current
    const speech = speechRef.current
    if (!wrap) return

    const updateMascotPosition = () => {
      const scrollY = window.scrollY
      const vh = window.innerHeight
      const vw = window.innerWidth

      // If user scrolls during the entrance drop, land immediately to avoid visual conflict
      if (scrollY > 30 && !hasLandedRef.current) {
        hasLandedRef.current = true
        setHasLanded(true)
      }

      // Transition completes over 75% of Page 1 height
      const transitionDistance1 = vh * 0.75
      const p1 = Math.min(1, Math.max(0, scrollY / transitionDistance1))
      progressRef.current = p1

      // Measure section boundaries for section-aware continuous scaling
      const aboutEl = typeof document !== "undefined" ? document.getElementById("about") : null
      const skillsEl = typeof document !== "undefined" ? document.getElementById("skills") : null

      // Fallbacks in case DOM elements haven't mounted yet
      const aboutTop = aboutEl ? aboutEl.offsetTop : vh * 1.8
      const skillsTop = skillsEl ? skillsEl.offsetTop : aboutTop + vh * 1.2

      // Transition from About Me (83%) to Remaining Sections (70%)
      const startTransition2 = Math.max(aboutTop + vh * 0.3, skillsTop - vh * 0.8)
      const endTransition2 = skillsTop - vh * 0.15
      const transitionDistance2 = Math.max(100, endTransition2 - startTransition2)
      const p2 = Math.min(1, Math.max(0, (scrollY - startTransition2) / transitionDistance2))

      // Smooth ease-in-out interpolation curves
      const ease1 = p1 < 0.5 ? 2 * p1 * p1 : 1 - Math.pow(-2 * p1 + 2, 2) / 2
      const ease2 = p2 < 0.5 ? 2 * p2 * p2 : 1 - Math.pow(-2 * p2 + 2, 2) / 2

      // Responsive calculations
      const isMobile = vw <= 768
      const isTablet = vw <= 1024 && !isMobile

      // ── 1. FIRST SECTION: HERO (Largest, 100% reference baseline) ──
      // Increased by approximately 20–25% for prominent visual impact on the first screen
      const maxH0 = vh * 0.56
      const maxW0FromH = maxH0 * (CW / CH)
      const w0 = isMobile
        ? Math.min(225, Math.max(165, Math.min(vw * 0.48, maxW0FromH))) // +22% vs previous 185
        : isTablet
        ? Math.min(258, Math.max(185, Math.min(vw * 0.26, maxW0FromH))) // +23% vs previous 210
        : Math.min(280, Math.max(215, Math.min(vw * 0.19, maxW0FromH))) // +24.4% vs previous 225

      const h0 = w0 * (CH / CW)
      const left0 = (vw - w0) * 0.5
      const top0 = (vh - h0) * 0.48
      const scale0 = w0 / BW // 100% baseline scale

      // ── 2. SECOND SECTION: ABOUT ME (Medium, ~83% of Hero) ──
      const scale_about = scale0 * 0.833

      // ── 3. REMAINING SECTIONS: SKILLS, PROJECTS, ETC. (Smallest, ~70% of Hero) ──
      // Uniformly maintained across Skills, Projects, Achievements, Experience, Journey, Connect, etc.
      const scale_remaining = scale0 * 0.700

      // Continuous section-aware scaling:
      // Hero (100%) -> About Me (83%) via ease1
      // About Me (83%) -> Remaining Sections (70%) via ease2
      const cornerScale = scale_about + (scale_remaining - scale_about) * ease2
      const currentScale = scale0 + (cornerScale - scale0) * ease1

      const currentWidth = BW * currentScale
      const currentHeight = BH * currentScale

      // Responsive corner margins
      const mr = isMobile ? 12 : isTablet ? 18 : 24
      const mb = isMobile ? 12 : isTablet ? 16 : 20

      // Corner anchor: pins bottom-right edge cleanly during scale adjustments
      const cornerLeft = vw - currentWidth - mr
      const cornerTop = vh - currentHeight - mb

      // Smoothly glides from centered (left0, top0) to bottom-right corner (cornerLeft, cornerTop)
      const currentLeft = left0 + (cornerLeft - left0) * ease1
      const currentTop = top0 + (cornerTop - top0) * ease1

      // Apply GPU-accelerated composited transform matrix directly (0 layout reflows!)
      wrap.style.transform = `translate3d(${currentLeft.toFixed(2)}px, ${currentTop.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)})`

      // Cache center coordinates for the RAF gaze-tracker without calling getBoundingClientRect()
      cxRef.current = currentLeft + currentWidth * 0.5
      cyRef.current = currentTop + (BH * currentScale) * 0.35
      widthRef.current = currentWidth

      // Smooth speech bubble fade (fades out as you scroll down, fades back in as you scroll up to Page 1)
      if (speech) {
        if (!hasLandedRef.current) {
          speech.style.opacity = "0"
          speech.style.pointerEvents = "none"
        } else {
          const speechOpacity = Math.max(0, 1 - p1 * 3.5)
          speech.style.opacity = speechOpacity.toFixed(3)
          speech.style.transform = `translateX(-50%) translateY(${(1 - speechOpacity) * 10}px)`
          speech.style.pointerEvents = speechOpacity > 0.8 ? "auto" : "none"
        }
      }
    }

    updatePositionRef.current = updateMascotPosition

    const onScroll = () => {
      if (rafScrollRef.current) return
      rafScrollRef.current = requestAnimationFrame(() => {
        rafScrollRef.current = 0
        updateMascotPosition()
      })
    }

    const onResize = () => {
      updateMascotPosition()
    }

    updateMascotPosition()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize, { passive: true })

    return () => {
      if (rafScrollRef.current) {
        cancelAnimationFrame(rafScrollRef.current)
      }
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  // Interactive Hand-Wave Trigger with Click Cooldown
  // When clicked, performs a friendly 1.8s hand wave, then smoothly returns to idle
  const triggerWave = React.useCallback(() => {
    // Click cooldown: ignore repeated clicks while waving animation is active
    if (isWavingRef.current) return

    isWavingRef.current = true
    setIsWaving(true)
    setHappy(true)

    if (waveTimerRef.current) clearTimeout(waveTimerRef.current)
    if (happyTimerRef.current) clearTimeout(happyTimerRef.current)

    // Reset smile/cheerful face after 1.4s
    happyTimerRef.current = setTimeout(() => {
      setHappy(false)
    }, 1400)

    // Complete wave sequence at 1.8s and smoothly blend back into idle animation
    waveTimerRef.current = setTimeout(() => {
      setIsWaving(false)
      isWavingRef.current = false
    }, 1800)
  }, [])

  const handleMascotClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    triggerWave()
  }

  // Full-fidelity cursor tracking and natural blinking
  React.useEffect(() => {
    const wrap = wrapRef.current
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

      const cx = cxRef.current || (window.innerWidth * 0.5)
      const cy = cyRef.current || (window.innerHeight * 0.4)
      const w = widthRef.current || 200
      let tx = 0
      let ty = 0
      let tn = 0
      const idle = now - lastMove > 3500

      if (!idle) {
        const reach = Math.max(window.innerWidth, window.innerHeight)
        ;[tx, ty] = aim(px, py, cx, cy, reach * 0.35, reach * 0.3)
        const dist = Math.hypot(px - cx, py - cy)
        tn = Math.max(0, 1 - dist / (w * 0.6))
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

  const skin = "#f7cfb0"
  const beanie = "#1d1d1f"
  const shirt = "#18181a"
  const tag = "#b98158"
  const accent = "#5fb57a"

  return (
    <>
      {/* ── Single Unified Character Container (Interpolated Smoothly by Scroll in Both Directions) ── */}
      <aside
        ref={wrapRef}
        className="pm-master-wrap"
        style={{
          transform: "translate3d(calc(50vw - 110px), calc(48vh - 216.33px), 0) scale(1)",
        }}
        aria-label="Interactive 3D Developer Character"
      >
        <style>{`
          .pm-master-wrap {
            position: fixed;
            top: 0;
            left: 0;
            width: 220px;
            height: 432.67px;
            aspect-ratio: 600 / 1180;
            display: block;
            pointer-events: none;
            z-index: 45;
            transform-origin: 0 0;
            will-change: transform;
          }

          /* Sky Drop Entrance (Only runs on initial page load at Page 1) */
          @keyframes pm-sky-drop {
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
            84% {
              transform: translateY(0) scaleY(0.92) scaleX(1.05);
            }
            92% {
              transform: translateY(-24px) scaleY(1.025) scaleX(0.98);
            }
            97% {
              transform: translateY(0) scaleY(0.985) scaleX(1.01);
            }
            100% {
              transform: translateY(0) scale(1);
            }
          }
          .pm-falling-body {
            animation: pm-sky-drop 1.18s cubic-bezier(0.33, 0.05, 0.65, 0.95) 0.1s 1 forwards;
          }

          @keyframes pm-shadow-grow {
            0% { transform: scale(0.12); opacity: 0; }
            70% { transform: scale(0.55); opacity: 0.05; }
            84% { transform: scale(1.18); opacity: 0.22; }
            92% { transform: scale(0.88); opacity: 0.11; }
            100% { transform: scale(1); opacity: 0.14; }
          }
          .pm-ground-shadow-anim {
            transform-origin: 300px 1154px;
            animation: pm-shadow-grow 1.18s cubic-bezier(0.33, 0.05, 0.65, 0.95) 0.1s 1 forwards;
          }

          @keyframes pm-impact-wave {
            0% { transform: scale(0.2); opacity: 0.85; stroke-width: 8; }
            50% { opacity: 0.55; stroke-width: 4; }
            100% { transform: scale(1.65); opacity: 0; stroke-width: 1; }
          }
          .pm-impact-group {
            transform-origin: 300px 1154px;
            opacity: 0;
          }
          .pm-impact-group[data-active="true"] {
            opacity: 1;
          }
          .pm-impact-group[data-active="true"] .pm-impact-ring-1 {
            transform-box: fill-box;
            transform-origin: center;
            animation: pm-impact-wave 0.7s ease-out 0.95s 1 forwards;
          }
          .pm-impact-group[data-active="true"] .pm-impact-ring-2 {
            transform-box: fill-box;
            transform-origin: center;
            animation: pm-impact-wave 0.85s ease-out 1.02s 1 forwards;
          }

          /* Waving Arm Sequence: Natural, Friendly 1.8s Motion */
          @keyframes pm-resting-wave {
            0% { opacity: 1; }
            12% { opacity: 0; }
            85% { opacity: 0; }
            100% { opacity: 1; }
          }
          .pm-arm-resting[data-waving="true"] {
            animation: pm-resting-wave 1.8s ease-in-out forwards;
          }

          @keyframes pm-waving-sequence {
            0% {
              opacity: 0;
              transform: translateY(28px) scale(0.92);
            }
            15% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
            82% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
            100% {
              opacity: 0;
              transform: translateY(24px) scale(0.94);
            }
          }
          .pm-arm-waving {
            opacity: 0;
          }
          .pm-arm-waving[data-waving="true"] {
            animation: pm-waving-sequence 1.8s cubic-bezier(0.25, 0.9, 0.3, 1) forwards;
          }

          @keyframes pm-wave-palm-wiggle {
            0%, 100% { transform: rotate(0deg); }
            18% { transform: rotate(-22deg); }
            38% { transform: rotate(18deg); }
            58% { transform: rotate(-20deg); }
            78% { transform: rotate(14deg); }
            92% { transform: rotate(-4deg); }
          }
          .pm-wave-palm {
            transform-box: fill-box;
            transform-origin: 50% 88%;
          }
          .pm-arm-waving[data-waving="true"] .pm-wave-palm {
            animation: pm-wave-palm-wiggle 1.35s ease-in-out 0.18s 1;
          }

          /* Welcome Speech Bubble: "Hi! Welcome to my Portfolio 👋" */
          .pm-welcome-large-speech {
            position: absolute;
            bottom: calc(100% - 15px);
            left: 50%;
            transform: translateX(-50%);
            background: #111111;
            color: #ffffff;
            font-family: inherit;
            font-size: clamp(12px, 1.1vw, 14.5px);
            font-weight: 800;
            line-height: 1.35;
            padding: 8px 18px;
            border-radius: 999px;
            box-shadow: 0 16px 36px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.1);
            white-space: nowrap;
            opacity: 0;
            cursor: pointer;
            pointer-events: none;
            z-index: 55;
            will-change: opacity, transform;
          }
          .pm-welcome-large-speech::after {
            content: "";
            position: absolute;
            bottom: -6px;
            left: 50%;
            transform: translateX(-50%) rotate(45deg);
            width: 12px;
            height: 12px;
            background: #111111;
          }
          .pm-wave-emoji {
            display: inline-block;
            animation: pm-wave-emoji 1.2s ease-in-out 0.4s 2;
            transform-origin: 70% 70%;
          }
          @keyframes pm-wave-emoji {
            0%, 100% { transform: rotate(0deg); }
            10% { transform: rotate(14deg); }
            20% { transform: rotate(-8deg); }
            30% { transform: rotate(14deg); }
            40% { transform: rotate(-4deg); }
            50% { transform: rotate(10deg); }
            60% { transform: rotate(0deg); }
          }

          /* Interactive Trigger */
          .pm-char-interactive {
            pointer-events: auto;
            cursor: pointer;
            user-select: none;
            -webkit-tap-highlight-color: transparent;
          }
          .pm-char-interactive:focus-visible {
            outline: 2px dashed #5fb57a;
            outline-offset: 4px;
          }
          .pm-tagwig {
            transform-box: fill-box;
            transform-origin: 50% 0;
          }
          .pm-happy .pm-tagwig {
            animation: pm-wiggle 0.9s cubic-bezier(0.3, 1.6, 0.5, 1);
          }
          @keyframes pm-wiggle {
            0% { transform: rotate(0); }
            25% { transform: rotate(-14deg); }
            55% { transform: rotate(9deg); }
            80% { transform: rotate(-4deg); }
            100% { transform: rotate(0); }
          }

          @media (prefers-reduced-motion: reduce) {
            .pm-master-wrap, .pm-master-wrap * {
              animation: none !important;
              transition: none !important;
            }
          }
        `}</style>

        {/* ── Welcome Speech Bubble: "Hi! Welcome to my Portfolio 👋" ── */}
        <div
          ref={speechRef}
          className="pm-welcome-large-speech"
          role="status"
          aria-live="polite"
          onClick={handleMascotClick}
        >
          Hi! Welcome to my Portfolio <span className="pm-wave-emoji">👋</span>
        </div>

        {/* ── Inner Body (Sky-Drop Fall on Mount) ── */}
        <div
          className={!hasLanded ? "pm-falling-body" : ""}
          onAnimationEnd={(e) => {
            if (e.animationName === "pm-sky-drop") {
              hasLandedRef.current = true
              setHasLanded(true)
            }
          }}
        >
          {/* Complete Character SVG */}
          <svg
            viewBox={`0 0 ${CW} ${CH}`}
            className={happy ? "pm-happy" : ""}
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
              <clipPath id={id("mouth")}>
                <path d="M218 440 Q300 458 382 440 Q376 524 300 530 Q224 524 218 440 Z" />
              </clipPath>
              <clipPath id={id("cuff")}>
                <path d="M114 262 Q300 222 486 262 L490 322 Q300 286 110 322 Z" />
              </clipPath>
            </defs>

            {/* Ground Landing Dust & Impact Shockwave */}
            <g className="pm-impact-group" data-active={!hasLanded ? "true" : "false"}>
              <ellipse
                className="pm-impact-ring-1"
                cx="300"
                cy="1154"
                rx="140"
                ry="18"
                fill="none"
                stroke={accent}
                strokeWidth="4"
              />
              <ellipse
                className="pm-impact-ring-2"
                cx="300"
                cy="1154"
                rx="200"
                ry="22"
                fill="none"
                stroke="#111111"
                strokeWidth="3"
                opacity="0.4"
              />
              <circle cx="160" cy="1146" r="4" fill="#111111" opacity="0.3" />
              <circle cx="210" cy="1158" r="3" fill={accent} opacity="0.5" />
              <circle cx="390" cy="1158" r="3" fill={accent} opacity="0.5" />
              <circle cx="440" cy="1146" r="4" fill="#111111" opacity="0.3" />
            </g>

            {/* Ground Contact Shadows */}
            <g className={!hasLanded ? "pm-ground-shadow-anim" : ""}>
              <ellipse cx="300" cy="1154" rx="220" ry="16" fill="#000" opacity="0.09" />
              <ellipse cx="218" cy="1148" rx="68" ry="11" fill="#000" opacity="0.14" />
              <ellipse cx="382" cy="1148" rx="68" ry="11" fill="#000" opacity="0.14" />
            </g>

            {/* Interactive Character Trigger */}
            <g
              className="pm-char-interactive"
              onClick={handleMascotClick}
              role="button"
              tabIndex={0}
              aria-label="Interactive Developer Character"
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

                {/* Left Hand (resting) */}
                <rect x="64" y="800" width="34" height="14" rx="4" transform="rotate(-15 81 807)" fill="#141416" />
                <ellipse cx="78" cy="828" rx="16" ry="18" fill={skin} />
                <ellipse cx="78" cy="828" rx="16" ry="18" fill={u("shade")} />

                {/* Right Arm: Resting Hand */}
                <g className="pm-arm-resting" data-waving={isWaving ? "true" : "false"}>
                  <rect x="502" y="800" width="34" height="14" rx="4" transform="rotate(15 519 807)" fill="#141416" />
                  <ellipse cx="522" cy="828" rx="16" ry="18" fill={skin} />
                  <ellipse cx="522" cy="828" rx="16" ry="18" fill={u("shade")} />
                </g>

                {/* Right Arm: Raised Waving Greeting */}
                <g className="pm-arm-waving" data-waving={isWaving ? "true" : "false"}>
                  {/* Raised Forearm Sleeve */}
                  <path d="M472 730 L522 710 L546 620 L504 612 Z" fill={shirt} />
                  <path d="M472 730 L522 710 L546 620 L504 612 Z" fill={u("cloth")} />
                  {/* Raised Sleeve Cuff */}
                  <rect x="502" y="604" width="38" height="15" rx="4" transform="rotate(-12 521 611)" fill="#141416" />
                  {/* Waving Palm & Fingers */}
                  <g className="pm-wave-palm">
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

                    {/* Beanie Tag */}
                    <g ref={setLayer("tag")}>
                      <g className="pm-tagwig">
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
      </aside>
    </>
  )
}
