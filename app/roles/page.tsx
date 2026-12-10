import type { Metadata } from "next";
import Research from "@/components/main/Research";
import SectionPage from "@/components/main/SectionPage";
import { createSectionMetadata } from "@/utils/sectionMetadata";

export const metadata: Metadata = createSectionMetadata({
  title: "Roles & Leadership — Physics Education, STEM & Game Development",
  description:
    "Leadership and teaching roles of Tawhid Bin Omar: President of the Josephite Math Club, Physics Olympiad Trainer at TEMS Academy, Lead Game Developer at Pyxl Chronicles, developer at Praxis, and more.",
  path: "/roles",
  keywords: [
    "Tawhid Bin Omar roles",
    "Josephite Math Club President",
    "Physics Olympiad Trainer",
    "TEMS Academy",
    "Pyxl Chronicles",
    "Praxis Phasor",
    "Team Nokkhotropoth",
    "STEM education leadership",
    "student leadership Bangladesh",
  ],
});

export default function RolesPage() {
  return (
    <SectionPage
      title="Roles & Leadership"
      description="Current and past leadership in mathematics education, physics outreach, game development, robotics-for-good, and open STEM learning."
      path="/roles"
      eyebrow="Experience"
    >
      <Research showHeading={false} />
    </SectionPage>
  );
}
