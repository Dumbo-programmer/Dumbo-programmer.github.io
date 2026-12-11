import type { Metadata } from "next";
import AchievementsSection from "@/components/main/AchievementsSection";
import SectionPage from "@/components/main/SectionPage";
import { createSectionMetadata } from "@/utils/sectionMetadata";

export const metadata: Metadata = createSectionMetadata({
  title: "Achievements — Physics Olympiad, NASA Space Apps, Chemistry & Research",
  description:
    "Awards and achievements of Tawhid Bin Omar: BdPhO National Champion, PHIGA #1 worldwide, Physics Cup 2026 Bronze, NASA Space Apps Challenge 2026 Global Finalists with AstraFlame for Team Agnishikha, NASA Space Apps Challenge 2025 Exoplanet Detection AI, Hack Club Harvest 68th place with DeadBoot, Bangladesh Chemistry Olympiad and Stockholm Junior Water Prize national finalist, Queen's Commonwealth Silver Award, published research, and more.",
  path: "/achievements",
  keywords: [
    "Tawhid Bin Omar achievements",
    "BdPhO National Champion",
    "PHIGA worldwide",
    "Physics Cup 2026",
    "AstraFlame NASA Space Apps 2026",
    "Team Agnishikha",
    "NASA Space Apps Challenge 2026 Global Finalists",
    "NASA Space Apps Challenge 2025 Exoplanet Detection AI",
    "Hack Club Harvest 68th place",
    "DeadBoot Hack Club Harvest",
    "Bangladesh Chemistry Olympiad finalist",
    "BDOC national finalist",
    "Stockholm Junior Water Prize national finalist",
    "Queen's Commonwealth Silver Award",
    "physics olympiad Bangladesh",
    "research awards",
    "student achievements",
  ],
});

export default function AchievementsPage() {
  return (
    <SectionPage
      title="Achievements"
      description="Competition results, research milestones, honours, and the full certificate archive."
      path="/achievements"
      eyebrow="Recognition"
    >
      <AchievementsSection showHeading={false} />
    </SectionPage>
  );
}
