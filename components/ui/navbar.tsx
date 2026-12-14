"use client"

import * as React from "react"
import { Menu, X, ArrowUpRight, Sparkles, Search } from "lucide-react"
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button"

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Experience", href: "#experience" },
  { label: "Journey", href: "#journey" },
  { label: "Connect", href: "#connect-explore" },
]

export interface NavbarProps {
  onOpenCommandMenu?: () => void
}

export default function Navbar({ onOpenCommandMenu }: NavbarProps = {}) {
  const [scrolled, setScrolled] = React.useState(false)
  const [visible, setVisible] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [activeSection, setActiveSection] = React.useState("")
  const [indicator, setIndicator] = React.useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  })

  const navListRef = React.useRef<HTMLDivElement | null>(null)
  const itemRefs = React.useRef<Record<string, HTMLAnchorElement | null>>({})
  const activeSectionRef = React.useRef<string>("about")
  const visibleRef = React.useRef<boolean>(false)
  const scrolledRef = React.useRef<boolean>(false)
  const scrollTargetRef = React.useRef<string | null>(null)
  const scrollIdleTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const scrollMaxTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearScrollLock = React.useCallback(() => {
    scrollTargetRef.current = null
    if (scrollIdleTimerRef.current) {
      clearTimeout(scrollIdleTimerRef.current)
      scrollIdleTimerRef.current = null
    }
    if (scrollMaxTimerRef.current) {
      clearTimeout(scrollMaxTimerRef.current)
      scrollMaxTimerRef.current = null
    }
  }, [])

  const lockScrollSpyTo = React.useCallback(
    (targetId: string) => {
      if (!targetId || targetId === "welcome-screen") return
      clearScrollLock()
      scrollTargetRef.current = targetId
      activeSectionRef.current = targetId
      setActiveSection(targetId)

      // Unlock automatically once programmatic smooth scroll finishes (or max 1800ms)
      scrollIdleTimerRef.current = setTimeout(clearScrollLock, 260)
      scrollMaxTimerRef.current = setTimeout(clearScrollLock, 1800)
    },
    [clearScrollLock]
  )

  React.useEffect(() => {
    let rafId = 0

    const syncScrollState = () => {
      rafId = 0
      const scrollY = window.scrollY
      const nextVisible = scrollY > window.innerHeight * 0.4
      const nextScrolled = scrollY > window.innerHeight * 0.9

      if (nextVisible !== visibleRef.current) {
        visibleRef.current = nextVisible
        setVisible(nextVisible)
      }
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled
        setScrolled(nextScrolled)
      }
    }

    const handleScroll = () => {
      // Extend programmatic scroll lock while smooth-scroll is actively moving
      if (scrollTargetRef.current) {
        if (scrollIdleTimerRef.current) clearTimeout(scrollIdleTimerRef.current)
        scrollIdleTimerRef.current = setTimeout(clearScrollLock, 140)
      }
      if (!rafId) {
        rafId = requestAnimationFrame(syncScrollState)
      }
    }

    const handleUserInterrupt = () => {
      if (scrollTargetRef.current) {
        clearScrollLock()
      }
    }

    const handleScrollEnd = () => {
      if (scrollTargetRef.current) {
        clearScrollLock()
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("scrollend", handleScrollEnd, { passive: true })
    window.addEventListener("wheel", handleUserInterrupt, { passive: true })
    window.addEventListener("touchstart", handleUserInterrupt, { passive: true })
    syncScrollState()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      clearScrollLock()
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("scrollend", handleScrollEnd)
      window.removeEventListener("wheel", handleUserInterrupt)
      window.removeEventListener("touchstart", handleUserInterrupt)
    }
  }, [clearScrollLock])

  // Scrollspy via IntersectionObserver (paused during programmatic click-to-section jumps)
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollTargetRef.current) return
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const nextId = entry.target.id
            if (nextId !== activeSectionRef.current) {
              activeSectionRef.current = nextId
              setActiveSection(nextId)
            }
          }
        }
      },
      {
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0,
      }
    )

    const sectionIds = [
      "about",
      "skills",
      "projects",
      "achievements",
      "experience",
      "journey",
      "connect-explore",
    ]

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    // Also sync direct in-page anchor clicks (e.g. "Contact Me" / "Hire me") & CommandMenu jumps
    const onNavTarget = (e: Event) => {
      const targetId = (e as CustomEvent<{ targetId?: string }>).detail?.targetId
      if (targetId && sectionIds.includes(targetId)) {
        lockScrollSpyTo(targetId)
      }
    }

    const onDocumentClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return
      const targetId = anchor.getAttribute("href")?.slice(1) ?? ""
      if (sectionIds.includes(targetId)) {
        lockScrollSpyTo(targetId)
      }
    }

    window.addEventListener("portfolio:nav-target", onNavTarget)
    document.addEventListener("click", onDocumentClick, { capture: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("portfolio:nav-target", onNavTarget)
      document.removeEventListener("click", onDocumentClick, { capture: true })
    }
  }, [lockScrollSpyTo])

  // Sync Tubelight sliding indicator position with active section
  const updateIndicator = React.useCallback(() => {
    const targetId = activeSectionRef.current || "about"
    const activeEl = itemRefs.current[targetId]
    const containerEl = navListRef.current
    if (!activeEl || !containerEl) return

    const nextLeft = activeEl.offsetLeft
    const nextWidth = activeEl.offsetWidth

    setIndicator((prev) =>
      prev.ready && prev.left === nextLeft && prev.width === nextWidth
        ? prev
        : { left: nextLeft, width: nextWidth, ready: true }
    )
  }, [])

  React.useEffect(() => {
    activeSectionRef.current = activeSection || "about"
    updateIndicator()
  }, [activeSection, visible, updateIndicator])

  React.useEffect(() => {
    window.addEventListener("resize", updateIndicator, { passive: true })
    return () => window.removeEventListener("resize", updateIndicator)
  }, [updateIndicator])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    const targetId = href.replace("#", "")
    if (targetId && targetId !== "welcome-screen") {
      lockScrollSpyTo(targetId)
    }
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  const triggerCommandMenu = () => {
    setMobileOpen(false)
    if (onOpenCommandMenu) {
      onOpenCommandMenu()
    } else if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("portfolio:open-command-menu"))
    }
  }

  return (
    <>
      {/* Skip to main content accessibility link */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#111] focus:px-4 focus:py-2 focus:text-xs focus:font-extrabold focus:text-white focus:outline-none focus:ring-2 focus:ring-[#5fb57a]"
      >
        Skip to main content
      </a>

      {/* Main Navbar Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
          <nav
            aria-label="Main Navigation"
            className={`flex items-center justify-between rounded-full border px-4 py-2 sm:px-5 transition-all duration-300 ${
              scrolled
                ? "border-[#111]/12 bg-white/92 shadow-[0_8px_30px_rgba(0,0,0,0.07)] backdrop-blur-md"
                : "border-[#111]/10 bg-[#ebebea]/85 backdrop-blur-sm"
            }`}
          >
            {/* Left: Initials Brand Logo */}
            <a
              href="#welcome-screen"
              onClick={(e) => handleNavClick(e, "#welcome-screen")}
              className="group flex items-center gap-2.5 text-decoration-none"
              aria-label="Scroll to top / Welcome Screen"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#111] bg-[#5fb57a] text-xs font-black text-[#111] shadow-sm transition-transform duration-300 group-hover:scale-105">
                PP
              </div>
              <div className="hidden flex-col sm:flex">
                <span className="font-[Archivo_Black,Arial_Black,sans-serif] text-xs font-black tracking-tight text-[#111]">
                  Priyash Pagare
                </span>
                <span className="font-mono text-[9px] font-bold text-[#24733e]">
                  Portfolio 2026
                </span>
              </div>
            </a>

            {/* Center: Desktop Tubelight Navigation Links */}
            <div
              ref={navListRef}
              className="relative hidden lg:flex items-center gap-0.5 rounded-full border border-[#111]/8 bg-[#f5f5f3]/80 p-1"
            >
              {/* Sliding Tubelight Pill + Top Accent Lamp */}
              {indicator.ready && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1 bottom-1 rounded-full bg-[#111] shadow-sm transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,width]"
                  style={{
                    width: `${indicator.width}px`,
                    transform: `translate3d(${indicator.left}px, 0, 0)`,
                  }}
                >
                  {/* Tubelight top bar & subtle soft green glow */}
                  <span className="absolute -top-[5px] left-1/2 h-[3px] w-7 -translate-x-1/2 rounded-t-full bg-[#5fb57a] shadow-[0_0_10px_rgba(95,181,122,0.8)]" />
                  <span className="absolute -top-2 left-1/2 h-4 w-10 -translate-x-1/2 rounded-full bg-[#5fb57a]/25 blur-[6px]" />
                </div>
              )}

              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.replace("#", "")
                const isActive = (activeSection || "about") === sectionId
                return (
                  <a
                    key={item.href}
                    ref={(el) => {
                      itemRefs.current[sectionId] = el
                    }}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative z-10 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors duration-200 ${
                      isActive
                        ? "text-white"
                        : "text-[#111]/70 hover:text-[#111]"
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </div>

            {/* Right: Command Menu Trigger, CTA & Mobile Hamburger */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={triggerCommandMenu}
                aria-label="Open quick command menu (Ctrl+K)"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#111]/12 bg-[#f5f5f3] px-3 py-1.5 text-[11px] font-bold text-[#111]/75 transition-all hover:border-[#111]/30 hover:bg-white hover:text-[#111]"
              >
                <Search size={12} className="text-[#24733e]" />
                <span className="hidden md:inline">Quick Jump</span>
                <kbd className="rounded border border-[#111]/15 bg-white px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-[#111]/70">
                  Ctrl K
                </kbd>
              </button>

              <InteractiveHoverButton
                href="#connect-explore"
                onClick={(e) => handleNavClick(e, "#connect-explore")}
                text="Hire Me"
                hoverText="Let's Talk"
                variant="green"
                hoverIcon={<ArrowUpRight size={13} />}
                className="hidden sm:inline-flex px-4 py-1.5"
              />

              {/* Mobile Command Menu button */}
              <button
                type="button"
                onClick={triggerCommandMenu}
                aria-label="Open quick command menu"
                className="flex sm:hidden h-9 w-9 items-center justify-center rounded-full border border-[#111]/10 bg-white/80 text-[#111] transition-colors hover:bg-white"
              >
                <Search size={16} />
              </button>

              {/* Mobile menu toggle */}
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[#111]/10 bg-white/80 text-[#111] transition-colors hover:bg-white"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Slide-Down Menu */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out px-4 pt-2 ${
            mobileOpen
              ? "max-h-[440px] opacity-100 pointer-events-auto"
              : "max-h-0 opacity-0 pointer-events-none overflow-hidden"
          }`}
        >
          <div className="mx-auto max-w-md rounded-2xl border border-[#111]/10 bg-white/95 p-4 shadow-xl backdrop-blur-md">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.replace("#", "")
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                      isActive
                        ? "bg-[#5fb57a]/20 text-[#24733e]"
                        : "text-[#111]/80 hover:bg-[#111]/5 hover:text-[#111]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#5fb57a]" />}
                  </a>
                )
              })}
              <div className="mt-2 pt-2 border-t border-[#111]/10">
                <a
                  href="#connect-explore"
                  onClick={(e) => handleNavClick(e, "#connect-explore")}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#111] py-2.5 text-xs font-extrabold text-white"
                >
                  <Sparkles size={14} className="text-[#5fb57a]" />
                  <span>Get in Touch / Hire Me</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
