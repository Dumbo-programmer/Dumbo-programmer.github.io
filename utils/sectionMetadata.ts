import type { Metadata } from "next";

const SITE_URL = "https://tawhid.is-a.dev";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

interface SectionMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function createSectionMetadata({
  title,
  description,
  path,
  keywords = [],
}: SectionMetadataOptions): Metadata {
  const url = `${SITE_URL}${path}`;
  const socialTitle = `${title} — Tawhid Bin Omar`;

  return {
    title,
    description,
    keywords,
    authors: [{ name: "Tawhid Bin Omar", url: SITE_URL }],
    creator: "Tawhid Bin Omar",
    publisher: "Tawhid Bin Omar",
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: "Tawhid Bin Omar — Open Problem Solving Library",
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: socialTitle,
        },
      ],
      locale: "en_US",
      type: "website",
      countryName: "Bangladesh",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [OG_IMAGE],
      creator: "@tawhid_omar",
    },
    category: "education",
    other: {
      "geo.country": "BD",
      "content-language": "en, bn",
    },
  };
}
