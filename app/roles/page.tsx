import type { Metadata } from "next";
import Research from "@/components/main/Research";
import SectionPage from "@/components/main/SectionPage";
import { createSectionMetadata } from "@/utils/sectionMetadata";

export const metadata: Metadata = createSectionMetadata({
  title: "Roles & Leadership — STEM Education, Gonit Ishkul, Robotics & Writing",
  description:
    "Leadership and teaching roles of Tawhid Bin Omar: President of the Josephite Math Club (6 national events, 15,000+ attendees, 500+ students trained), Founder of the Open Problem Solving Library with Dr. MAH Khan (BUET), Academic Team Member at Ongko, Co-Founder of Team Nokkhotropoth, Physics Olympiad Core Trainer at TEMS Academy, Head of IT at Prothom Alo Gonit Ishkul, Technical Writer at Dev.to, and more.",
  path: "/roles",
  keywords: [
    "Tawhid Bin Omar roles",
    "Josephite Math Club President",
    "Open Problem Solving Library founder",
    "Dr. MAH Khan BUET",
    "Ongko core member",
    "Team Nokkhotropoth Hack Club",
    "MIT licensed assistive robotics",
    "Physics Olympiad Trainer",
    "TEMS Academy paid trainer",
    "Prothom Alo Gonit Ishkul Head of IT",
    "Dev.to technical writer",
    "Pyxl Chronicles",
    "Praxis Phasor",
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
