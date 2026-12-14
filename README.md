# Priyash Pagare – Portfolio

An interactive, animated portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui**.

Showcases Priyash Pagare's profile as an Information Technology student — featuring an interactive mascot hero, skills, projects, education, and more.

---

## 📁 Project Structure

```
mascot-portfolio/
├── app/
│   ├── favicon.ico
│   ├── globals.css              # Custom font imports & reset
│   ├── layout.tsx               # Root app layout (metadata)
│   └── page.tsx                 # Main page: hero + portfolio sections
├── components/
│   └── ui/
│       ├── button.tsx           # shadcn button component
│       ├── demo.tsx             # Demo wrapper
│       ├── mascot-portfolio-hero.tsx  # Interactive mascot hero component
│       └── portfolio-sections.tsx     # About, Skills, Projects, Education, etc.
├── lib/
│   └── utils.ts                 # Utility functions (cn helper)
├── public/                      # Static assets & images
├── start-dev.bat                # One-click Windows starter script
├── package.json
├── tsconfig.json
└── components.json              # shadcn configuration
```

---

## 🚀 How to Run the Project

### Option 1: Double-Click Launcher (Windows)
Double-click **`start-dev.bat`** in the project folder. It will launch the development server and open `http://localhost:3000` in your default browser.

### Option 2: Terminal / PowerShell
```powershell
cd C:\Users\pagar\.gemini\antigravity\scratch\mascot-portfolio
npm run dev
```
Then visit [http://localhost:3000](http://localhost:3000).

---

## 🎨 Sections

| Section | Description |
|---|---|
| **Hero** | Animated mascot poster with name, disciplines, and clickable speech bubbles |
| **About Me** | Bio, location, quick facts card |
| **Skills & Learning** | Programming languages (C, C++, Python), DSA topics, development skills |
| **Projects** | AI-Powered Hint Assistant, PRISM, TradeX, RailPulse |
| **Education** | KBT College of Engineering, Nashik |
| **Interests** | AI, Software Dev, DSA, Web Dev, UI/UX, and more |
| **Career Objective** | Software development & AI career goals |
| **Connect** | GitHub links and contact placeholder |

---

## 🎨 Customizing the Hero

Edit props in [`app/page.tsx`](app/page.tsx):

| Prop | Description | Example |
|---|---|---|
| `year` | First headline word/year | `"2026"` |
| `initials` | Initials or short tag | `"PP"` |
| `discipline` | Sub-label in the index pill | `"IT · Software Dev"` |
| `services` | Items along the bottom | `["Software Development", "AI / ML", ...]` |
| `greetings` | Phrases on clicking the mascot | `["Hi! I'm Priyash 👋", ...]` |
| `accent` | Accent color hex code | `"#5fb57a"` |
| `paper` | Background paper tone | `"#ebebea"` |
| `ink` | Text & stroke color | `"#111111"` |

---

## 👤 About Priyash Pagare

- **Field:** Information Technology
- **Location:** Nashik, Maharashtra, India
- **GitHub:** [github.com/priyash0001](https://github.com/priyash0001)
- **Interests:** Software Development, AI, DSA, Web Development, Problem Solving
