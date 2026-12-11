"use client";

import React from "react";
import ResearchCard from "../sub/ResearchCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { impact } from "@/constants/profile";

const researchData: {
  typeA?: "image" | "video";
  src: string;
  title: string;
  sub: string;
  description: string;
  tags?: string[];
  link?: string;
  linkLabel?: string;
  repo?: string;
  repoLabel?: string;
  secondaryLink?: string;
  secondaryLinkLabel?: string;
}[] = [
  {
    typeA: "image",
    src: "/JMC_new.png",
    title: "Josephite Math Club — President",
    link: "https://josephitemathc.netlify.app/",
    linkLabel: "Visit the club",
    sub: "President (2026) · Vice President (2024) · Member (2022–2027)",
    description:
      "One of the biggest math clubs in the country. Directed 6 national events reaching 15,000+ people, including the 8th Josephite Math Mania with 5,000+ participants across 22 events. Built a 60,000+ reader community and trained 500+ students across 9+ workshops — 300+ of whom earned national medals. Raised $12,000+ in sponsors and authored 1,000+ problems plus 32+ articles and handouts.",
    tags: [
      "Leadership",
      "Mathematics",
      "Olympiad training",
      "15,000+ attendees",
      "60,000+ readers",
    ],
  },
  {
    typeA: "image",
    src: "/ongko.png",
    title: "Ongko — Academic Team Member",
    link: "#",
    sub: "Academic Team Member · one of the biggest STEM nonprofits in Bangladesh",
    description:
      "Core member of one of Bangladesh's largest STEM nonprofits. Authored 50+ advanced mathematics and physics problems used by 16,000+ students in national events, and helped run academic excellence programs across math and physics cohorts.",
    tags: [
      "STEM nonprofit",
      "Math Olympiad",
      "Physics Olympiad",
      "16,000+ students",
    ],
  },
  {
    typeA: "image",
    src: "/openproblem.png",
    title: "Open Problem Solving Library — Founder",
    link: "https://tawhid.is-a.dev/notes",
    linkLabel: "Browse the library",
    repo: "https://github.com/Dumbo-programmer/Dumbo-programmer.github.io",
    repoLabel: "Site source on GitHub",
    sub: "Founder · with Dr. MAH Khan, Head of Mathematics, BUET",
    description:
      "Founded a free, open-access STEM library with Dr. MAH Khan, Head of Mathematics at BUET. Authored 50+ advanced mathematics and physics problems used by 500+ users across Bangladesh, and created STEM handouts supervised by Dr. MAH Khan for students across the country.",
    tags: [
      "Open Educational Resources",
      "Mathematics",
      "Physics",
      "500+ users",
    ],
  },
  {
    typeA: "image",
    src: "/teamnk.png",
    title: "Team Nokkhotropoth",
    link: "https://github.com/Dumbo-programmer?tab=repositories&q=robot",
    linkLabel: "Robotics repositories",
    sub: "Co-Founder & Head of Mechanical Design",
    description:
      "Co-founded a 13-member assistive-robotics startup with Hack Club. Engineered 10+ MIT-licensed devices, shipped them to 50+ clinics, raised $3,000+, trained 60+ students, and co-hosted an international event.",
    tags: [
      "Robotics",
      "Assistive Technology",
      "MIT License",
      "Hack Club",
      "Mechanical Design",
    ],
  },
  {
    typeA: "image",
    src: "/pyxl.png",
    title: "Pyxl Chronicles",
    link: "https://pyxl-chronicles.itch.io",
    sub: "Lead Game Developer",
    description:
      "Led a 6-developer studio that launched an indie horror game with 230+ early players, using a custom engine with AI systems, procedural generation, and 50–80% performance gains. The engine powered 4 additional trending Android games with 10k+ active players combined.",
    tags: ["Game Development", "Custom Engine", "AI", "Performance", "Android"],
  },
  {
    typeA: "image",
    src: "/gonit.png",
    title: "Prothom Alo Gonit Ishkul",
    link: "https://gonit-solving.netlify.app/",
    linkLabel: "Open the platform",
    sub: "Head of IT",
    description:
      "Maintain a bilingual math problem-solving platform as Head of IT, with 100+ auto-gradable problems, timed tests, instant rational-answer grading, saved reviews, leaderboards, contests, and offline support in Bangla and English.",
    tags: ["Mathematics Education", "React", "TypeScript", "Bangla + English"],
  },
  {
    typeA: "image",
    src: "/praxis.png",
    title: "Praxis, Phasor",
    sub: "Developer",
    link: "https://phasor.site",
    description:
      "Developer at Praxis, the experimental physics wing of Phasor — a free, youth-led non-profit built by students who represented Bangladesh at the IPhO and APhO to make self-learning physics organized and accessible. Helped create and improve the pendulum simulation, and is currently implementing more browser-based experiments alongside live equations and worked past papers.",
    tags: ["Physics Education", "Browser Simulations", "Non-profit", "Open Learning"],
  },
  {
    typeA: "image",
    src: "/tems.png",
    title: "TEMS Academy of Olympiad Math & Science",
    link: "https://github.com/Dumbo-programmer/TEMS-Academy-Website",
    linkLabel: "View the academy site",
    repo: "https://github.com/Dumbo-programmer/TEMS-Academy-Website",
    sub: "Physics Olympiad Core Trainer (paid · 6 hr/wk · 8 wk/yr · ongoing)",
    description:
      "Paid core trainer role at TEMS Academy of Olympiad Math & Science, teaching physics Olympiad problem solving and conceptual foundations across mechanics, electromagnetism, thermodynamics, and modern physics. Trained 500+ students in 9+ workshops, with 300+ going on to earn national medals. Also build and maintain the public academy platform.",
    tags: [
      "Physics Olympiad",
      "Teaching",
      "Problem Solving",
      "STEM Education",
      "Paid role",
      "Academy platform",
    ],
  },
  {
    typeA: "image",
    src: "/dev.png",
    title: "Dev.to — Technical Writer",
    link: "https://dev.to/dumboprogrammer",
    linkLabel: "Read on Dev.to",
    sub: "Technical Writer (5+ years)",
    description:
      "Published 50+ technical articles on one of the largest community-driven developer platforms, reaching 93,000+ readers and explaining programming and debugging concepts to a global audience. 2,200+ followers; 95,668 post views; 1,047 reactions; 142 comments across 56 posts.",
    tags: [
      "Technical Writing",
      "Developer Education",
      "JavaScript",
      "Python",
      "Debugging",
    ],
  },
];

interface Props {
  showHeading?: boolean;
}

const Research = ({ showHeading = true }: Props) => {
  return (
    <section
      className="py-16 sm:py-20"
      id="current-roles"
      aria-labelledby={showHeading ? "roles-heading" : undefined}
    >
      <div className="section-shell">
        {showHeading && (
          <SectionHeading
            id="roles-heading"
            title="Roles & Leadership"
            description={`${impact.mathClubEvents} national events with ${impact.mathClubAttendees.toLocaleString()}+ attendees, ${impact.studentsTrained}+ students trained, and a ${impact.mathClubReaders.toLocaleString()}+ reader community.`}
            className="mb-10"
          />
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {researchData.map((research, index) => (
            <Reveal key={research.title} className="h-full" delay={index * 0.06}>
              <ResearchCard
                src={research.src}
                title={research.title}
                sub={research.sub}
                description={research.description}
                typeA={research.typeA}
                tags={research.tags}
                link={research.link}
                linkLabel={research.linkLabel}
                repo={research.repo}
                repoLabel={research.repoLabel}
                secondaryLink={research.secondaryLink}
                secondaryLinkLabel={research.secondaryLinkLabel}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
