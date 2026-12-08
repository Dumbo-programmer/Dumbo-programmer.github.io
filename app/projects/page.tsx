import type { Metadata } from "next";
import Projects from "@/components/main/Projects";
import SectionPage from "@/components/main/SectionPage";
import Skills from "@/components/main/Skills";
import { createSectionMetadata } from "@/utils/sectionMetadata";

export const metadata: Metadata = createSectionMetadata({
  title: "Projects — Games, Apps, Rust Libraries & Open-Source Tools",
  description:
    "Selected software projects by Tawhid Bin Omar: DeadBoot, Pyxl Chronicles, Rust libraries with 15,000+ downloads, PlayNux, Vocal Guard, Concept Vector, IK Solver, and more.",
  path: "/projects",
  keywords: [
    "Tawhid Bin Omar projects",
    "Rust libraries",
    "DeadBoot",
    "Pyxl Chronicles",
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
