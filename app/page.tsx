import MascotPortfolioHero from "@/components/ui/mascot-portfolio-hero"

export default function Home() {
  return (
    <main>
      <MascotPortfolioHero
        index="01/01"
        discipline="UI/UX · AI/ML"
        tagline="Make it meaningful"
        collection={["Selected", "Works"]}
        reel={["Portfolio @ 2026", "UI/UX · Data Science"]}
        year="2026"
        initials="PP"
        badge="Hire me"
        line2="Portfolio"
        line3="Design"
        word="Work"
        verticalTag="Visual"
        bracketed="S"
        seekingLabel="Seeking*"
        seeking="UI / AI roles"
        services={["UI/UX Design", "Data Science", "AI / ML", "Problem Solving"]}
        greetings={[
          "Hi! I'm Priyash 👋",
          "Let's build something amazing!",
          "Open to UI/UX & AI roles.",
          "Okay, you can stop clicking me :)",
        ]}
        accent="#5fb57a"
        paper="#ebebea"
        ink="#111111"
      />
    </main>
  )
}
