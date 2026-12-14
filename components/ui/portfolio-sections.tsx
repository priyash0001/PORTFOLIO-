"use client"

import * as React from "react"
import {
  MapPin,
  GraduationCap,
  Code2,
  Brain,
  Cpu,
  Layers,
  ArrowUpRight,
  Terminal,
  BookOpen,
  Sparkles,
  FolderGit2,
  ExternalLink,
  Globe,
  User,
  Lightbulb,
  MonitorSmartphone,
  Server,
  Puzzle,
  Database,
  Braces,
  Boxes,
  Network,
  Bug,
  Palette,
  Bot,
  Workflow,
  FileCode,
  Radio,
  FileText,
  Mail,
  CheckCircle2,
  Compass,
  Milestone,
  X,
  Share2,
} from "lucide-react"
import { TiltCard } from "@/components/ui/tilt-card"
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button"

/* ── inline SVG icons not in this lucide-react version ── */

function DynamicYear() {
  const [year, setYear] = React.useState<number>(2026)
  React.useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])
  return <>{year}</>
}

function LinkedinIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function GithubIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

/* -------------------------------------------------- technical toolkit data */

export type SkillLevel = "Comfortable" | "Building" | "Learning"

export interface ToolkitCategory {
  title: string
  tagline: string
  icon: React.ElementType
  number: string
  skills: {
    name: string
    icon: React.ElementType
    level: SkillLevel
  }[]
}

export const TECHNICAL_TOOLKIT: ToolkitCategory[] = [
  {
    title: "Programming",
    tagline: "Core syntax, logic & systems",
    icon: Terminal,
    number: "01",
    skills: [
      { name: "C", icon: FileCode, level: "Comfortable" },
      { name: "C++", icon: Braces, level: "Comfortable" },
      { name: "Python", icon: Terminal, level: "Comfortable" },
      { name: "JavaScript", icon: Code2, level: "Building" },
    ],
  },
  {
    title: "Web Development",
    tagline: "Modern reactive interfaces",
    icon: Globe,
    number: "02",
    skills: [
      { name: "HTML & CSS", icon: Palette, level: "Comfortable" },
      { name: "JavaScript", icon: Code2, level: "Comfortable" },
      { name: "React", icon: MonitorSmartphone, level: "Building" },
      { name: "Frontend Architecture", icon: Layers, level: "Building" },
    ],
  },
  {
    title: "Backend & APIs",
    tagline: "Server logic & protocol integration",
    icon: Server,
    number: "03",
    skills: [
      { name: "Node.js", icon: Server, level: "Building" },
      { name: "REST APIs", icon: Workflow, level: "Building" },
      { name: "API Integration", icon: Network, level: "Building" },
      { name: "WebSocket & Streaming", icon: Radio, level: "Building" },
    ],
  },
  {
    title: "Database Management",
    tagline: "Data modeling & persistence",
    icon: Database,
    number: "04",
    skills: [
      { name: "PostgreSQL", icon: Database, level: "Building" },
      { name: "MySQL", icon: Database, level: "Building" },
      { name: "Relational Schemas", icon: Boxes, level: "Building" },
      { name: "Database Design", icon: Workflow, level: "Building" },
    ],
  },
  {
    title: "Core Computer Science",
    tagline: "Foundational theory & algorithms",
    icon: Cpu,
    number: "05",
    skills: [
      { name: "Data Structures & Algorithms", icon: Cpu, level: "Comfortable" },
      { name: "Object-Oriented Programming", icon: Boxes, level: "Comfortable" },
      { name: "DBMS Concepts", icon: Database, level: "Building" },
      { name: "Operating Systems", icon: Server, level: "Learning" },
    ],
  },
  {
    title: "AI & Development Tools",
    tagline: "Intelligent systems & workflow",
    icon: Brain,
    number: "06",
    skills: [
      { name: "AI API Integration", icon: Bot, level: "Building" },
      { name: "LLM Integration", icon: Sparkles, level: "Building" },
      { name: "Prompt Engineering", icon: Lightbulb, level: "Comfortable" },
      { name: "Git & GitHub", icon: FolderGit2, level: "Comfortable" },
    ],
  },
]

/* ------------------------------------------------------------ project data */

export type ProjectItem = {
  id: string
  title: string
  subtitle?: string
  category: string
  categories: string[]
  tagline: string
  description: string
  problem: string
  features: string[]
  technologies: string[]
  contribution: string
  repo: string | null
  liveDemo: string | null
  featured: boolean
  image?: string
  previewType: "ai" | "network" | "telemetry" | "marketplace"
}

