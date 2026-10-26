# Priyash Pagare – Mascot Portfolio

An interactive, animated portfolio hero built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**.

---

## 📁 Project Structure

```
mascot-portfolio/
├── app/
│   ├── favicon.ico
│   ├── globals.css              # Custom font imports & reset
│   ├── layout.tsx               # Root app layout
│   └── page.tsx                 # Main portfolio page utilizing MascotPortfolioHero
├── components/
│   └── ui/
│       ├── button.tsx           # shadcn button component
│       ├── demo.tsx             # Demo wrapper
│       └── mascot-portfolio-hero.tsx # The interactive mascot hero component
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
Double-click [**`start-dev.bat`**](file:///C:/Users/pagar/.gemini/antigravity/scratch/mascot-portfolio/start-dev.bat) in the project folder. It will launch the development server and open `http://localhost:3000` in your default browser automatically.

### Option 2: Terminal / PowerShell
Open your terminal and run:
```powershell
cd C:\Users\pagar\.gemini\antigravity\scratch\mascot-portfolio
npm run dev
```
Then visit [http://localhost:3000](http://localhost:3000).

---

## 🎨 Customizing the Component

You can edit props directly inside [`app/page.tsx`](file:///C:/Users/pagar/.gemini/antigravity/scratch/mascot-portfolio/app/page.tsx):

| Prop | Description | Example |
|---|---|---|
| `year` | First headline word/year | `"2026"` |
| `initials` | Initials or short tag | `"PP"` |
| `discipline` | Sub-label in the index pill | `"UI/UX · AI/ML"` |
| `services` | List of items along the bottom | `["UI/UX Design", "AI / ML", "Data Science"]` |
| `greetings` | Phrases spoken on clicking the mascot | `["Hi! I'm Priyash 👋", ...]` |
| `accent` | Accent color hex code | `"#5fb57a"` |
| `paper` | Background paper tone | `"#ebebea"` |
| `ink` | Text & stroke color | `"#111111"` |
