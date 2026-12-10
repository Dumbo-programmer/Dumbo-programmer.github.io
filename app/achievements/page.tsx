import type { Metadata } from "next";
import AchievementsSection from "@/components/main/AchievementsSection";
import SectionPage from "@/components/main/SectionPage";
import { createSectionMetadata } from "@/utils/sectionMetadata";

export const metadata: Metadata = createSectionMetadata({
  title: "Achievements — Physics Olympiad, Research & Awards",
  description:
    "Awards and achievements of Tawhid Bin Omar: BdPhO National Champion, PHIGA #1 worldwide, Physics Cup 2026 Bronze, NASA Space Apps Challenge 2026 Global Finalist, published research, and more.",
  path: "/achievements",
  keywords: [
    "Tawhid Bin Omar achievements",
    "BdPhO National Champion",
    "PHIGA worldwide",
    "Physics Cup 2026",
    "NASA Space Apps Challenge finalist",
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
