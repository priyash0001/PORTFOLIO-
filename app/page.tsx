"use client"

import * as React from "react"
import Navbar from "@/components/ui/navbar"
import CommandMenu from "@/components/ui/command-menu"
import WelcomeScreen from "@/components/ui/welcome-screen"
import PersistentMascot from "@/components/ui/persistent-mascot"
import MascotPortfolioHero from "@/components/ui/mascot-portfolio-hero"
import PortfolioSections from "@/components/ui/portfolio-sections"

export default function Home() {
  const isNavigatingRef = React.useRef(false)

  // Ensure fresh browser load/refresh always starts cleanly at the top of the Welcome Screen
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual"
      }
      window.scrollTo(0, 0)
    }
  }, [])

  // Smoothly glide down from Welcome Screen to Portfolio Homepage
  const handleEnterPortfolio = React.useCallback(() => {
    if (isNavigatingRef.current) return
    if (typeof window !== "undefined" && window.scrollY > window.innerHeight * 0.6) return

    isNavigatingRef.current = true
    const heroEl = document.getElementById("portfolio-hero")
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: "smooth" })
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
    }

    setTimeout(() => {
      isNavigatingRef.current = false
    }, 1000)
  }, [])

  return (
    <main className="relative min-h-screen bg-[#ebebea]">
      {/* ── Fixed Navigation Bar (Glassmorphic + Scrollspy) ── */}
      <Navbar />

      {/* ── Quick Command Menu (Ctrl+K / Cmd+K) ── */}
      <CommandMenu />

      {/* ── 1. Full-Screen 3D Welcome Screen (Perspective Grid Room) ── */}
      <WelcomeScreen onEnter={handleEnterPortfolio} />

      {/* ── 2. Unified 3D Character (GPU-Accelerated Bidirectional Transition) ──
          - Page 1 (Welcome Screen): Centered, Sky-Drop Fall Entrance, Realistic Bounce, Hand-Waving & "Hi! Welcome to my Portfolio 👋"
          - Scroll Down: Smoothly shrinks & glides to bottom-right corner (~100-130px tall)
          - Scroll Up: Smoothly grows & glides back to exact original center position and original large size on Welcome Screen!
      */}
      <PersistentMascot />

      {/* ── 3. Original Portfolio Website (Hero Section + All Portfolio Content) ── */}
      <div id="portfolio-hero">
        <MascotPortfolioHero
          showCharacter={false}
          index="01/01"
          discipline="IT · Software Dev"
          tagline="Code · Build · Solve"
          collection={["Selected", "Works"]}
          reel={["Portfolio @ 2026", "IT · AI/ML"]}
          year="2026"
          initials="PP"
          badge="Hire me"
          badgeHref="#connect-explore"
          intro="IT student passionate about software development, artificial intelligence, and solving real-world problems through technology."
          line2="Priyash"
          line3="Pagare"
          word="Dev"
          verticalTag="Code"
          bracketed="S"
          seekingLabel="Open to*"
          seeking="Software Dev / AI roles"
          services={["Software Development", "AI / ML", "DSA & Algorithms", "Problem Solving"]}
          accent="#5fb57a"
          paper="#ebebea"
          ink="#111111"
        />

        {/* Remaining Portfolio Sections (About Me, Technical Skills, Projects, Journey, Connect) */}
        <PortfolioSections />
      </div>
    </main>
  )
}