export const ALL_PROJECTS: ProjectItem[] = [
  {
    id: "hint-assistant",
    title: "AI Hint Assistant",
    subtitle: "Multimodal AI Problem-Solving Platform",
    category: "AI / ML",
    categories: ["AI / ML", "Web Development"],
    tagline: "Multimodal AI Problem-Solving Platform",
    description:
      "An intelligent problem-solving web application that assists learners through programming challenges using progressive, selectable hint tiers rather than direct answers.",
    problem:
      "Learners often face friction when attempting complex coding problems—either abandoning the task or looking up full solutions immediately, which diminishes long-term problem-solving intuition.",
    features: [
      "Multimodal input: Accepts questions via text prompts or uploaded image captures",
      "3-Tier Selectable Hints: Directional clue → Conceptual walkthrough → Step-by-step guidance",
      "Interactive problem-solving workflow encouraging critical analytical thinking",
      "AI-assisted response streaming tailored to hackathon problem statements",
    ],
    technologies: ["AI / LLM Integration", "Python", "Next.js", "REST APIs", "Prompt Engineering"],
    contribution:
      "Designed prompt architectures, multi-tier hint evaluation logic, image/text ingestion, and built the interactive web application interface.",
    repo: "https://github.com/priyash0001/hackthonn",
    liveDemo: null,
    featured: true,
    previewType: "ai",
  },
  {
    id: "prism",
    title: "PRISM",
    subtitle: "Predictive Relationship & Investigation Signal Matrix",
    category: "Software Development",
    categories: ["Software Development", "Web Development"],
    tagline: "Intelligence & Investigation Signal Matrix Platform",
    description:
      "A full-stack intelligence and investigative analytics platform designed for automated entity resolution, complex relationship network mapping, timeline reconstruction, and real-time geofence tracking.",
    problem:
      "Investigative agencies face difficulties connecting disparate case data without a unified spatial and graph intelligence system.",
    features: [
      "Automated Entity Resolution linking suspects, phone numbers, and case files",
      "Interactive Relationship Network graph with multi-node drill-down exploration",
      "Real-time geofence breach monitoring with live WebSocket alert streaming",
      "Chronological case timeline reconstruction and multi-source evidence matrix",
    ],
    technologies: ["Node.js", "Express", "WebSocket (ws)", "JavaScript", "Graph Networks", "REST APIs"],
    contribution:
      "Architected the modular backend across 10 specialized route controllers, implemented WebSocket real-time event streaming, and developed the interactive graph dashboard.",
    repo: "https://github.com/priyash0001/prism.git",
    liveDemo: "https://prismwebb.netlify.app/",
    featured: true,
    image: "/projects/prism.png",
    previewType: "network",
  },
  {
    id: "tradex",
    title: "TradeX",
    subtitle: "B2B Manufacturing & Vendor Discovery",
    category: "Web Development",
    categories: ["Web Development", "Software Development"],
    tagline: "Regional B2B Supplier Discovery & RFQ Platform",
    description:
      "A B2B platform connecting small and medium businesses with local manufacturers and wholesale vendors based on geographic location, minimum order quantities (MOQ), and transparent price discovery.",
    problem:
      "Local businesses struggle to find verified regional manufacturers due to scattered supplier data, manual phone calls, and absence of standardized Request for Quotation (RFQ) comparisons.",
    features: [
      "Geospatial manufacturer discovery using Google Maps API and marker clustering",
      "End-to-end Request for Quotation (RFQ) dispatch and quotation comparison",
      "Supplier filtering by product category, MOQ requirements, and verified ratings",
      "Type-safe relational database architecture powered by Prisma ORM and PostgreSQL",
    ],
    technologies: ["Next.js 14", "TypeScript", "Prisma ORM", "PostgreSQL", "Google Maps API", "Tailwind CSS"],
    contribution:
      "Authored comprehensive product requirements, developed Prisma relational schemas, and designed the vendor mapping and quotation workflow interface.",
    repo: null,
    liveDemo: null,
    featured: false,
    image: "/projects/tradex.jpg",
    previewType: "marketplace",
  },
  {
    id: "railpulse",
    title: "RailPulse",
    subtitle: "Live Train Tracking & Journey Companion",
    category: "Web Development",
    categories: ["Web Development", "Software Development"],
    tagline: "Real-Time Spatial Railway Telemetry Platform",
    description:
      "A mobile-first live train tracking command center combining real-time Indian railway location telemetry, interactive route mapping, delay analytics, and along-route weather intelligence.",
    problem:
      "Railway passengers frequently face disjointed, text-only status portals that lack spatial route context, landmark awareness, or intuitive delay forecasting during journeys.",
    features: [
      "Interactive railway network map with live train GPS location & route progression",
      "Real-time delay telemetry, next-station ETA, and speed metrics",
      "Along-route weather insights and journey companion landmark guide",
      "Clean monorepo architecture with typed packages and Zustand state management",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "MapLibre GL", "D3.js", "Leaflet", "Zustand"],
    contribution:
      "Engineered the full monorepo architecture, live journey tracking canvas, spatial map integrations, and telemetry state pipelines.",
    repo: "https://github.com/priyash0001/RailPulse.git",
    liveDemo: null,
    featured: false,
    image: "/projects/railpulse.jpg",
    previewType: "telemetry",
  },
]

/* ---------------------------------------------------- development journey */

export const DEVELOPMENT_JOURNEY = [
  {
    stage: "STAGE 1",
    title: "ENGINEERING FOUNDATIONS",
    summary: "Building knowledge of programming, mathematics, and computer science fundamentals.",
    details: [
      "Mastered syntax and logic flow through procedural and object-oriented C & C++",
      "Deep-dived into core computer science fundamentals, discrete mathematics, and memory models",
      "Cultivated analytical rigor and structural algorithmic thinking through computational exercises",
    ],
    icon: Code2,
    badge: "Foundations",
  },
  {
    stage: "STAGE 2",
    title: "SOFTWARE DEVELOPMENT",
    summary: "Exploring programming languages, web development, and application development.",
    details: [
      "Built responsive client-side user interfaces with semantic HTML, modern CSS, and JavaScript",
      "Transitioned to component-driven React architecture and modern web application development",
      "Architected backend server runtimes with Node.js, Express, and structured REST API endpoints",
    ],
    icon: Layers,
    badge: "Full-Stack",
  },
  {
    stage: "STAGE 3",
    title: "ARTIFICIAL INTELLIGENCE",
    summary: "Exploring AI applications, API integrations, and intelligent software solutions.",
    details: [
      "Integrated multimodal AI models into web workflows with prompt orchestration and streaming",
      "Implemented intelligent hint tiering logic to assist student coding problem workflows",
      "Explored neural architectures, LLM prompting strategies, and emerging AI developer tooling",
    ],
    icon: Brain,
    badge: "AI & ML",
  },
  {
    stage: "STAGE 4",
    title: "PROJECT BUILDING",
    summary: "Applying technical knowledge to real-world problems through practical projects.",
    details: [
      "Engineered full-stack platforms like PRISM (intelligence graph signal matrix) and RailPulse (telemetry)",
      "Modeled relational schemas with PostgreSQL and Prisma for regional commerce platforms (TradeX)",
      "Focusing on maintainable, production-ready code with clean architecture and type safety",
    ],
    icon: FolderGit2,
    badge: "Applied Systems",
  },
]

/* ------------------------------------------- achievements data */

const ACHIEVEMENTS = [
  {
    title: "Hackathon Builder",
    description:
      'Built "AI Hint Assistant" at a hackathon — a multimodal AI platform with 3-tier progressive hints.',
    category: "Hackathon",
    icon: Sparkles,
  },
  {
    title: "Data Structures & Algorithms",
    description:
      "Actively solving problems on competitive programming platforms, building strong algorithmic thinking.",
    category: "Problem Solving",
    icon: Cpu,
  },
  {
    title: "Full-Stack Project Architecture",
    description:
      "Architected PRISM with 10+ specialized route controllers, real-time WebSocket streaming, and graph visualization.",
    category: "Engineering",
    icon: Layers,
  },
  {
    title: "AI & LLM Integration",
    description:
      "Hands-on experience integrating multimodal AI models, prompt engineering, and streaming response architectures.",
    category: "AI / ML",
    icon: Brain,
  },
  {
    title: "Open Source Contributor",
    description:
      "Publishing projects on GitHub with clean code, documentation, and version control best practices.",
    category: "Open Source",
    icon: FolderGit2,
  },
  {
    title: "Academic Excellence",
    description:
      "Strong foundation in computer science fundamentals, discrete mathematics, and engineering principles.",
    category: "Academic",
    icon: GraduationCap,
  },
]

/* ------------------------------------------- experience data */

const EXPERIENCE_ITEMS = [
  {
    title: "Project Developer",
    role: "Independent Developer",
    period: "2025 – Present",
    description:
      "Building full-stack applications, AI-integrated platforms, and real-time systems as independent engineering projects.",
    tags: ["Next.js", "Node.js", "AI/ML", "WebSocket"],
  },
  {
    title: "Open Source Contributor",
    role: "GitHub Contributor",
    period: "2024 – Present",
    description:
      "Contributing to open-source repositories, maintaining project documentation, and collaborating with the developer community.",
    tags: ["Git", "GitHub", "Documentation", "Code Review"],
  },
  {
    title: "Hackathon Participant",
    role: "Team Developer",
    period: "2025",
    description:
      "Participated in hackathons building innovative solutions under time constraints, including the AI Hint Assistant multimodal platform.",
    tags: ["AI Integration", "Rapid Prototyping", "Team Collaboration"],
  },
]

