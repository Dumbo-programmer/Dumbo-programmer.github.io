// app/page.tsx

import Hero from "@/components/main/Hero";
import TabbedPortfolio from "@/components/main/TabbedPortfolio";

import type { Metadata } from "next";
import { allPhotos } from "@/constants/gallery";
import { impact, profile } from "@/constants/profile";

const homeDescription = `Problem solver, programmer, and STEM educator from Dhaka, Bangladesh. ${impact.projectsBuilt}+ projects over ${impact.yearsBuilding} years, STEM tools used by ${impact.toolUsers.toLocaleString()}+ people, a math engine used by ${impact.mathEngineStudents.toLocaleString()}+ university students, and the Open Problem Solving Library serving ${impact.libraryStudents.toLocaleString()}+ users. ${impact.grepperDevelopers.toLocaleString()}+ developers helped via Grepper and ${impact.devtoArticles}+ technical articles reaching ${impact.devtoReaders.toLocaleString()}+ readers on Dev.to.`;

export const metadata: Metadata = {
  title: "Tawhid Bin Omar — Problem Solver, Programmer & STEM Educator",
  description: homeDescription,
  keywords: [
    "Tawhid Bin Omar",
    "Dumbo-programmer",
    "Bangladesh problem solver",
    "programmer portfolio",
    "STEM educator Bangladesh",
    "Open Problem Solving Library",
    "Josephite Math Club President",
    "Ongko core member",
    "Team Nokkhotropoth Hack Club",
    "Grepper 54k developers",
    "Dev.to technical writer",
    "Rust libraries",
    "math engine for universities",
    "STEM tools 15k users",
    "Physics Olympiad champion",
    "BdPhO national champion",
    "Olympiad training Bangladesh",
    "open educational resources",
    "technical writing portfolio",
    "game development portfolio",
  ],
  authors: [{ name: "Tawhid Bin Omar", url: "https://tawhid.is-a.dev" }],
  metadataBase: new URL("https://tawhid.is-a.dev"),
  alternates: {
    canonical: "https://tawhid.is-a.dev",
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
    title: "Tawhid Bin Omar — Problem Solver, Programmer & STEM Educator",
    description: homeDescription,
    url: "https://tawhid.is-a.dev",
    siteName: "Tawhid Bin Omar — Open Problem Solving Library",
    images: [
      {
        url: "https://tawhid.is-a.dev/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tawhid Bin Omar — portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
    countryName: "Bangladesh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tawhid Bin Omar — Problem Solver, Programmer & STEM Educator",
    description: homeDescription,
    images: ["https://tawhid.is-a.dev/og-image.png"],
    creator: "@tawhid_omar",
  },
  icons: {
    icon: "/tawhid.png",
    apple: "/tawhid.png",
  },
  viewport: "width=device-width, initial-scale=1",
  category: "education",
  other: {
    "geo.country": "BD",
  },
};

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://tawhid.is-a.dev/#person",
    "name": "Tawhid Bin Omar",
    "alternateName": ["Ren", "Dumbo-programmer", "Tawhid", "Tawhid Omar"],
    "givenName": "Tawhid",
    "familyName": "Bin Omar",
    "url": "https://tawhid.is-a.dev",
    "image": [
      {
        "@type": "ImageObject",
        "name": "Tawhid Bin Omar — profile photo",
        "description": "Profile photo of Tawhid Bin Omar, Bangladeshi problem solver, programmer, and STEM educator.",
        "url": "https://tawhid.is-a.dev/tawhid.png",
        "contentUrl": "https://tawhid.is-a.dev/tawhid.png",
        "creditText": "Tawhid Bin Omar",
        "copyrightNotice": "© 2026 Tawhid Bin Omar. All rights reserved.",
        "license": "https://tawhid.is-a.dev/license",
        "acquireLicensePage": "https://tawhid.is-a.dev/license",
        "creator": { "@id": "https://tawhid.is-a.dev/#person" },
        "representativeOfPage": true
      },
      ...allPhotos.map((photo) => ({
        "@type": "ImageObject",
        "name": photo.title,
        "description": photo.caption,
        "caption": photo.alt,
        "url": `https://tawhid.is-a.dev${photo.src}`,
        "contentUrl": `https://tawhid.is-a.dev${photo.src}`,
        "width": photo.width,
        "height": photo.height,
        "creditText": "Tawhid Bin Omar",
        "copyrightNotice": "© 2026 Tawhid Bin Omar. All rights reserved.",
        "license": "https://tawhid.is-a.dev/license",
        "acquireLicensePage": "https://tawhid.is-a.dev/license",
        "keywords": photo.keywords.join(", "),
        "creator": { "@id": "https://tawhid.is-a.dev/#person" },
      })),
    ],
    "sameAs": [
      "https://github.com/Dumbo-programmer",
      "https://www.linkedin.com/in/tawhidbinomar/",
      "https://www.facebook.com/tawhiddayo/",
      "https://instagram.com/acutepierce",
      "https://dev.to/dumboprogrammer",
      "https://leetcode.com/u/Dumbo-programmer/",
      "https://codeforces.com/profile/tawhid_",
      "https://tawhidzip.itch.io",
      "https://discord.com/users/707079802531872769",
      "https://www.youtube.com/@tawhidbinomar",
    ],
    "jobTitle": [
      profile.role,
      "Founder, Open Problem Solving Library (with Dr. MAH Khan, Head of Mathematics, BUET)",
      "President, Josephite Math Club (2026)",
      "Vice President & Head of Academics, Josephite Math Club (2024)",
      "Core Member, Ongko",
      "Co-Founder & Head of Mechanical Design, Team Nokkhotropoth × Hack Club",
      "Technical Writer, Dev.to (5+ years)",
      "Physics Olympiad Core Trainer, TEMS Academy of Olympiad Math & Science (paid)",
      "Head of IT, Prothom Alo Gonit Ishkul",
      "Full Stack Developer & Game Developer",
      "Developer, Praxis, Phasor",
    ],
    "description":
      `Tawhid Bin Omar is a Bangladeshi problem solver, programmer, and STEM educator. Over ${impact.yearsBuilding} years he has built ${impact.projectsBuilt}+ projects, including STEM tools used by ${impact.toolUsers.toLocaleString()}+ people and a math engine used by ${impact.mathEngineStudents.toLocaleString()}+ students across universities. He founded the Open Problem Solving Library with ${impact.librarySupervisor}, authoring ${impact.libraryProblems}+ advanced Math and Physics problems used by ${impact.libraryStudents.toLocaleString()}+ users across Bangladesh. As President of the Josephite Math Club (2026) and Vice President (2024), he directed ${impact.mathClubEvents} national events with ${impact.mathClubAttendees.toLocaleString()}+ attendees, trained ${impact.studentsTrained}+ students in ${impact.workshops}+ workshops (${impact.nationalMedals}+ national medalists), raised $${impact.sponsorUsd.toLocaleString()}+ in sponsors, authored ${impact.problemsAuthored.toLocaleString()}+ problems and ${impact.articlesHandouts}+ articles/handouts, and built a ${impact.mathClubReaders.toLocaleString()}+ reader community. He is a core member of Ongko, co-founded the MIT-licensed assistive-robotics startup Team Nokkhotropoth × Hack Club (${impact.roboticsMembers} members, ${impact.roboticsDevices}+ devices, ${impact.roboticsClinics}+ clinics, $${impact.roboticsRaisedUsd.toLocaleString()}+ raised, ${impact.roboticsStudents}+ students trained), has helped ${impact.grepperDevelopers.toLocaleString()}+ developers fix ${impact.grepperBugs.toLocaleString()}+ bugs via Grepper, and has published ${impact.devtoArticles}+ technical articles reaching ${impact.devtoReaders.toLocaleString()}+ readers on Dev.to (${impact.devtoFollowers.toLocaleString()}+ followers, ${impact.devtoViews.toLocaleString()} views, ${impact.devtoPostReactions.toLocaleString()} reactions, ${impact.devtoComments} comments, ${impact.devtoPosts} posts). He is a Physics Olympiad champion (BdPhO National Champion, PHIGA 1st place worldwide out of 1,211), a Physics Olympiad Core Trainer at TEMS Academy, and a national finalist at the Bangladesh Chemistry Olympiad and Stockholm Junior Water Prize.`,
    "hasOccupation": [
      {
        "@type": "Occupation",
        "name": "Problem Solver, Programmer & STEM Educator",
        "occupationalCategory": "Software Development, STEM Education"
      },
      {
        "@type": "Occupation",
        "name": "Founder, Open Problem Solving Library",
        "occupationalCategory": "Education, Open Educational Resources"
      },
      {
        "@type": "Occupation",
        "name": "President, Josephite Math Club",
        "occupationalCategory": "STEM Leadership, Mathematics Education"
      },
      {
        "@type": "Occupation",
        "name": "Technical Writer, Dev.to",
        "occupationalCategory": "Technical Writing, Developer Education"
      },
      {
        "@type": "Occupation",
        "name": "Physics Olympiad Core Trainer, TEMS Academy",
        "occupationalCategory": "Teaching, Physics Education"
      }
    ],
    "interactionStatistic": [
      {
        "@type": "InteractionCounter",
        "interactionType": "https://schema.org/WriteAction",
        "name": "Technical articles published on Dev.to",
        "userInteractionCount": impact.devtoArticles
      },
      {
        "@type": "InteractionCounter",
        "interactionType": "https://schema.org/ReadAction",
        "name": "Dev.to article readers",
        "userInteractionCount": impact.devtoReaders
      },
      {
        "@type": "InteractionCounter",
        "interactionType": "https://schema.org/HelpAction",
        "name": "Developers helped via Grepper",
        "userInteractionCount": impact.grepperDevelopers
      }
    ],
    "nationality": {
      "@type": "Country",
      "name": "Bangladesh"
    },
    "knowsLanguage": ["en", "bn"],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "personal",
      "email": "tawhidbinomar@gmail.com",
      "availableLanguage": ["en", "bn"]
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Dhaka",
      "addressCountry": "BD"
    },
    "birthPlace": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Dhaka",
        "addressCountry": "BD"
      }
    },
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "St. Joseph Higher Secondary School"
      }
    ],
    "affiliation": [
      {
        "@type": "Organization",
        "name": "Josephite Math Club",
        "url": "https://tawhid.is-a.dev/roles",
        "description": `President (2026) and Vice President & Head of Academics (2024). One of the biggest math clubs in Bangladesh. Directed ${impact.mathClubEvents} national events with ${impact.mathClubAttendees.toLocaleString()}+ people, including the 8th Josephite Math Mania (5,000+ participants, 22 events); trained ${impact.studentsTrained}+ students in ${impact.workshops}+ workshops (${impact.nationalMedals}+ national medalists); raised $${impact.sponsorUsd.toLocaleString()}+ in sponsors; authored ${impact.problemsAuthored.toLocaleString()}+ problems and ${impact.articlesHandouts}+ articles/handouts; built a ${impact.mathClubReaders.toLocaleString()}+ reader community.`
      },
      {
        "@type": "Organization",
        "name": "Open Problem Solving Library",
        "url": "https://tawhid.is-a.dev/notes",
        "description": `Founder, with ${impact.librarySupervisor}. Free open-access STEM library with ${impact.libraryProblems}+ advanced Math and Physics problems used by ${impact.libraryStudents.toLocaleString()}+ users across Bangladesh.`
      },
      {
        "@type": "Organization",
        "name": "Ongko",
        "description": `Core Member of one of the biggest STEM nonprofits in Bangladesh. Authored ${impact.ongkoProblems}+ advanced Math and Physics problems used by ${impact.ongkoStudents.toLocaleString()}+ students in national events.`
      },
      {
        "@type": "Organization",
        "name": "Team Nokkhotropoth × Hack Club",
        "description": `Co-Founder & Head of Mechanical Design of a ${impact.roboticsMembers}-member MIT-licensed assistive-robotics startup. Engineered ${impact.roboticsDevices}+ devices, shipped to ${impact.roboticsClinics}+ clinics, raised $${impact.roboticsRaisedUsd.toLocaleString()}+, trained ${impact.roboticsStudents}+ students, and co-hosted an international event.`
      },
      {
        "@type": "Organization",
        "name": "Dev.to",
        "url": "https://dev.to/dumboprogrammer",
        "description": `Technical Writer for ${impact.devtoYears}+ years. ${impact.devtoArticles}+ technical articles reaching ${impact.devtoReaders.toLocaleString()}+ readers; ${impact.devtoFollowers.toLocaleString()}+ followers; ${impact.devtoViews.toLocaleString()} post views; ${impact.devtoPostReactions.toLocaleString()} reactions; ${impact.devtoComments} comments across ${impact.devtoPosts} posts.`
      },
      {
        "@type": "Organization",
        "name": "Grepper",
        "url": "https://www.grepper.com/",
        "description": `Enabled ${impact.grepperDevelopers.toLocaleString()}+ developers to fix ${impact.grepperBugs.toLocaleString()}+ programming bugs through code answers.`
      },
      {
        "@type": "Organization",
        "name": "TEMS Academy of Olympiad Math & Science",
        "url": "https://github.com/Dumbo-programmer/TEMS-Academy-Website",
        "description": "Physics Olympiad Core Trainer on a paid engagement (6 hr/week, 8 weeks/year, continuing). Trained 500+ students in 9+ workshops, with 300+ earning national medals."
      },
      {
        "@type": "Organization",
        "name": "Bangladesh Physics Olympiad (BdPhO)",
        "url": "https://physicsolympiad.org.bd"
      },
      {
        "@type": "Organization",
        "name": "PHIGA International Physics Competition"
      },
      {
        "@type": "Organization",
        "name": "Scintilla Science Club",
        "url": "https://tawhid.is-a.dev/#notes"
      }
    ],
    "knowsAbout": [
      "Physics",
      "Quantum Physics",
      "Astrophysics",
      "General Relativity",
      "Thermodynamics",
      "Competitive Physics",
      "Number Theory",
      "Analytic Number Theory",
      "Combinatorics",
      "Geometry",
      "Algebra",
      "Mathematics",
      "Competitive Programming",
      "Algorithms",
      "Data Structures",
      "Artificial Intelligence",
      "Machine Learning",
      "Rust",
      "Linux",
      "Full Stack Web Development",
      "Game Development",
      "Custom Game Engines",
      "Assistive Robotics",
      "Mechanical Design",
      "Technical Writing",
      "Developer Education",
      "Open Educational Resources",
      "STEM Education Bangladesh",
      "Problem Solving Pedagogy",
      "Mathematics Olympiad Training",
      "Physics Olympiad Training",
      "Competitive Programming Education",
      "Bangladesh Education Reform",
      "Teacher Training and Curriculum Development",
      "Robotics for Good",
      "Assistive Technology",
    ],
    "award": [
      {
        "@type": "Award",
        "name": "Bangladesh Physics Olympiad (BdPhO)",
        "description": "1× national champion · 2× regional champion · 2× national finalist · IPhO Camper"
      },
      {
        "@type": "Award",
        "name": "Bangladesh Olympiad on Astronomy and Astrophysics (BDOAA)",
        "description": "15th Nationally, IOAA Camper"
      },
      {
        "@type": "Award",
        "name": "PHIGA Physics Competition — 1st Place Worldwide",
        "description": "Achieved 1st place out of 1,211 participants worldwide"
      },
      {
        "@type": "Award",
        "name": "Queen's Commonwealth Writing Competition 2026 \u2014 Silver Award",
        "description": "Received the Silver Award in the Queen's Commonwealth Writing Competition 2026, out of 53,840 people."
      },
      {
        "@type": "Award",
        "name": "Physics Brawl",
        "description": "29th place out of 1,584 teams internationally · 10th nationwide"
      },
      {
        "@type": "Award",
        "name": "Physics Cup 2026 — Bronze",
        "description": "First undergraduate team to solve Problem 2 in the Physics Cup 2026 competition.",
        "image": "https://tawhid.is-a.dev/physicscup.png",
        "url": "https://physicscup.ee/"
      },
      {
        "@type": "Award",
        "name": "IAAC — Silver Honor, International Astronomy and Astrophysics Competition"
      },
      {
        "@type": "Award",
        "name": "LeetCode Top 7% — Solved 200+ Problems"
      },
      {
        "@type": "Award",
        "name": "Codeforces 1300+ Rating"
      },
      {
        "@type": "Award",
        "name": "Hack Club Harvest — 68th Place",
        "description": "DeadBoot, a short puzzle platformer built for Hack Club Harvest, was rated 68th in the global event.",
        "url": "https://indie.fabless-bridge.ai/deadboot/",
        "image": "https://tawhid.is-a.dev/deadboot-harvest.webp"
      },
      {
        "@type": "Award",
        "name": "NASA Space Apps Challenge 2025 — Exoplanet Detection AI Model",
        "description": "Exoplanet detection AI model. Built the physics, abstract, model selection, and UI."
      },
      {
        "@type": "Award",
        "name": "AstraFlame — NASA Space Apps Challenge 2026 Global Finalists",
        "description": "Global Finalists in NASA Space Apps 2026 for Team Agnishikha's AstraFlame project in the Flame in Freefall challenge. Created the entire idea, abstract, and UI.",
        "image": "https://tawhid.is-a.dev/nsac.png"
      },
      {
        "@type": "Award",
        "name": "8th Josephite Math Mania \u2014 Organizer",
        "description": "Organized as President of the Josephite Math Club (2026). One of the biggest national math events in the country, with over 5000 participants and 22 events."
      },
      {
        "@type": "Award",
        "name": "Josephite Math Club \u2014 Vice President & Head of Academics (2024)",
        "description": "Served as Vice President & Head of Academics of the Josephite Math Club and helped host over 6 national math events."
      },
      {
        "@type": "Award",
        "name": "Bangladesh Chemistry Olympiad (BDOC) — National Finalist",
        "description": "National finalist in the Bangladesh Chemistry Olympiad (BDOC)."
      },
      {
        "@type": "Award",
        "name": "Stockholm Junior Water Prize — National Finalist",
        "description": "National finalist in the Stockholm Junior Water Prize."
      },
      {
        "@type": "Award",
        "name": "Conrad Challenge \u2014 Participant",
        "description": "Participated in the Conrad Challenge."
      },
      {
        "@type": "Award",
        "name": "Blue Ocean Challenge \u2014 Participant",
        "description": "Participated in the Blue Ocean Challenge."
      },
      {
        "@type": "Award",
        "name": "Green Challenge \u2014 Participant",
        "description": "Participated in the Green Challenge."
      },
      {
        "@type": "Award",
        "name": "KAIPHO \u2014 Silver Medal",
        "description": "Awarded a silver medal at KAIPHO, hosted by Kazan National Research Technical University."
      },
      {
        "@type": "Award",
        "name": "Poetry Society \u2014 Recognition",
        "description": "Got recognition from the Poetry Society for writing poems."
      }
    ],
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Code in Place",
        "description": "Completed Code in Place.",
        "credentialCategory": "certificate"
      }
    ],
    "memberOf": [
      {
        "@type": "Organization",
        "name": "Pyxl Chronicles",
        "url": "https://pyxl-chronicles.itch.io",
        "description": "Lead Game Developer: Led a 6-developer studio to design and launch an indie horror game with 230+ early players. Built a custom game engine combining 2D mechanics with realistic 3D visuals, implementing AI systems, procedural content generation, and performance-optimized rendering. Improved performance by 50-80% through custom optimization strategies. Managed the full development pipeline—80+ builds, 200+ commits, CI/CD automation, profiling, and cross-platform deployment (Windows/Linux). Leveraged the engine to create 4 additional trending Android games with 10k+ active players combined.",
        "keywords": "indie horror, custom game engine, procedural generation, AI systems, performance optimization, CI/CD, cross-platform, Android games, Unity, C#, game development"
      },
      {
        "@type": "Organization",
        "name": "Open Problem Solving Library",
        "url": "https://tawhid.is-a.dev/notes",
        "description": `Founder, with ${impact.librarySupervisor}. Authored ${impact.libraryProblems}+ advanced Math and Physics problems used by ${impact.libraryStudents.toLocaleString()}+ users across Bangladesh; created STEM handouts supervised by Dr. MAH Khan, BUET.`,
        "keywords": "open educational resources, mathematics, physics, Olympiad, problem solving, STEM education, Bangladesh"
      },
      {
        "@type": "Organization",
        "name": "Team Nokkhotropoth × Hack Club",
        "url": "https://github.com/Dumbo-programmer?tab=repositories&q=robot",
        "description": `Co-Founder & Head of Mechanical Design of a ${impact.roboticsMembers}-member MIT-licensed assistive-robotics startup. Engineered ${impact.roboticsDevices}+ devices, shipped to ${impact.roboticsClinics}+ clinics, raised $${impact.roboticsRaisedUsd.toLocaleString()}+, trained ${impact.roboticsStudents}+ students, and co-hosted an international event.`,
        "keywords": "robotics-for-good, assistive systems, MIT license, Hack Club, mechanical design, healthcare robotics, accessibility"
      },
      {
        "@type": "Organization",
        "name": "Ongko",
        "url": "#",
        "description": `Core Member of one of the biggest STEM nonprofits in Bangladesh. Authored ${impact.ongkoProblems}+ advanced Math and Physics problems used by ${impact.ongkoStudents.toLocaleString()}+ students in national events.`,
        "keywords": "STEM nonprofit, math olympiad, physics olympiad, 16,000 students, Bangladesh"
      },
      {
        "@type": "Organization",
        "name": "Praxis, Phasor",
        "url": "https://phasor.site",
        "description": "Developer at Praxis, the experimental physics wing of Phasor — a free, youth-led non-profit built by students who represented Bangladesh at the International Physics Olympiad and Asian Physics Olympiad to make self-learning physics organized and accessible. Helped create and improve the pendulum simulation and is currently implementing more browser-based experiments.",
        "keywords": "physics education, browser simulations, pendulum simulation, IPhO, APhO, non-profit, Bangladesh, open learning"
      },
      {
        "@type": "Organization",
        "name": "TEMS Academy of Olympiad Math & Science",
        "url": "https://github.com/Dumbo-programmer/TEMS-Academy-Website",
        "description": "Physics Olympiad Core Trainer on a paid engagement (6 hr/week, 8 weeks/year, continuing). Trained 500+ students in 9+ workshops, with 300+ earning national medals.",
        "keywords": "physics olympiad, teaching, problem solving, STEM education, mechanics, electromagnetism, thermodynamics, modern physics"
      },
      {
        "@type": "Organization",
        "name": "Dev.to",
        "url": "https://dev.to/dumboprogrammer",
        "description": `Technical Writer for ${impact.devtoYears}+ years. Published ${impact.devtoArticles}+ technical articles reaching ${impact.devtoReaders.toLocaleString()}+ readers; ${impact.devtoFollowers.toLocaleString()}+ followers; ${impact.devtoViews.toLocaleString()} post views; ${impact.devtoPostReactions.toLocaleString()} reactions; ${impact.devtoComments} comments across ${impact.devtoPosts} posts.`,
        "keywords": "technical writing, developer education, JavaScript, Python, debugging, Dev.to"
      },
      {
        "@type": "Organization",
        "name": "Grepper",
        "url": "https://www.grepper.com/",
        "description": `Enabled ${impact.grepperDevelopers.toLocaleString()}+ developers to fix ${impact.grepperBugs.toLocaleString()}+ programming bugs through contributed code answers.`,
        "keywords": "code answers, developer help, programming solutions, debugging"
      },
      {
        "@type": "Organization",
        "name": "Hack Club",
        "url": "#",
        "description": "Participated in Hack Club Arcade summer hackathon and created more than 20 projects.",
        "keywords": "hackathon, Hack Club, Arcade, maker community"
      }
    ]
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://tawhid.is-a.dev/#website",
    "url": "https://tawhid.is-a.dev",
    "name": "Tawhid Bin Omar — Portfolio",
    "publisher": {
      "@type": "Person",
      "@id": "https://tawhid.is-a.dev/#person",
      "name": "Tawhid Bin Omar",
      "url": "https://tawhid.is-a.dev"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://tawhid.is-a.dev/notes?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://tawhid.is-a.dev/#organization",
    "name": "Open Problem Solving Library — Tawhid Bin Omar",
    "url": "https://tawhid.is-a.dev",
    "logo": "https://tawhid.is-a.dev/tawhid.png",
    "description": `Free open-access STEM education platform for Bangladesh, founded by Tawhid Bin Omar with ${impact.librarySupervisor}. Provides ${impact.libraryProblems}+ advanced Math and Physics problems, handouts, and research used by ${impact.libraryStudents.toLocaleString()}+ users across Bangladesh, plus resources in mathematics, physics, competitive programming, and astronomy for students, teachers, and Olympiad participants.`,
    "foundingDate": "2026",
    "founder": {
      "@type": "Person",
      "@id": "https://tawhid.is-a.dev/#person",
      "name": "Tawhid Bin Omar"
    },
    "sameAs": [
      "https://github.com/Dumbo-programmer",
      "https://www.linkedin.com/in/tawhidbinomar/",
      "https://www.facebook.com/tawhiddayo/"
    ]
  };

  const profilePage = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": "https://tawhid.is-a.dev/#profile-page",
    "name": "Tawhid Bin Omar — Portfolio",
    "headline": "Tawhid Bin Omar — Problem Solver, Programmer & STEM Educator",
    "description":
      `The official online profile of Tawhid Bin Omar — problem solver, programmer, and STEM educator from Dhaka, Bangladesh. Founder of the Open Problem Solving Library with ${impact.librarySupervisor}; ${impact.projectsBuilt}+ projects, ${impact.toolUsers.toLocaleString()}+ STEM tool users, ${impact.grepperDevelopers.toLocaleString()}+ developers helped via Grepper, and ${impact.devtoReaders.toLocaleString()}+ Dev.to readers. BdPhO National Champion and PHIGA 1st place worldwide.`,
    "url": "https://tawhid.is-a.dev",
    "inLanguage": "en",
    "isPartOf": { "@id": "https://tawhid.is-a.dev/#website" },
    "mainEntity": { "@id": "https://tawhid.is-a.dev/#person" },
    "hasPart": [
      { "@id": "https://tawhid.is-a.dev/projects#webpage" },
      { "@id": "https://tawhid.is-a.dev/roles#webpage" },
      { "@id": "https://tawhid.is-a.dev/gallery#webpage" },
      { "@id": "https://tawhid.is-a.dev/achievements#webpage" },
      { "@id": "https://tawhid.is-a.dev/writing#webpage" },
      { "@id": "https://tawhid.is-a.dev/contact#webpage" }
    ],
    "about": { "@id": "https://tawhid.is-a.dev/#person" },
    "creator": { "@id": "https://tawhid.is-a.dev/#person" },
    "author": { "@id": "https://tawhid.is-a.dev/#person" },
  };

  const navigation = {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    "name": "Main Navigation",
    "url": "https://tawhid.is-a.dev",
    "about": [
      { "name": "Projects", "url": "https://tawhid.is-a.dev/projects" },
      { "name": "Roles & Leadership", "url": "https://tawhid.is-a.dev/roles" },
      { "name": "Notes", "url": "https://tawhid.is-a.dev/notes" },
      { "name": "Gallery", "url": "https://tawhid.is-a.dev/gallery" },
      { "name": "Achievements", "url": "https://tawhid.is-a.dev/achievements" },
      { "name": "Writing", "url": "https://tawhid.is-a.dev/writing" },
      { "name": "Contact", "url": "https://tawhid.is-a.dev/contact" },
      { "name": "Library", "url": "https://tawhid.is-a.dev/notes" }
    ]
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tawhid.is-a.dev" },
      { "@type": "ListItem", "position": 2, "name": "Projects", "item": "https://tawhid.is-a.dev/projects" },
      { "@type": "ListItem", "position": 3, "name": "Roles & Leadership", "item": "https://tawhid.is-a.dev/roles" },
      { "@type": "ListItem", "position": 4, "name": "Notes", "item": "https://tawhid.is-a.dev/notes" },
      { "@type": "ListItem", "position": 5, "name": "Gallery", "item": "https://tawhid.is-a.dev/gallery" },
      { "@type": "ListItem", "position": 6, "name": "Achievements", "item": "https://tawhid.is-a.dev/achievements" },
      { "@type": "ListItem", "position": 7, "name": "Writing", "item": "https://tawhid.is-a.dev/writing" },
      { "@type": "ListItem", "position": 8, "name": "Contact", "item": "https://tawhid.is-a.dev/contact" }
    ]
  };

  const projects = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Portfolio Projects",
    "itemListElement": [
      {
        "@type": "CreativeWork",
        "position": 1,
        "name": "Pyxl Chronicles",
        "description": "Indie horror game with 230+ players. Custom game engine with 2D mechanics, 3D visuals, AI systems, procedural generation, 50-80% performance improvements, CI/CD automation, cross-platform deployment.",
        "url": "https://pyxl-chronicles.itch.io",
        "keywords": "indie horror, custom game engine, AI, procedural generation, Unity, C#, performance optimization, CI/CD, Android",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 2,
        "name": "PlayNux Operating System",
        "description": "Linux distribution based on Ubuntu and Elementary OS, created as a project for the PlayNux console concept.",
        "url": "https://github.com/orgs/PlayNux/repositories",
        "keywords": "Linux distro, Ubuntu, Elementary OS, operating system, C, C++, Vala, Bash, Rust",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 3,
        "name": "Vocal Guard Antivishing AI",
        "description": "AI-based anti-vishing system using ML to identify callers and live analyze calls for protection. Built for Conrad Challenge 2025.",
        "url": "https://vocalguard.netlify.app",
        "keywords": "anti-vishing, AI, ML, call analysis, voice phishing protection, Conrad Challenge, Python, Firebase",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 4,
        "name": "Concept Vector",
        "description": "AI tool that evaluates subject understanding and provides a flow of concepts for learning optimization.",
        "url": "https://conceptvector.netlify.app/",
        "keywords": "AI, ML, education technology, concept learning, Python, Jupyter Notebook",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 5,
        "name": "Preron Food Delivery App",
        "description": "Complete food delivery ecosystem for customers, clients, and riders with dedicated chat and email servers. Founded 2021-2023.",
        "url": "https://github.com/Dumbo-programmer/Preron-Re",
        "keywords": "food delivery, real-time chat, email servers, Ionic, Vue, Firebase, Node.js",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 6,
        "name": "Team Nokkhotropoth Robotics",
        "description": "Robotics-for-good R&D team building 10+ autonomous assistive systems: robotic canes, HUD glasses, spatial-audio hearing aids, communication wearables aligned with UN SDGs.",
        "url": "https://github.com/Dumbo-programmer?tab=repositories&q=robot",
        "keywords": "robotics-for-good, assistive systems, autonomous systems, UAV, mechatronics, UN SDG, accessibility, healthcare",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 7,
        "name": "Josephite Math Club Website",
        "description": "Math website with user system, article system, and math contest system built for Josephite Math Club.",
        "url": "https://josephitemathc.netlify.app/",
        "keywords": "math website, user system, contest system, React, Vue, MongoDB",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 8,
        "name": "Desktop Manager",
        "description": "Desktop manager for managing Ebooks, Programming Projects, Assets, and Unity projects. Built with QT5 and FITZ.",
        "url": "https://github.com/Dumbo-programmer/SehtajDesk",
        "keywords": "desktop manager, project management, Python, QT5, FITZ",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 9,
        "name": "LaTeX Code Generator",
        "description": "Tool to quickly generate mathematical LaTeX code for equations and formulas.",
        "url": "https://github.com/Dumbo-programmer/Latex-code-generator",
        "keywords": "LaTeX, math equations, code generator, Python, mathematics",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "SoftwareSourceCode",
        "position": 10,
        "name": "Rust Libraries — Algorithms, Statistics & README Generator",
        "description": "Open-source Rust libraries for algorithms, data structures, statistics, and terminal-based README generation, published on Crates.io with around 15,000 cumulative downloads.",
        "url": "https://crates.io/users/Dumbo-programmer",
        "codeRepository": "https://github.com/Dumbo-programmer?tab=repositories&q=&type=&language=rust",
        "programmingLanguage": "Rust",
        "keywords": "Rust libraries, Rust algorithms, Rust statistics library, Rust README generator, Crates.io, data structures",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "SoftwareApplication",
        "position": 11,
        "name": "Prothom Alo Gonit Ishkul Math Problem-Solving Platform",
        "description": "Bilingual Bangla and English math problem-solving platform created for Prothom Alo Gonit Ishkul, where Tawhid Bin Omar serves as Head of IT. Features 100+ auto-gradable problems, practice-test building, timed tests, instant grading, saved reviews, leaderboards, contests, and offline support.",
        "url": "https://gonit-solving.netlify.app/",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "Web",
        "softwareVersion": "1.0",
        "keywords": "Prothom Alo Gonit Ishkul, math problem solving platform, auto-gradable math problems, Bangla math platform, online math practice",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "VideoGame",
        "position": 12,
        "name": "DeadBoot",
        "description": "A short puzzle platformer where every death matters. The player's body stays behind as a solid block that can be stood on, used to hold pressure plates, or placed over spikes. Dying rewrites the room's gravity, friction, dash charges, or layout and adds a note to the room's music. Includes a Custom Level Builder and Parkour mode. Rated 68th in Hack Club Harvest.",
        "url": "https://indie.fabless-bridge.ai/deadboot/",
        "sameAs": ["https://tawhidzip.itch.io/deadboot"],
        "award": "Hack Club Harvest — 68th place",
        "image": "https://tawhid.is-a.dev/deadboot-harvest.webp",
        "applicationCategory": "Game",
        "gamePlatform": ["Web browser", "HTML5"],
        "operatingSystem": "Web",
        "genre": ["Puzzle platformer", "Precision platformer", "Narrative"],
        "playMode": "SinglePlayer",
        "isAccessibleForFree": true,
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "video": {
          "@type": "VideoObject",
          "name": "DeadBoot — game preview",
          "description": "Preview video for DeadBoot, a short puzzle platformer where each death changes the room and leaves the player's body behind as a solid block.",
          "contentUrl": "https://indie.fabless-bridge.ai/media/deadboot.mp4",
          "thumbnailUrl": "https://indie.fabless-bridge.ai/art/deadboot/shot-3.webp",
          "publisher": { "@id": "https://tawhid.is-a.dev/#person" },
          "creator": { "@id": "https://tawhid.is-a.dev/#person" }
        },
        "keywords": "DeadBoot, puzzle platformer, HTML5 game, indie game, death mechanic, Hack Club Harvest, Tawhid Bin Omar",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "SoftwareApplication",
        "position": 13,
        "name": "Calcora",
        "description": `Open-source STEM tooling suite built around the Calcora symbolic math engine, with step-by-step differentiation, integration, and linear algebra, Python curricula, scientific calculators, unit converters, and classroom utilities. Used by ${impact.toolUsers.toLocaleString()}+ people; the math engine is used by ${impact.mathEngineStudents.toLocaleString()}+ university students.`,
        "url": "https://github.com/Dumbo-programmer/Calcora",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "Web, Desktop",
        "keywords": "Calcora, math engine, symbolic math, STEM tools, Python, Rust, education, university students",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 14,
        "name": "Dev.to Technical Writing",
        "description": `${impact.devtoArticles}+ technical articles reaching ${impact.devtoReaders.toLocaleString()}+ readers on Dev.to. ${impact.devtoFollowers.toLocaleString()}+ followers; ${impact.devtoViews.toLocaleString()} post views; ${impact.devtoPostReactions.toLocaleString()} reactions; ${impact.devtoComments} comments across ${impact.devtoPosts} posts.`,
        "url": "https://dev.to/dumboprogrammer",
        "keywords": "technical writing, developer education, JavaScript, Python, debugging, Dev.to, Tawhid Bin Omar",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 15,
        "name": "Grepper Developer Answers",
        "description": `Code answers and debugging explanations that enabled ${impact.grepperDevelopers.toLocaleString()}+ developers to fix ${impact.grepperBugs.toLocaleString()}+ programming bugs.`,
        "url": "https://www.grepper.com/",
        "keywords": "Grepper, developer answers, debugging, code solutions, 54,000 developers, 85,000 bugs",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 16,
        "name": "NASA Space Apps Challenge 2025 — Exoplanet Detection AI",
        "description": "Exoplanet detection AI model built for NASA Space Apps 2025 using machine learning and physics-informed model selection to identify and characterize exoplanets from astronomical datasets. Built the physics, abstract, model selection, and UI.",
        "keywords": "NASA Space Apps 2025, exoplanet detection, AI, machine learning, physics, astronomy",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      },
      {
        "@type": "CreativeWork",
        "position": 17,
        "name": "AstraFlame — NASA Space Apps Challenge 2026 Global Finalists",
        "description": "Global Finalists in NASA Space Apps 2026 for Team Agnishikha's AstraFlame project in the Flame in Freefall challenge. AstraFlame unifies NASA microgravity combustion experiments from the ISS and Cygnus vehicles into one interface, estimating flame spread, extinction behavior, soot and smoke output, and smoke particle size from oxygen, pressure, airflow, and material inputs — with error bands, linked NASA evidence, and out-of-distribution warnings. Created the entire idea, abstract, and UI.",
        "url": "https://github.com/Dumbo-programmer/NASA-Space-Apps-2026",
        "keywords": "AstraFlame, Team Agnishikha, NASA Space Apps 2026, global finalists, microgravity combustion, fire safety, AI, physics",
        "creator": { "@type": "Person", "name": "Tawhid Bin Omar", "url": "https://tawhid.is-a.dev" }
      }
    ]
  };

  const educationalProgram = {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalProgram",
    "name": "Open Problem Solving Library — STEM Education Resources",
    "description": "Free open-access STEM education platform providing advanced mathematics and physics problems, handouts, research, and Olympiad resources for students, teachers, and Olympiad participants in Bangladesh.",
    "educationalCredentialAwarded": "Certificate of Completion",
    "educationalProgramMode": "DistanceLearning",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "BDT",
      "availability": "https://schema.org/InStock"
    },
    "provider": {
      "@type": "Person",
      "@id": "https://tawhid.is-a.dev/#person",
      "name": "Tawhid Bin Omar"
    },
    "audience": {
      "@type": "Audience",
      "audienceType": ["Students in Bangladesh", "Olympiad Aspirants", "STEM Learners", "Teachers"]
    },
    "teaches": ["Mathematics", "Physics", "Competitive Programming", "Astronomy", "Problem Solving"],
    "inLanguage": ["en", "bn"],
    "timeRequired": "Self-paced",
    "numberOfCredits": 0,
    "occupationalCategory": "Educational Resources",
    "programPrerequisites": "None — open to all skill levels",
    "applicationDeadline": "Rolling admission"
  };

  const jsonLd = [person, profilePage, website, organization, navigation, breadcrumb, projects, educationalProgram];

  return (
    <main className="h-full w-full" id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex flex-col">
        <Hero />
        <TabbedPortfolio />
      </div>
    </main>
  );
}
