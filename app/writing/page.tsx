import type { Metadata } from "next";
import SectionPage from "@/components/main/SectionPage";
import Writing from "@/components/main/Writing";
import { createSectionMetadata } from "@/utils/sectionMetadata";

export const metadata: Metadata = createSectionMetadata({
  title: "Writing — Poetry, Essays & Short Stories",
  description:
    "Poetry, essays, and short stories by Tawhid Bin Omar on love, loss, belonging, philosophy, and the people who shape us.",
  path: "/writing",
  keywords: [
    "Tawhid Bin Omar writing",
    "poetry by Tawhid Bin Omar",
    "Bangladeshi poet",
    "essays",
    "short stories",
    "love poetry",
    "philosophical writing",
    "Queen's Commonwealth Essay Competition",
  ],
});

export default function WritingPage() {
  return (
    <SectionPage
      title="Writing"
      description="Poetry, essays, and short stories on love, loss, belonging, philosophy, and the people who shape us."
      path="/writing"
      eyebrow="Journal"
    >
      <Writing showHeading={false} />
    </SectionPage>
  );
}