/* ------------------------------------------- currently exploring data */

export const CURRENTLY_EXPLORING = [
  {
    title: "Artificial Intelligence",
    tagline: "Exploring neural models, LLM integration & prompt design",
    icon: Brain,
  },
  {
    title: "Machine Learning",
    tagline: "Studying foundational models, embeddings & predictive systems",
    icon: Cpu,
  },
  {
    title: "Software Engineering",
    tagline: "Learning clean modular code patterns & scalable architecture",
    icon: Terminal,
  },
  {
    title: "Data Structures & Algorithms",
    tagline: "Strengthening analytical thinking & algorithmic complexity",
    icon: Boxes,
  },
  {
    title: "Web Technologies",
    tagline: "Building responsive web apps, structured backends & APIs",
    icon: Layers,
  },
  {
    title: "Problem Solving",
    tagline: "Tackling engineering challenges through systematic decomposition",
    icon: Puzzle,
  },
]

/* -------------------------------------------------------- section wrapper */

function Section({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
  dark?: boolean
}) {
  return (
    <section
      id={id}
      className="relative pl-6 md:pl-12 lg:pl-16 xl:pl-20 py-20 bg-[#ebebea] text-[#111]"
      style={{
        paddingRight: "max(1.5rem, var(--pm-pad, 1.5rem))",
        backgroundImage:
          "linear-gradient(to right, rgba(17, 17, 17, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 17, 17, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-center gap-4">
          <span className="inline-block rounded-full border border-[#111]/15 bg-[#5fb57a] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#111]">
            {label}
          </span>
          <span className="h-px flex-1 bg-[#111]/10" />
        </div>
        {children}
      </div>
    </section>
  )
}

/* ---------------------------------------------------- project visuals */

export function ProjectPreviewVisual({ project }: { project: ProjectItem }) {
  if (project.image) {
    const urlHost = project.liveDemo
      ? project.liveDemo.replace(/^https?:\/\//, "")
      : `${project.id}.app`
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#ebebea]/10 bg-[#0c0c0c]">
        <div className="absolute inset-x-0 top-0 z-20 flex h-7 items-center justify-between border-b border-[#ebebea]/10 bg-[#161616]/90 px-3 backdrop-blur-sm">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ff5f56]/70" />
            <span className="h-2 w-2 rounded-full bg-[#ffbd2e]/70" />
            <span className="h-2 w-2 rounded-full bg-[#27c93f]/70" />
          </div>
          <span className="font-mono text-[10px] text-[#ebebea]/40">{urlHost}</span>
          <span className="flex items-center gap-1 font-mono text-[9px] font-bold text-[#5fb57a]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#5fb57a]" /> LIVE PREVIEW
          </span>
        </div>
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover pt-7 opacity-90 transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#161616] via-[#161616]/60 to-transparent" />
      </div>
    )
  }

  if (project.previewType === "ai") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#ebebea]/10 bg-[#0d1117] p-4 text-[#ebebea]">
        <div className="flex items-center justify-between border-b border-[#ebebea]/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ff5f56]/70" />
            <span className="h-2 w-2 rounded-full bg-[#ffbd2e]/70" />
            <span className="h-2 w-2 rounded-full bg-[#27c93f]/70" />
          </div>
          <span className="font-mono text-[10px] text-[#ebebea]/40">AI Multimodal Assistant</span>
          <span className="flex items-center gap-1 rounded bg-[#5fb57a]/15 px-2 py-0.5 font-mono text-[9px] font-bold text-[#5fb57a]">
            <Bot size={11} /> 3 Tiers Active
          </span>
        </div>
        <div className="mt-3 rounded-lg border border-[#ebebea]/10 bg-[#161b22] px-3 py-2 text-xs">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#5fb57a]">
            <Sparkles size={11} /> Input Prompt
          </div>
          <p className="mt-1 font-mono text-[11px] text-[#ebebea]/80">
            &ldquo;Optimize search query latency across high-dimensional vectors&rdquo;
          </p>
        </div>
        <div className="mt-2.5 flex gap-1.5">
          <span className="flex-1 rounded-md border border-[#5fb57a] bg-[#5fb57a]/15 px-2 py-1 text-center font-mono text-[10px] font-bold text-[#5fb57a]">
            ✓ Clue
          </span>
          <span className="flex-1 rounded-md border border-[#ebebea]/10 bg-[#161b22] px-2 py-1 text-center font-mono text-[10px] font-semibold text-[#ebebea]/50">
            Concept
          </span>
          <span className="flex-1 rounded-md border border-[#ebebea]/10 bg-[#161b22] px-2 py-1 text-center font-mono text-[10px] font-semibold text-[#ebebea]/50">
            Guide
          </span>
        </div>
      </div>
    )
  }

  if (project.previewType === "telemetry") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#ebebea]/10 bg-[#090d12] p-4 text-[#ebebea]">
        <div className="flex items-center justify-between border-b border-[#ebebea]/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ff5f56]/70" />
            <span className="h-2 w-2 rounded-full bg-[#ffbd2e]/70" />
            <span className="h-2 w-2 rounded-full bg-[#27c93f]/70" />
          </div>
          <span className="font-mono text-[10px] text-[#ebebea]/40">RailPulse HUD</span>
          <span className="flex items-center gap-1 rounded bg-[#5fb57a]/15 px-2 py-0.5 font-mono text-[9px] font-bold text-[#5fb57a]">
            <Radio size={11} className="animate-pulse" /> LIVE TELEMETRY
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-lg border border-[#ebebea]/10 bg-[#111720] p-2.5">
          <div>
            <span className="block font-mono text-[10px] font-bold text-[#5fb57a]">TRAIN #12138</span>
            <span className="text-xs font-extrabold text-white">Punjab Mail Express</span>
          </div>
          <div className="text-right">
            <span className="block font-mono text-[10px] text-[#ebebea]/50">SPEED</span>
            <span className="font-mono text-xs font-bold text-[#5fb57a]">108 KM/H</span>
          </div>
        </div>
        <div className="mt-2.5 rounded-lg border border-[#ebebea]/5 bg-[#111720]/60 p-2">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#ebebea]/60">
            <span>Manmad (MMR)</span>
            <span className="font-bold text-[#5fb57a]">● In Transit</span>
            <span>Nashik Road (NK)</span>
          </div>
        </div>
      </div>
    )
  }

  // Marketplace (TradeX)
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#ebebea]/10 bg-[#0e1013] p-4 text-[#ebebea]">
      <div className="flex items-center justify-between border-b border-[#ebebea]/10 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f56]/70" />
          <span className="h-2 w-2 rounded-full bg-[#ffbd2e]/70" />
          <span className="h-2 w-2 rounded-full bg-[#27c93f]/70" />
        </div>
        <span className="font-mono text-[10px] text-[#ebebea]/40">TradeX B2B Portal</span>
        <span className="flex items-center gap-1 rounded bg-[#5fb57a]/15 px-2 py-0.5 font-mono text-[9px] font-bold text-[#5fb57a]">
          <MapPin size={11} /> Regional Matching
        </span>
      </div>
      <div className="mt-3 rounded-lg border border-[#ebebea]/10 bg-[#161a20] p-2.5">
        <div className="flex items-start justify-between">
          <div>
            <span className="block text-xs font-bold text-white">Apex Precision Castings</span>
            <span className="font-mono text-[10px] text-[#ebebea]/50">Nashik MIDC · Verified Supplier</span>
          </div>
          <span className="rounded bg-[#5fb57a]/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#5fb57a]">
            ★ 4.9
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-[#ebebea]/10 pt-2 text-[10px]">
          <span className="text-[#ebebea]/60">MOQ: <strong className="text-white">100 Units</strong></span>
          <span className="text-[#ebebea]/60">Quotation Status: <strong className="text-[#5fb57a]">Active</strong></span>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------- project modal dialog */

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null
  onClose: () => void
}) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#111]/15 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-[#111]/10 bg-[#f5f5f3] text-[#111]/60 transition-colors hover:bg-[#111] hover:text-white"
          aria-label="Close project modal"
        >
          <X size={16} />
        </button>

        {/* Category Pill */}
        <span className="inline-block rounded-full border border-[#5fb57a]/30 bg-[#5fb57a]/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#24733e]">
          {project.category}
        </span>

        {/* Title */}
        <h3 id="modal-title" className="mt-3 font-[Archivo_Black,Arial_Black,sans-serif] text-2xl font-black text-[#111] sm:text-3xl">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-1 text-xs font-semibold text-[#24733e]">
            {project.subtitle}
          </p>
        )}

        {/* Visual Preview */}
        <div className="mt-5">
          <ProjectPreviewVisual project={project} />
        </div>

        {/* Overview */}
        <div className="mt-6">
          <h4 className="text-xs font-black uppercase tracking-wider text-[#111]/45">
            Overview
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-[#111]/80">
            {project.description}
          </p>
        </div>

        {/* Problem It Solves */}
        <div className="portfolio-card-hover mt-5 rounded-xl border border-[#111]/10 bg-[#fbfbf9] p-4">
          <h4 className="text-xs font-black uppercase tracking-wider text-[#24733e]">
            Problem Statement
          </h4>
          <p className="mt-1 text-xs leading-relaxed text-[#111]/75 sm:text-sm">
            {project.problem}
          </p>
        </div>

        {/* Key Features */}
        <div className="mt-5">
          <h4 className="text-xs font-black uppercase tracking-wider text-[#111]/45">
            Key Features
          </h4>
          <ul className="mt-2 space-y-2">
            {project.features.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-[#111]/80 sm:text-sm">
                <CheckCircle2 size={16} className="mt-0.5 flex-none text-[#5fb57a]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies Used */}
        <div className="mt-5">
          <h4 className="text-xs font-black uppercase tracking-wider text-[#111]/45">
            Technologies Used
          </h4>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[#111]/10 bg-[#f5f5f3] px-3 py-1 text-xs font-semibold text-[#111]/80"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Contribution */}
        <div className="mt-5">
          <h4 className="text-xs font-black uppercase tracking-wider text-[#111]/45">
            My Contribution &amp; Architecture
          </h4>
          <p className="mt-1 text-xs leading-relaxed text-[#111]/80 sm:text-sm">
            {project.contribution}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#111]/10 pt-5">
          {project.repo ? (
            <InteractiveHoverButton
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              text="View Repository on GitHub"
              hoverText="Open Repo"
              variant="dark"
              icon={<FolderGit2 size={15} />}
              hoverIcon={<ArrowUpRight size={14} />}
            />
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#111]/15 bg-[#f5f5f3] px-4 py-2 text-xs font-bold text-[#111]/50">
              <BookOpen size={14} />
              Private Repository / In Active Development
            </span>
          )}

          {project.liveDemo && (
            <InteractiveHoverButton
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              text="Open Live Demo"
              hoverText="Launch App"
              variant="green"
              icon={<ExternalLink size={15} />}
              hoverIcon={<ArrowUpRight size={14} />}
            />
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------- project card */

function ProjectCard({
  project,
  index,
  onOpenDetails,
}: {
  project: ProjectItem
  index: number
  onOpenDetails: (project: ProjectItem) => void
}) {
  return (
    <TiltCard
      maxTilt={3.5}
      hoverScale={1.012}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#111]/10 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] sm:p-7"
    >
      <span className="absolute right-6 top-6 font-[Archivo_Black,Arial_Black,sans-serif] text-5xl font-black leading-none text-[#111]/5 transition-colors duration-300 group-hover:text-[#5fb57a]/20">
        0{index + 1}
      </span>

      <div>
        {/* Category Pill */}
        <div className="mb-4 flex items-center gap-2">
          <span className="rounded-full border border-[#5fb57a]/30 bg-[#5fb57a]/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#24733e]">
            {project.category}
          </span>
        </div>

        {/* Visual Preview */}
        <div className="mb-5 cursor-pointer" onClick={() => onOpenDetails(project)}>
          <ProjectPreviewVisual project={project} />
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-xl font-black tracking-tight text-[#111] sm:text-2xl">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-1 text-xs font-semibold text-[#24733e]">
            {project.subtitle}
          </p>
        )}

        {/* Short description */}
        <p className="mt-3 text-xs leading-relaxed text-[#111]/75 sm:text-sm">
          {project.description}
        </p>

        {/* Problem It Solves preview */}
        <div className="portfolio-skill-hover mt-3.5 rounded-lg border border-[#111]/8 bg-[#fbfbf9] p-3 text-xs text-[#111]/70">
          <strong className="text-[#24733e]">Problem Solved: </strong>
          {project.problem}
        </div>

        {/* Technology tags */}
        <div className="mt-4">
          <h4 className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-[#111]/45">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[#111]/10 bg-[#f5f5f3] px-2.5 py-0.5 text-[11px] font-semibold text-[#111]/75"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#111]/10 pt-5">
        <InteractiveHoverButton
          onClick={() => onOpenDetails(project)}
          text="View Details"
          hoverText="Inspect"
          variant="light"
          icon={<BookOpen size={13} />}
          className="px-4 py-2"
        />

        {project.repo && (
          <InteractiveHoverButton
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            text="GitHub"
            hoverText="Source"
            variant="dark"
            icon={<FolderGit2 size={13} />}
            hoverIcon={<ArrowUpRight size={13} />}
            className="px-4 py-2"
          />
        )}

        {project.liveDemo && (
          <InteractiveHoverButton
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            text="Live Demo"
            hoverText="Open Live"
            variant="green"
            icon={<ExternalLink size={13} />}
            hoverIcon={<ArrowUpRight size={13} />}
            className="px-4 py-2"
          />
        )}
      </div>
    </TiltCard>
  )
}

/* -------------------------------------------------- development journey section */

function JourneySection() {
  return (
    <Section id="journey" label="My Journey">
      <div className="mb-12">
        <h2 className="font-[Archivo_Black,Arial_Black,sans-serif] text-3xl font-black uppercase tracking-tight text-[#111] sm:text-4xl md:text-5xl">
          MY DEVELOPMENT JOURNEY
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#111]/60 sm:text-base">
          The evolution of my engineering mindset, practical skills, and software building philosophy.
        </p>
      </div>

      <div className="relative border-l-2 border-[#5fb57a]/40 pl-6 sm:pl-10 space-y-12">
        {DEVELOPMENT_JOURNEY.map((item, idx) => {
          const Icon = item.icon
          return (
            <div key={item.stage} className="relative group">
              {/* Timeline Indicator Dot */}
              <span className="absolute -left-[33px] sm:-left-[49px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full border-4 border-[#5fb57a] bg-white transition-transform duration-300 group-hover:scale-125 shadow-sm" />

              {/* Stage Card */}
              <div className="portfolio-card-hover overflow-hidden rounded-2xl border border-[#111]/10 bg-white p-6 shadow-sm sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111]/8 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5fb57a]/15 text-[#24733e]">
                      <Icon size={18} />
                    </span>
                    <div>
                      <span className="font-mono text-xs font-black uppercase tracking-widest text-[#24733e]">
                        {item.stage}
                      </span>
                      <h3 className="font-[Archivo_Black,Arial_Black,sans-serif] text-lg font-black tracking-tight text-[#111] sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#111]/10 bg-[#f5f5f3] px-3 py-1 font-mono text-xs font-semibold text-[#111]/70">
                    {item.badge}
                  </span>
                </div>

                <p className="mt-4 text-sm font-semibold leading-relaxed text-[#111]/85">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#111]/8 pt-4">
                  {item.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2 text-xs leading-relaxed text-[#111]/70 sm:text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-[#5fb57a]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

/* --------------------------------------- connect & explore section */

function ConnectExploreSection() {
  const [copied, setCopied] = React.useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText("priyashpagare26@gmail.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <Section id="connect-explore" label="Connect & Explore">
      <div className="mb-12">
        <h2 className="font-[Archivo_Black,Arial_Black,sans-serif] text-3xl font-black uppercase tracking-tight text-[#111] sm:text-4xl md:text-5xl">
          LET&apos;S BUILD SOMETHING TOGETHER.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#111]/60 sm:text-base">
          Have an interesting idea, collaboration opportunity, or project in mind? Let&apos;s connect and explore what we can create.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* GitHub Card */}
        <div className="portfolio-card-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#111]/10 bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#111]/10 bg-[#f5f5f3] text-[#111] transition-colors duration-300 group-hover:border-[#5fb57a]/50 group-hover:bg-[#5fb57a]/15 group-hover:text-[#24733e]">
                <GithubIcon size={26} />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111]/10 bg-[#f5f5f3] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#111]/70">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5fb57a]" />
                GitHub
              </span>
            </div>

            <div className="mt-5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#24733e]">
                Platform: GitHub
              </span>
              <h3 className="mt-1 font-[Archivo_Black,Arial_Black,sans-serif] text-xl font-black text-[#111]">
                priyash0001
              </h3>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#111]/75 sm:text-sm">
              Explore my repositories, open-source projects, algorithms, and development history.
            </p>
          </div>

          <div className="mt-7 pt-4 border-t border-[#111]/8">
            <InteractiveHoverButton
              href="https://github.com/priyash0001"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Explore My GitHub"
              text="Explore My GitHub"
              hoverText="View Repos"
              variant="dark"
              fullWidth
              icon={<GithubIcon size={16} />}
              hoverIcon={<ArrowUpRight size={14} />}
              className="py-3"
            />
          </div>
        </div>

        {/* LinkedIn Card */}
        <div className="portfolio-card-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#111]/10 bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#111]/10 bg-[#f5f5f3] text-[#111] transition-colors duration-300 group-hover:border-[#5fb57a]/50 group-hover:bg-[#5fb57a]/15 group-hover:text-[#24733e]">
                <LinkedinIcon size={26} />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111]/10 bg-[#f5f5f3] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#111]/70">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5fb57a]" />
                LinkedIn
              </span>
            </div>

            <div className="mt-5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#24733e]">
                Platform: LinkedIn
              </span>
              <h3 className="mt-1 font-[Archivo_Black,Arial_Black,sans-serif] text-xl font-black text-[#111]">
                Priyash Pagare
              </h3>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#111]/75 sm:text-sm">
              Connect professionally for internships, software engineering roles, and collaborative projects.
            </p>
          </div>

          <div className="mt-7 pt-4 border-t border-[#111]/8">
            <InteractiveHoverButton
              href="https://www.linkedin.com/in/priyash-pagare-188669382"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect on LinkedIn"
              text="Connect on LinkedIn"
              hoverText="Open Profile"
              variant="green"
              fullWidth
              icon={<LinkedinIcon size={16} />}
              hoverIcon={<ArrowUpRight size={14} />}
              className="py-3"
            />
          </div>
        </div>

        {/* Email Contact Card */}
        <div className="portfolio-card-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#111]/10 bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#111]/10 bg-[#f5f5f3] text-[#111] transition-colors duration-300 group-hover:border-[#5fb57a]/50 group-hover:bg-[#5fb57a]/15 group-hover:text-[#24733e]">
                <Mail size={26} />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111]/10 bg-[#f5f5f3] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#111]/70">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5fb57a]" />
                Direct Email
              </span>
            </div>

            <div className="mt-5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#24733e]">
                Inquiries &amp; Outreach
              </span>
              <h3 className="mt-1 font-mono text-sm font-black text-[#111] break-all">
                priyashpagare26@gmail.com
              </h3>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#111]/75 sm:text-sm">
              Reach out directly for hackathons, technical discussions, or developer role openings.
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-2 pt-4 border-t border-[#111]/8">
            <InteractiveHoverButton
              href="mailto:priyashpagare26@gmail.com"
              text="Send an Email"
              hoverText="Compose Mail"
              variant="dark"
              fullWidth
              icon={<Mail size={16} />}
              hoverIcon={<ArrowUpRight size={14} />}
              className="py-3"
            />
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#111]/15 bg-[#f5f5f3] py-2 text-[11px] font-bold text-[#111]/70 hover:bg-[#111]/10"
            >
              {copied ? "✓ Copied to Clipboard" : "Copy Email Address"}
            </button>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------- about animations */

const ABOUT_CSS = `
@keyframes about-fade-up {
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes about-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-10px); }
}
@keyframes about-float-slow {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50%      { transform: translateY(-6px) rotate(3deg); }
}
@keyframes about-pulse-glow {
  0%, 100% { opacity: 0.08; }
  50%      { opacity: 0.15; }
}
.about-fade-in {
  opacity: 0;
  transform: translateY(28px);
}
.about-fade-in.about-visible {
  animation: about-fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.about-delay-1 { animation-delay: 0.1s !important; }
.about-delay-2 { animation-delay: 0.2s !important; }
.about-delay-3 { animation-delay: 0.3s !important; }

@media (prefers-reduced-motion: reduce) {
  .about-fade-in { opacity: 1; transform: none; }
  .about-fade-in.about-visible { animation: none; opacity: 1; transform: none; }
}
`

/* --------------------------------------------------------- about section */

function AboutSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const [resumeNotice, setResumeNotice] = React.useState<boolean>(false)

  React.useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const elements = section.querySelectorAll(".about-fade-in")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("about-visible")
          }
        })
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[#ebebea] pl-6 md:pl-12 lg:pl-16 xl:pl-20 py-20 text-[#111]"
      style={{
        paddingRight: "max(1.5rem, var(--pm-pad, 1.5rem))",
        backgroundImage:
          "linear-gradient(to right, rgba(17, 17, 17, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 17, 17, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <style>{ABOUT_CSS}</style>

      {/* Floating decorative code symbols */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <span
          className="absolute left-[8%] top-[12%] font-mono text-5xl font-bold text-[#5fb57a]/[0.07]"
          style={{ animation: "about-float 6s ease-in-out infinite" }}
        >
          {"</>"}
        </span>
        <span
          className="absolute right-[12%] top-[18%] font-mono text-4xl font-bold text-[#111]/[0.04]"
          style={{ animation: "about-float-slow 8s ease-in-out infinite 1s" }}
        >
          {"{ }"}
        </span>
        <span
          className="absolute bottom-[15%] left-[5%] font-mono text-3xl font-bold text-[#5fb57a]/[0.06]"
          style={{ animation: "about-float 7s ease-in-out infinite 2s" }}
        >
          {"//"}
        </span>
        <span
          className="absolute bottom-[20%] right-[6%] font-mono text-4xl font-bold text-[#111]/[0.04]"
          style={{ animation: "about-float-slow 9s ease-in-out infinite 0.5s" }}
        >
          {"=>"}
        </span>
        <div
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#5fb57a]"
          style={{ animation: "about-pulse-glow 5s ease-in-out infinite", opacity: 0.08, filter: "blur(80px)" }}
        />
        <div
          className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#5fb57a]"
          style={{ animation: "about-pulse-glow 6s ease-in-out infinite 2s", opacity: 0.06, filter: "blur(60px)" }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Section header badge */}
        <div className="about-fade-in mb-12 flex items-center gap-4">
          <span className="inline-block rounded-full border border-[#111]/15 bg-[#5fb57a] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#111]">
            About Me
          </span>
          <span className="h-px flex-1 bg-[#111]/10" />
        </div>

        {/* Two-column layout */}
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px]">
          {/* LEFT — developer introduction */}
          <div className="space-y-6">
            <h2 className="about-fade-in font-[Archivo_Black,Arial_Black,sans-serif] text-3xl font-black leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Turning Ideas Into Intelligent Digital Solutions.
            </h2>

            <p className="about-fade-in about-delay-1 max-w-xl text-base leading-relaxed text-[#111]/75">
              I&apos;m an <span className="font-bold text-[#111]">IT student</span> passionate about software development, artificial intelligence, and problem-solving. I enjoy building practical applications, exploring emerging technologies, and transforming ideas into meaningful digital products.
            </p>

            {/* Three primary CTA buttons */}
            <div className="about-fade-in about-delay-2 flex flex-wrap items-center gap-3 pt-2">
              <InteractiveHoverButton
                href="#projects"
                text="Explore My Projects"
                hoverText="See Work"
                variant="dark"
                icon={<FolderGit2 size={15} />}
                hoverIcon={<ArrowUpRight size={14} />}
                className="px-6 py-3"
              />

              <InteractiveHoverButton
                href="#connect-explore"
                text="Contact Me"
                hoverText="Get in Touch"
                variant="light"
                icon={<Mail size={15} />}
                className="px-6 py-3"
              />

              <InteractiveHoverButton
                href="/resume/Priyash_Pagare_Resume.pdf"
                download="Priyash_Pagare_Resume.pdf"
                text="Download Resume"
                hoverText="Get PDF"
                variant="green"
                icon={<FileText size={15} />}
                hoverIcon={<ArrowUpRight size={13} />}
                className="px-5 py-3"
              />
            </div>

            {/* Resume direct access confirmation */}
            {resumeNotice && (
              <div className="portfolio-card-hover rounded-xl border border-[#5fb57a]/40 bg-white p-4 shadow-sm text-xs text-[#111]/80">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 font-bold text-[#24733e]">
                    <CheckCircle2 size={15} />
                    Verified Resume Available Upon Direct Request
                  </div>
                  <button
                    type="button"
                    onClick={() => setResumeNotice(false)}
                    className="text-[#111]/40 hover:text-[#111]"
                  >
                    <X size={14} />
                  </button>
                </div>
                <p className="mt-1 text-[11px] text-[#111]/65">
                  To ensure current session academic details are accurate, please reach out via{" "}
                  <a href="mailto:priyashpagare26@gmail.com" className="font-bold underline text-[#111]">
                    priyashpagare26@gmail.com
                  </a>{" "}
                  or connect on LinkedIn for an updated PDF resume.
                </p>
              </div>
            )}

            <div className="about-fade-in about-delay-2 grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <div className="portfolio-card-hover rounded-xl border border-[#111]/10 bg-white/80 p-4 shadow-sm">
                <span className="block text-xs font-bold uppercase tracking-wider text-[#5fb57a]">
                  Core Focus
                </span>
                <span className="mt-1 block text-sm font-extrabold text-[#111]">
                  Problem Solving &amp; Algorithmic Thinking
                </span>
              </div>
              <div className="portfolio-card-hover rounded-xl border border-[#111]/10 bg-white/80 p-4 shadow-sm">
                <span className="block text-xs font-bold uppercase tracking-wider text-[#5fb57a]">
                  Engineering
                </span>
                <span className="mt-1 block text-sm font-extrabold text-[#111]">
                  AI Integration &amp; Web Systems
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT — interactive profile card */}
          <div className="about-fade-in about-delay-2">
            <TiltCard
              maxTilt={5}
              hoverScale={1.015}
              className="group overflow-hidden rounded-2xl border border-[#111]/10 bg-white p-6 shadow-[0_4px_32px_rgba(0,0,0,0.06)]"
            >
              <div className="pointer-events-none absolute -right-6 -top-4 font-mono text-[5.5rem] font-black leading-none text-[#5fb57a]/[0.05] transition-all duration-500 group-hover:text-[#5fb57a]/[0.1]">
                {"</>"}
              </div>
              <div className="pointer-events-none absolute -bottom-3 -left-2 font-mono text-4xl font-bold text-[#111]/[0.04] transition-all duration-500 group-hover:text-[#111]/[0.07]">
                {"{ }"}
              </div>

              {/* top accent bar */}
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#5fb57a] via-[#5fb57a]/60 to-transparent" />

              {/* avatar placeholder + name */}
              <div className="mb-5 flex items-center gap-4">
                <div className="relative flex h-14 w-14 flex-none items-center justify-center rounded-full border-2 border-[#5fb57a] bg-gradient-to-br from-[#111] to-[#262626] font-[Archivo_Black,Arial_Black,sans-serif] text-base font-black text-[#5fb57a] shadow-md transition-transform duration-300 group-hover:scale-105">
                  PP
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#5fb57a]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#111]" />
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-extrabold tracking-tight text-[#111]">
                    Priyash Pagare
                  </h3>
                  <p className="text-sm font-medium text-[#111]/55">
                    IT Student &amp; Aspiring Software Developer
                  </p>
                </div>
              </div>

              {/* divider */}
              <div className="mb-4 h-px w-full bg-[#111]/8" />

              {/* info rows */}
              <div className="space-y-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5fb57a]/10">
                    <MapPin size={15} className="text-[#5fb57a]" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#111]/35">
                      Location
                    </span>
                    <span className="text-sm font-bold text-[#111]">
                      Nashik, Maharashtra
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5fb57a]/10">
                    <GraduationCap size={15} className="text-[#5fb57a]" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#111]/35">
                      Status
                    </span>
                    <span className="text-sm font-bold text-[#111]">
                      IT Student &bull; B.Tech
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5fb57a]/10">
                    <Lightbulb size={15} className="text-[#5fb57a]" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#111]/35">
                      Interests
                    </span>
                    <span className="text-sm font-bold text-[#111]">
                      Software Dev, AI Systems, DSA
                    </span>
                  </div>
                </div>
              </div>

              {/* status indicator */}
              <div className="mt-5 flex items-center gap-2 rounded-full border border-[#5fb57a]/20 bg-[#5fb57a]/5 px-4 py-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5fb57a] opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#5fb57a]" />
                </span>
                <span className="text-xs font-bold text-[#24733e]">
                  Open to Software Dev &amp; AI Opportunities
                </span>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------ achievements section */

function AchievementsSection() {
  return (
    <Section id="achievements" label="Achievements">
      <div className="mb-10">
        <h2 className="font-[Archivo_Black,Arial_Black,sans-serif] text-3xl font-black uppercase tracking-tight text-[#111] sm:text-4xl md:text-5xl">
          ACHIEVEMENTS & HIGHLIGHTS
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#111]/60 sm:text-base">
          Key milestones, recognitions, and technical accomplishments earned through hands-on building and continuous learning.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACHIEVEMENTS.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className="portfolio-card-hover group bg-white rounded-2xl border border-[#111]/10 p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col gap-4"
            >
              {/* Category pill */}
              <span className="self-start rounded-full bg-[#5fb57a]/10 border border-[#5fb57a]/30 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#24733e]">
                {item.category}
              </span>

              {/* Icon */}
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#5fb57a]/30 bg-[#5fb57a]/15 text-[#24733e] transition-all duration-300 group-hover:border-[#5fb57a]/50 group-hover:bg-[#5fb57a] group-hover:text-[#111]">
                <Icon size={22} />
              </div>

              {/* Title */}
              <h3 className="font-[Archivo_Black,Arial_Black,sans-serif] text-base font-black text-[#111] leading-snug">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs leading-relaxed text-[#111]/70 sm:text-sm">
                {item.description}
              </p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

/* ------------------------------------------------ experience section */

function ExperienceSection() {
  return (
    <Section id="experience" label="Experience">
      <div className="mb-10">
        <h2 className="font-[Archivo_Black,Arial_Black,sans-serif] text-3xl font-black uppercase tracking-tight text-[#111] sm:text-4xl md:text-5xl">
          EXPERIENCE & CONTRIBUTIONS
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#111]/60 sm:text-base">
          Professional activities, development contributions, and collaborative engineering experiences.
        </p>
      </div>

      <div className="relative border-l-2 border-[#5fb57a]/40 pl-6 sm:pl-10 space-y-8">
        {EXPERIENCE_ITEMS.map((item) => (
          <div key={item.title} className="relative group">
            {/* Timeline dot */}
            <span className="absolute -left-[33px] sm:-left-[49px] top-6 flex h-6 w-6 items-center justify-center rounded-full border-4 border-[#5fb57a] bg-white transition-transform duration-300 group-hover:scale-125 shadow-sm" />

            {/* Card */}
            <div className="portfolio-card-hover bg-white rounded-2xl border border-[#111]/10 p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] sm:p-7">
              {/* Top row: role badge + period */}
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="rounded-full border border-[#5fb57a]/30 bg-[#5fb57a]/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#24733e]">
                  {item.role}
                </span>
                <span className="rounded-full border border-[#111]/10 bg-[#f5f5f3] px-2.5 py-0.5 text-xs font-semibold text-[#111]/60">
                  {item.period}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-[Archivo_Black,Arial_Black,sans-serif] text-lg font-black tracking-tight text-[#111] sm:text-xl mb-2">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs leading-relaxed text-[#111]/70 sm:text-sm mb-4">
                {item.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 border-t border-[#111]/8 pt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#111]/10 bg-[#f5f5f3] px-2.5 py-0.5 text-[11px] font-semibold text-[#111]/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ============================================================ main export */

export default function PortfolioSections() {
  const [selectedProject, setSelectedProject] = React.useState<ProjectItem | null>(null)

  React.useEffect(() => {
    const onOpenProject = (e: Event) => {
      const projectId = (e as CustomEvent<{ projectId?: string }>).detail?.projectId
      if (!projectId) return
      const found = ALL_PROJECTS.find((p) => p.id === projectId)
      if (found) setSelectedProject(found)
    }
    window.addEventListener("portfolio:open-project", onOpenProject)
    return () => window.removeEventListener("portfolio:open-project", onOpenProject)
  }, [])

  return (
    <>
      {/* ───────────────────────────────────────────── ABOUT ─── */}
      <AboutSection />

      {/* ────────────────────────────────── TECHNICAL TOOLKIT ─── */}
      <Section id="skills" label="Technical Toolkit">
        <div className="mb-10">
          <h2 className="font-[Archivo_Black,Arial_Black,sans-serif] text-3xl font-black uppercase tracking-tight text-[#111] sm:text-4xl md:text-5xl">
            Technical Toolkit
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#111]/60 sm:text-base">
            Structured skillsets, programming languages, system concepts, and development tools I use to engineer digital products.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {TECHNICAL_TOOLKIT.map((category) => {
            const CategoryIcon = category.icon
            return (
              <div
                key={category.title}
                className="portfolio-card-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#111]/10 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] sm:p-7"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-[#5fb57a]/10 blur-2xl transition-all duration-500 group-hover:bg-[#5fb57a]/20" />

                <div>
                  {/* Category Header */}
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#5fb57a]/30 bg-[#5fb57a]/15 text-[#24733e] transition-all duration-300 group-hover:border-[#5fb57a]/50 group-hover:bg-[#5fb57a] group-hover:text-[#111]">
                      <CategoryIcon size={20} />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-wider text-[#24733e]">
                      {category.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold tracking-tight text-[#111]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#111]/60">
                    {category.tagline}
                  </p>

                  <div className="my-5 h-px w-full bg-[#111]/8" />

                  {/* Skills List */}
                  <div className="space-y-2">
                    {category.skills.map(({ name, icon: SkillIcon, level }) => (
                      <div
                        key={name}
                        className="portfolio-skill-hover group/item flex items-center justify-between rounded-xl border border-[#111]/8 bg-[#f7f7f5] px-3 py-2"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-6 w-6 flex-none items-center justify-center rounded-md bg-[#111]/5 text-[#24733e] transition-all duration-200 group-hover/item:bg-[#5fb57a]/25 group-hover/item:scale-110">
                            <SkillIcon size={13} />
                          </div>
                          <span className="text-xs font-semibold text-[#111]/80 transition-colors duration-200 group-hover/item:text-[#111] sm:text-sm">
                            {name}
                          </span>
                        </div>
                        <span className="rounded-full border border-[#5fb57a]/30 bg-[#5fb57a]/15 px-2 py-0.5 font-mono text-[9px] font-bold text-[#24733e]">
                          {level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Section>

      {/* ───────────────────────────────────── SELECTED WORK ─── */}
      <Section id="projects" label="Selected Work">
        <div className="mb-10">
          <h2 className="font-[Archivo_Black,Arial_Black,sans-serif] text-3xl font-black uppercase tracking-tight text-[#111] sm:text-4xl md:text-5xl">
            SELECTED PROJECTS
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#111]/60 sm:text-base">
            Practical software projects built to solve genuine engineering, analytics, and workflow problems.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {ALL_PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenDetails={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      </Section>

      {/* ───────────────────────────────── PROJECT DETAIL MODAL ─── */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* ────────────────────────── ACHIEVEMENTS & HIGHLIGHTS ─── */}
      <AchievementsSection />

      {/* ───────────────────────── EXPERIENCE & CONTRIBUTIONS ─── */}
      <ExperienceSection />

      {/* ───────────────────────────── DEVELOPMENT JOURNEY ─── */}
      <JourneySection />

      {/* ─────────────────────────── CURRENTLY EXPLORING ─── */}
      <Section id="exploring" label="Learning & Research">
        <div className="mb-10">
          <h2 className="font-[Archivo_Black,Arial_Black,sans-serif] text-3xl font-black uppercase tracking-tight text-[#111] sm:text-4xl md:text-5xl">
            ALWAYS LEARNING. ALWAYS BUILDING.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#111]/60 sm:text-base">
            Active technical research, algorithmic exploration, and engineering concepts currently shaping my development journey.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CURRENTLY_EXPLORING.map(({ title, tagline, icon: Icon }) => (
            <div
              key={title}
              className="portfolio-card-hover group rounded-2xl border border-[#111]/10 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-[#111]/10 bg-[#f5f5f3] text-[#24733e] transition-colors group-hover:border-[#5fb57a]/40 group-hover:bg-[#5fb57a]/20">
                  <Icon size={20} />
                </div>
                <h4 className="text-base font-extrabold text-[#111] group-hover:text-[#24733e]">
                  {title}
                </h4>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#111]/70 sm:text-sm">
                {tagline}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ────────────────────────────── CONNECT & EXPLORE ─── */}
      <ConnectExploreSection />

      {/* ─────────────────────────────────────── EDUCATION ─── */}
      <Section id="education" label="Education">
        <div className="portfolio-card-hover overflow-hidden rounded-2xl border border-[#111]/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="relative border-l-2 border-[#5fb57a]/40 pl-6 sm:pl-8">
            <span className="absolute -left-[9px] top-0.5 h-4 w-4 rounded-full border-4 border-[#5fb57a] bg-white" />
            
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5fb57a]/15 px-3 py-1 text-xs font-extrabold text-[#24733e]">
                <GraduationCap size={15} />
                Bachelor of Technology (B.Tech)
              </span>
              <span className="rounded-full border border-[#111]/10 px-2.5 py-0.5 text-xs font-semibold text-[#111]/60">
                Session 2026–2027
              </span>
            </div>

            <h3 className="text-xl font-black tracking-tight text-[#111] sm:text-2xl">
              Information Technology
            </h3>
            
            <p className="mt-1 text-sm font-bold text-[#111]/80 sm:text-base">
              Karmaveer Adv. Baburao Ganpatrao Thakare College of Engineering
            </p>
            
            <div className="mt-2 flex items-center gap-2 text-xs font-medium text-[#111]/55 sm:text-sm">
              <MapPin size={14} className="text-[#5fb57a]" />
              <span>Nashik, Maharashtra</span>
              <span>&bull;</span>
              <span className="font-semibold text-[#24733e]">Currently Pursuing</span>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#111]/70 sm:text-sm">
              Pursuing a degree in Information Technology with rigorous coursework in computer science foundations, data structures &amp; algorithms, object-oriented systems, database management, and hands-on application engineering.
            </p>
          </div>
        </div>
      </Section>

      {/* ────────────────────────────────────────── FOOTER ─── */}
      <footer
        className="border-t border-[#111]/10 bg-[#ebebea] pl-6 md:pl-12 lg:pl-16 xl:pl-20 py-14 text-center text-xs text-[#111]/60"
        style={{
          paddingRight: "max(1.5rem, var(--pm-pad, 1.5rem))",
          backgroundImage:
            "linear-gradient(to right, rgba(17, 17, 17, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 17, 17, 0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6">
          {/* Quick Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-[#111]/75">
            <a href="#about" className="hover:text-[#24733e] transition-colors">About</a>
            <span>&bull;</span>
            <a href="#skills" className="hover:text-[#24733e] transition-colors">Skills</a>
            <span>&bull;</span>
            <a href="#projects" className="hover:text-[#24733e] transition-colors">Projects</a>
            <span>&bull;</span>
            <a href="#achievements" className="hover:text-[#24733e] transition-colors">Achievements</a>
            <span>&bull;</span>
            <a href="#experience" className="hover:text-[#24733e] transition-colors">Experience</a>
            <span>&bull;</span>
            <a href="#journey" className="hover:text-[#24733e] transition-colors">Journey</a>
            <span>&bull;</span>
            <a href="#connect-explore" className="hover:text-[#24733e] transition-colors">Connect</a>
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/priyash0001"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111]/15 bg-white text-[#111]/70 shadow-sm transition-all hover:scale-110 hover:border-[#5fb57a] hover:bg-[#5fb57a] hover:text-[#111]"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/priyash-pagare-188669382"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111]/15 bg-white text-[#111]/70 shadow-sm transition-all hover:scale-110 hover:border-[#5fb57a] hover:bg-[#5fb57a] hover:text-[#111]"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href="mailto:priyashpagare26@gmail.com"
              aria-label="Direct Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111]/15 bg-white text-[#111]/70 shadow-sm transition-all hover:scale-110 hover:border-[#5fb57a] hover:bg-[#5fb57a] hover:text-[#111]"
            >
              <Mail size={18} />
            </a>
          </div>

          <p className="font-[Archivo_Black,Arial_Black,sans-serif] text-sm uppercase tracking-wider text-[#111]">
            Designed and Built with Curiosity &amp; Code.
          </p>

          <p className="text-[11px] text-[#111]/50">
            &copy; <DynamicYear /> Priyash Pagare &middot; Crafted with Next.js, React, Tailwind CSS &amp; shadcn/ui
          </p>
        </div>
      </footer>
    </>
  )
}
