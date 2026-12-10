import type { Metadata } from "next";
import Contact from "@/components/main/Contact";
import SectionPage from "@/components/main/SectionPage";
import { createSectionMetadata } from "@/utils/sectionMetadata";

export const metadata: Metadata = createSectionMetadata({
  title: "Contact — Collaborations, Research & STEM Education",
  description:
    "Contact Tawhid Bin Omar for research collaborations, STEM education projects, software development, Olympiad training, writing, and speaking opportunities.",
  path: "/contact",
  keywords: [
    "contact Tawhid Bin Omar",
    "research collaboration Bangladesh",
    "STEM education collaboration",
    "software development contact",
    "Olympiad training",
    "physics research",
    "speaking opportunities",
  ],
});

export default function ContactPage() {
  return (
    <SectionPage
      title="Contact"
      description="For collaborations, research conversations, STEM education work, or questions about free learning resources."
      path="/contact"
      eyebrow="Get in Touch"
    >
      <Contact showHeading={false} />
    </SectionPage>
  );
}
