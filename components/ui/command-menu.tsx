"use client"

import * as React from "react"
import {
  Search,
  X,
  ArrowRight,
  User,
  Code2,
  FolderGit2,
  Sparkles,
  Briefcase,
  Compass,
  GraduationCap,
  Mail,
  FileText,
  Copy,
  Check,
  ExternalLink,
  Home,
  Cpu,
} from "lucide-react"
import { ALL_PROJECTS } from "@/components/ui/portfolio-sections"

interface CommandItem {
  id: string
  group: "Sections" | "Projects" | "Quick Actions"
  label: string
  subtitle?: string
  keywords?: string
  icon: React.ElementType
  shortcut?: string
  run: () => void
}

export default function CommandMenu() {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [copied, setCopied] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement | null>(null)

  const closeMenu = React.useCallback(() => {
    setOpen(false)
    setQuery("")
    setActiveIndex(0)
  }, [])

  const scrollToSection = React.useCallback(
    (id: string) => {
      closeMenu()
      window.dispatchEvent(new CustomEvent("portfolio:nav-target", { detail: { targetId: id } }))
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: "smooth" })
      }
    },
    [closeMenu]
  )

  const openProjectModal = React.useCallback(
    (projectId: string) => {
      closeMenu()
      window.dispatchEvent(
        new CustomEvent("portfolio:nav-target", { detail: { targetId: "projects" } })
      )
      const el = document.getElementById("projects")
      if (el) {
        el.scrollIntoView({ behavior: "smooth" })
      }
      window.dispatchEvent(
        new CustomEvent("portfolio:open-project", { detail: { projectId } })
      )
    },
    [closeMenu]
  )

  const items = React.useMemo<CommandItem[]>(() => {
    const sectionItems: CommandItem[] = [
      {
        id: "sec-welcome",
        group: "Sections",
        label: "Welcome Screen",
        subtitle: "Back to top & interactive mascot room",
        keywords: "top home intro mascot",
        icon: Home,
        run: () => scrollToSection("welcome-screen"),
      },
      {
        id: "sec-about",
        group: "Sections",
        label: "About Me",
        subtitle: "Background, focus & resume",
        keywords: "bio profile nashik btech",
        icon: User,
        run: () => scrollToSection("about"),
      },
      {
        id: "sec-skills",
        group: "Sections",
        label: "Technical Toolkit",
        subtitle: "Languages, web, backend, databases & AI",
        keywords: "skills stack c++ python react node sql",
        icon: Cpu,
        run: () => scrollToSection("skills"),
      },
      {
        id: "sec-projects",
        group: "Sections",
        label: "Selected Projects",
        subtitle: "Full-stack & AI systems built",
        keywords: "work portfolio code",
        icon: FolderGit2,
        run: () => scrollToSection("projects"),
      },
      {
        id: "sec-achievements",
        group: "Sections",
        label: "Achievements & Highlights",
        subtitle: "Hackathons, DSA & engineering milestones",
        keywords: "awards highlights",
        icon: Sparkles,
        run: () => scrollToSection("achievements"),
      },
      {
        id: "sec-experience",
        group: "Sections",
        label: "Experience & Contributions",
        subtitle: "Project development, open source & hackathons",
        keywords: "work roles",
        icon: Briefcase,
        run: () => scrollToSection("experience"),
      },
      {
        id: "sec-journey",
        group: "Sections",
        label: "Development Journey",
        subtitle: "Stage 1 to Stage 4 progression",
        keywords: "timeline story",
        icon: Compass,
        run: () => scrollToSection("journey"),
      },
      {
        id: "sec-education",
        group: "Sections",
        label: "Education",
        subtitle: "B.Tech IT · KBTCOE Nashik",
        keywords: "college degree university",
        icon: GraduationCap,
        run: () => scrollToSection("education"),
      },
      {
        id: "sec-connect",
        group: "Sections",
        label: "Connect & Explore",
        subtitle: "GitHub, LinkedIn & Direct Email",
        keywords: "contact hire",
        icon: Mail,
        run: () => scrollToSection("connect-explore"),
      },
    ]

    const projectItems: CommandItem[] = ALL_PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: "Projects",
      label: project.title,
      subtitle: project.tagline,
      keywords: `${project.category} ${project.technologies.join(" ")}`,
      icon: Code2,
      run: () => openProjectModal(project.id),
    }))

    const actionItems: CommandItem[] = [
      {
        id: "act-resume",
        group: "Quick Actions",
        label: "Download Resume (PDF)",
        subtitle: "Priyash_Pagare_Resume.pdf",
        keywords: "cv pdf download",
        icon: FileText,
        run: () => {
          closeMenu()
          const link = document.createElement("a")
          link.href = "/resume/Priyash_Pagare_Resume.pdf"
          link.download = "Priyash_Pagare_Resume.pdf"
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
        },
      },
      {
        id: "act-copy-email",
        group: "Quick Actions",
        label: copied ? "Email Copied!" : "Copy Email Address",
        subtitle: "priyashpagare26@gmail.com",
        keywords: "mail contact copy",
        icon: copied ? Check : Copy,
        run: () => {
          navigator.clipboard?.writeText("priyashpagare26@gmail.com")
          setCopied(true)
          setTimeout(() => {
            setCopied(false)
            closeMenu()
          }, 900)
        },
      },
      {
        id: "act-github",
        group: "Quick Actions",
        label: "Open GitHub Profile",
        subtitle: "github.com/priyash0001",
        keywords: "git repos code",
        icon: ExternalLink,
        run: () => {
          closeMenu()
          window.open("https://github.com/priyash0001", "_blank", "noopener,noreferrer")
        },
      },
      {
        id: "act-linkedin",
        group: "Quick Actions",
        label: "Open LinkedIn Profile",
        subtitle: "linkedin.com/in/priyash-pagare-188669382",
        keywords: "social network hire",
        icon: ExternalLink,
        run: () => {
          closeMenu()
          window.open(
            "https://www.linkedin.com/in/priyash-pagare-188669382",
            "_blank",
            "noopener,noreferrer"
          )
        },
      },
    ]

    return [...projectItems, ...actionItems, ...sectionItems]
  }, [closeMenu, copied, openProjectModal, scrollToSection])

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((item) => {
      const haystack = `${item.label} ${item.subtitle ?? ""} ${item.keywords ?? ""} ${item.group}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [items, query])

  const grouped = React.useMemo(() => {
    const order: CommandItem["group"][] = ["Projects", "Quick Actions", "Sections"]
    return order
      .map((groupName) => ({
        groupName,
        entries: filtered.filter((item) => item.group === groupName),
      }))
      .filter((g) => g.entries.length > 0)
  }, [filtered])

  const flatFiltered = React.useMemo(
    () => grouped.flatMap((g) => g.entries),
    [grouped]
  )

  const safeActiveIndex = flatFiltered.length
    ? Math.min(activeIndex, flatFiltered.length - 1)
    : 0

  // Global keyboard shortcut (Ctrl+K / Cmd+K) & custom navbar open trigger
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((prev) => !prev)
      } else if (e.key === "Escape" && open) {
        e.preventDefault()
        closeMenu()
      }
    }

    const onOpenEvent = () => setOpen(true)

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("portfolio:open-command-menu", onOpenEvent)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("portfolio:open-command-menu", onOpenEvent)
    }
  }, [open, closeMenu])

  // Autofocus input when opened
  React.useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 20)
      return () => clearTimeout(id)
    }
  }, [open])

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (!flatFiltered.length) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % flatFiltered.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex((prev) => (prev - 1 + flatFiltered.length) % flatFiltered.length)
    } else if (e.key === "Enter") {
      e.preventDefault()
      flatFiltered[safeActiveIndex]?.run()
    }
  }

  if (!open) return null

  let runningIndex = -1

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command menu"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-xs"
      onClick={closeMenu}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#111]/15 bg-white shadow-[0_24px_70px_-12px_rgba(0,0,0,0.32)]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleListKeyDown}
      >
        {/* Top Accent Strip */}
        <div className="h-1 w-full bg-gradient-to-r from-[#5fb57a] via-[#5fb57a]/60 to-transparent" />

        {/* Search Input Row */}
        <div className="flex items-center gap-3 border-b border-[#111]/10 bg-[#fbfbf9] px-4 py-3.5">
          <Search size={17} className="flex-none text-[#24733e]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            placeholder="Jump to a project, section, or action..."
            className="w-full bg-transparent text-sm font-medium text-[#111] placeholder:text-[#111]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close command menu"
            className="flex h-7 w-7 flex-none items-center justify-center rounded-full border border-[#111]/10 bg-white text-[#111]/60 transition-colors hover:bg-[#111] hover:text-white"
          >
            <X size={14} />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[58vh] overflow-y-auto p-2.5">
          {grouped.length === 0 ? (
            <div className="py-10 text-center text-xs font-semibold text-[#111]/50">
              No matching sections, projects, or actions for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            grouped.map(({ groupName, entries }) => (
              <div key={groupName} className="mb-3 last:mb-0">
                <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#24733e]">
                  {groupName}
                </div>
                <div className="space-y-1">
                  {entries.map((item) => {
                    runningIndex += 1
                    const idx = runningIndex
                    const Icon = item.icon
                    const isSelected = idx === safeActiveIndex

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.run}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          isSelected
                            ? "bg-[#5fb57a]/18 text-[#111]"
                            : "text-[#111]/80 hover:bg-[#f5f5f3]"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-8 w-8 flex-none items-center justify-center rounded-lg border transition-colors ${
                              isSelected
                                ? "border-[#5fb57a]/50 bg-[#5fb57a] text-[#111]"
                                : "border-[#111]/10 bg-[#f5f5f3] text-[#24733e]"
                            }`}
                          >
                            <Icon size={15} />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-xs font-extrabold text-[#111] sm:text-sm">
                              {item.label}
                            </div>
                            {item.subtitle && (
                              <div className="truncate text-[11px] font-medium text-[#111]/55">
                                {item.subtitle}
                              </div>
                            )}
                          </div>
                        </div>

                        <ArrowRight
                          size={14}
                          className={`flex-none transition-transform ${
                            isSelected
                              ? "translate-x-0 text-[#24733e] opacity-100"
                              : "-translate-x-1 opacity-0"
                          }`}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Keybind Hints */}
        <div className="flex items-center justify-between border-t border-[#111]/8 bg-[#fbfbf9] px-4 py-2 text-[10px] font-semibold text-[#111]/50">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-[#111]/15 bg-white px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#111]/70">
                ↑↓
              </kbd>{" "}
              navigate
            </span>
            <span>
              <kbd className="rounded border border-[#111]/15 bg-white px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#111]/70">
                Enter
              </kbd>{" "}
              open
            </span>
          </div>
          <span>
            <kbd className="rounded border border-[#111]/15 bg-white px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#111]/70">
              Esc
            </kbd>{" "}
            close
          </span>
        </div>
      </div>
    </div>
  )
}
