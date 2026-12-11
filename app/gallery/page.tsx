import type { Metadata } from "next";
import PhotoGallery from "@/components/main/PhotoGallery";
import SectionPage from "@/components/main/SectionPage";
import { createSectionMetadata } from "@/utils/sectionMetadata";

export const metadata: Metadata = createSectionMetadata({
  title: "Gallery — Teaching, Mentoring & STEM Outreach in Bangladesh",
  description:
    "Photos of Tawhid Bin Omar leading mathematics, physics, and STEM sessions in Dhaka, Bangladesh — classroom workshops, Olympiad mentorship, outreach events, Team Nokkhotropoth robotics, CanSat competition, Josephite Math Club leadership, and the 8th Josephite Math Mania.",
  path: "/gallery",
  keywords: [
    "Tawhid Bin Omar gallery",
    "STEM outreach Bangladesh",
    "mathematics workshop Dhaka",
    "physics demonstration Bangladesh",
    "Olympiad mentorship",
    "Josephite Math Mania",
    "Team Nokkhotropoth",
    "autonomous drone Bangladesh",
    "CanSat competition United International University",
    "Josephite Math Club President",
    "Josephite Math Club Vice President",
    "BDOAA national event",
    "teaching photos",
    "Bangladesh education",
  ],
});

export default function GalleryPage() {
  return (
    <SectionPage
      title="Gallery"
      description="A visual archive of teaching, mentoring, and problem-solving sessions across Dhaka, Bangladesh."
      path="/gallery"
      eyebrow="In Action"
    >
      <PhotoGallery />
    </SectionPage>
  );
}
