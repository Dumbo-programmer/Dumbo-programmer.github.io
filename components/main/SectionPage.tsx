import type { ReactNode } from "react";
import Link from "next/link";

interface Props {
  title: string;
  description: string;
  path: string;
  eyebrow?: string;
  children: ReactNode;
}

const SectionPage = ({
  title,
  description,
  path,
  eyebrow = "Portfolio",
  children,
}: Props) => {
  const url = `https://tawhid.is-a.dev${path}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    "url": url,
    "name": `${title} — Tawhid Bin Omar`,
    "description": description,
    "inLanguage": "en",
    "isPartOf": { "@id": "https://tawhid.is-a.dev/#website" },
    "about": { "@id": "https://tawhid.is-a.dev/#person" },
    "author": { "@id": "https://tawhid.is-a.dev/#person" },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://tawhid.is-a.dev",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": title,
          "item": url,
        },
      ],
    },
  };

  return (
    <main
      id="main-content"
      className="relative min-h-screen w-full pb-20 pt-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="section-shell">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-gray-500">
          <Link href="/" className="transition-colors hover:text-purple-300">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <span className="text-gray-300">{title}</span>
        </nav>

        <header className="mb-10 text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="section-title mt-4">{title}</h1>
          <p className="section-subtitle mx-auto">{description}</p>
        </header>
      </div>

      {children}
    </main>
  );
};

export default SectionPage;
