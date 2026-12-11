import type { Metadata } from "next";
import Projects from "@/components/main/Projects";
import SectionPage from "@/components/main/SectionPage";
import Skills from "@/components/main/Skills";
import { createSectionMetadata } from "@/utils/sectionMetadata";

export const metadata: Metadata = createSectionMetadata({
  title: "Projects — 250+ Games, Apps, STEM Tools & Open-Source Libraries",
  description:
    "Selected projects by Tawhid Bin Omar from 250+ built over 9 years: DeadBoot (68th at Hack Club Harvest), Pyxl Chronicles, Rust libraries with 15,000+ downloads, Calcora STEM tools and math engine used by 15,000+ people and 1,000+ university students, NASA Space Apps 2025 Exoplanet Detection AI, AstraFlame with Team Agnishikha — NASA Space Apps 2026 Global Finalists, Dev.to writing, Grepper answers, and more.",
  path: "/projects",
  keywords: [
    "Tawhid Bin Omar projects",
    "250+ projects",
    "Rust libraries",
    "DeadBoot",
    "DeadBoot Hack Club Harvest 68th",
    "Pyxl Chronicles",
    "Calcora",
    "Calcora math engine",
    "STEM tools 15k users",
    "Dev.to technical writing",
    "Grepper developer answers",
    "NASA Space Apps 2025",
    "Exoplanet Detection AI",
    "AstraFlame",
    "Team Agnishikha",
    "NASA Space Apps 2026 Global Finalists",
    "microgravity combustion",
    "Prothom Alo Gonit Ishkul",
    "game development",
    "open-source software",
    "PlayNux",
    "Vocal Guard",
    "IK Solver",
    "software engineer Bangladesh",
  ],
});

export default function ProjectsPage() {
  return (
    <SectionPage
      title="Projects"
      description="Software, games, research tools, and open-source libraries built by Tawhid Bin Omar — from Rust crates and browser experiments to indie games and educational platforms."
      path="/projects"
      eyebrow="Portfolio"
    >
      <Skills />
      <Projects showAllByDefault />
    </SectionPage>
  );
}
