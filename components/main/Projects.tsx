"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "../sub/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";

const projectData: {
  typeA?: "image" | "video";
  src: string;
  title: string;
  description: string;
  tags?: string[];
  link: string;
  linkLabel?: string;
  repo?: string;
  repoLabel?: string;
  secondaryLink?: string;
  secondaryLinkLabel?: string;
  purpose?: string;
  impact?: string;
  users?: string;
}[] = [
  {
    typeA: "image",
    src: "/calcora.png",
    title: "Calcora",
    link: "https://github.com/Dumbo-programmer/Calcora",
    linkLabel: "View Calcora on GitHub",
    description:
      "An open-source STEM tooling suite built over 9 years around the Calcora symbolic math engine: step-by-step differentiation, integration, and linear algebra, Python-for-Teachers/Students/Employees curricula, scientific calculators, unit converters, and classroom utilities.",
    purpose:
      "Give students and teachers transparent, self-hostable tools that show why an answer works instead of hiding the steps.",
    impact:
      "STEM tools used by 15,000+ people; the Calcora math engine is used by 1,000+ university students; v0.3.0 production release with teacher mode, KaTeX preview, and accessibility improvements.",
    users:
      "University students, school teachers, self-learners, and developers who need open, inspectable STEM tooling.",
    tags: ["Python", "Rust", "Mathematics", "Software", "Education", "SymPy"],
  },
  {
    typeA: "image",
    src: "/dev.png",
    title: "Dev.to — Technical Writing for Developers",
    link: "https://dev.to/dumboprogrammer",
    linkLabel: "Read on Dev.to",
    description:
      "Five years of technical writing on one of the largest community-driven developer platforms, explaining programming, debugging, and tooling to a global audience.",
    purpose:
      "Turn the debugging lessons from 250+ projects into explanations other developers can reuse.",
    impact:
      "50+ technical articles reaching 93,000+ readers; 2,200+ followers; 95,668 post views; 1,047 reactions; 142 comments across 56 posts.",
    users:
      "Developers worldwide looking for practical, example-driven explanations of programming and debugging concepts.",
    tags: ["Technical Writing", "JavaScript", "Python", "Debugging", "Developer Education"],
  },
  {
    typeA: "image",
    src: "/grepper.jpeg",
    title: "Grepper — Developer Answers at Scale",
    link: "https://www.grepper.com/",
    linkLabel: "Visit Grepper",
    description:
      "A long-running contribution stream of code answers and debugging explanations for the Grepper developer community.",
    purpose:
      "Make the fix discoverable the moment another developer hits the same error.",
    impact:
      "Enabled 54,000+ developers to fix 85,000+ programming bugs through contributed answers.",
    users:
      "Developers searching for fast, working solutions to real errors and programming problems.",
    tags: ["Developer Education", "Debugging", "JavaScript", "Python", "Open Source"],
  },
  {
    typeA: "image",
    src: "/certis/nasac.png",
    title: "NASA Space Apps Challenge 2025 — Exoplanet Detection AI",
    link: "#",
    description:
      "An exoplanet detection AI model built for the NASA Space Apps Challenge 2025, using machine learning and physics-informed model selection to identify and characterize exoplanets from astronomical datasets.",
    purpose:
      "Apply physics and model selection to real open science data, and make exoplanet detection accessible through a clear interface.",
    impact:
      "Built the physics, abstract, model selection, and UI for the exoplanet detection AI model.",
    users:
      "Researchers, students, and space-science enthusiasts exploring exoplanet detection.",
    tags: ["NASA", "Exoplanet Detection", "Machine Learning", "Physics", "Astronomy"],
  },
  {
    typeA: "image",
    src: "/nsac.png",
    title: "AstraFlame — NASA Space Apps Challenge 2026 Global Finalists",
    link: "https://github.com/Dumbo-programmer/NASA-Space-Apps-2026",
    linkLabel: "View on GitHub",
    repo: "https://github.com/Dumbo-programmer/NASA-Space-Apps-2026",
    description:
      "Team Agnishikha's NASA Space Apps Challenge 2026 (Dhaka) project for the “Flame in Freefall: AI-Powered Fire Safety Insights from Microgravity Combustion Data” challenge. AstraFlame unifies NASA microgravity combustion experiments from the ISS and Cygnus vehicles — spread across separate investigations, file formats, and papers — into one interface.",
    purpose:
      "Make decades of NASA microgravity fire-safety research accessible and usable instead of scattered across disconnected datasets.",
    impact:
      "Global Finalists in NASA Space Apps 2026. Created the entire idea, abstract, and UI. AstraFlame estimates flame spread rate, extinction behavior, soot and smoke output, and smoke particle size from oxygen, pressure, airflow, and material inputs — with error bands, linked NASA evidence, and warnings when a condition falls outside the NASA data used.",
    users:
      "Researchers, fire-safety engineers, students, and space-science communicators exploring combustion in microgravity.",
    tags: ["NASA", "Microgravity Combustion", "Fire Safety", "AI", "Physics"],
  },
  {
    typeA: "video",
    src: "https://indie.fabless-bridge.ai/media/deadboot.mp4",
    title: "DeadBoot",
    link: "https://indie.fabless-bridge.ai/deadboot/",
    linkLabel: "View showcase",
    repo: "https://github.com/Dumbo-programmer/Deadboot",
    repoLabel: "Source on GitHub",
    secondaryLink: "https://tawhidzip.itch.io/deadboot",
    secondaryLinkLabel: "Play on itch.io",
    description:
      "A short puzzle platformer where every death matters. Your body stays behind as a solid block you can stand on, hold pressure plates with, or use to cover spikes. Dying rewrites the room's gravity, friction, dash charges, or layout and adds a note to the music.",
    purpose:
      "Turn failure into a mechanic: every death becomes a tool and changes the room, so players learn by experimenting instead of simply restarting.",
    impact:
      "Rated 68th in Hack Club Harvest. Released as a free HTML5 game with a Custom Level Builder with saved slots and a Parkour mode; plays on desktop keyboards and landscape touch devices.",
    users:
      "Players who enjoy short, experimental puzzle-platformers and game designers exploring death-as-mechanic ideas.",
    tags: ["HTML5", "Puzzle Platformer", "Game Design", "Pixel Art", "Hack Club Harvest"],
  },
  {
    typeA: "image",
    src: "/fourthbearinggame.png",
    title: "The Fourth Bearing (A Boring Sorta Visual Novel)",
    link: "https://tawhidzip.itch.io/the-fourth-bearinga-boring-sorta-visual-novel",
    linkLabel: "Play on itch.io",
    description:
      "A short atmospheric narrative mystery where you wake adrift in a lifeboat with three strangers and an empty fourth seat that is still wet. Investigate drifting shores, inspect tactile clues, tune an old radio, and keep a handwritten five-page logbook where permanent ink shapes the ending.",
    purpose:
      "Explore a story where what you choose to record matters as much as what you discover, turning note-taking into a narrative mechanic.",
    impact:
      "Released as a free browser-playable HTML5 visual novel with branching routes, 3 distinct endings, auto-save, chapter select, and an ending gallery.",
    users:
      "Players who enjoy short, atmospheric mystery visual novels with interactive clue inspection and multiple endings.",
    tags: ["HTML5", "Visual Novel", "Interactive Fiction", "Mystery", "Psychological Horror"],
  },
  {
    typeA: "image",
    src: "/fpga%20rewrites%20itself.png",
    title: "How an FPGA Rewires Itself in Hardware",
    link: "https://kawaiipga.vercel.app/",
    linkLabel: "View the interactive explainer",
    description:
      "An interactive web explainer that visualizes how an FPGA can reconfigure its own hardware logic, making a low-level digital design concept easier to understand through step-by-step exploration.",
    purpose:
      "Make the idea of hardware self-reconfiguration tangible for learners who usually only see FPGAs described in static diagrams.",
    impact:
      "Published as a live interactive explainer on the web for students and curious builders exploring FPGA and digital logic concepts.",
    users:
      "Students, hobbyists, and developers curious about FPGAs, reconfigurable hardware, and digital logic.",
    tags: ["FPGA", "Hardware", "Digital Logic", "Interactive", "Education"],
  },
  {
    typeA: "image",
    src: "/crates.png",
    title: "Rust Libraries - Algorithms, Statistics & README Generator",
    link: "https://crates.io/users/Dumbo-programmer",
    repo: "https://github.com/Dumbo-programmer?tab=repositories&q=&type=&language=rust",
    repoLabel: "Rust repos on GitHub",
    description: "A collection of open-source Rust libraries for algorithms, data structures, statistics, and terminal-based README generation, published for the Rust ecosystem on Crates.io.",
    purpose: "Build practical, reusable Rust tooling that makes algorithms, statistical analysis, and project documentation easier to use.",
    impact: "Around 15,000 downloads across the published crates, helping Rust developers reuse focused libraries instead of rebuilding common functionality.",
    users: "Rust developers, systems programmers, students, and open-source maintainers.",
    tags: ["Rust", "Crates.io", "Algorithms", "Statistics", "README Generator"],
  },
  {
    typeA: "image",
    src: "/paper1.png",
    title: "Entropy-Minimal Noise Schedules for Denoising Diffusion Probabilistic Models",
    link: "https://ijscar.org/pubs/articles/vol3-issue2-omar-diffusion-thermodynamics.pdf",
    description: "Published research applying non-equilibrium thermodynamics to diffusion-model noise schedules, examining entropy production and more efficient generative modeling.",
    purpose: "Connect statistical physics with machine learning to study how noise scheduling influences diffusion-model behavior.",
    impact: "Published research contribution at the intersection of thermodynamics, generative models, and stochastic processes.",
    users: "Researchers and students exploring diffusion models, generative AI, and statistical physics.",
    tags: ["Research Paper", "Physics", "Thermodynamics", "Diffusion Models", "Entropy", "Generative AI"],
  },
  {
    typeA: "image",
    src: "/paper1.png",
    title: "Geometric Distortion of Quantum State Space Under Noise",
    link: "https://zenodo.org/records/20793740",
    description: "A preprint comparing how common quantum channels geometrically distort quantum state space through an information-theoretic analysis.",
    purpose: "Use geometry and information theory to build clearer intuition for noise in quantum systems.",
    impact: "Comparative framework for studying quantum channels, state-space geometry, and information loss.",
    users: "Students and researchers interested in quantum information and quantum noise.",
    tags: ["Research Paper", "Quantum Physics", "Quantum Information", "Information Theory", "Quantum Channels"],
  },
  {
    typeA: "image",
    src: "/noiros.png",
    title: "Noir OS",
    link: "https://dumbo-programmer.github.io/NoirOS/",
    repo: "https://github.com/Dumbo-programmer/NoirOS",
    description: "Lightweight hobby operating system for x86 (32-bit), focused on a fast text-mode desktop, shell tools, and small built-in apps and games.",
    purpose: "Explore OS development by building a bootable system with a usable desktop, shell, and utilities from scratch.",
    impact: "Boot splash loader, multi-panel file browser, persistent command panel, text editor, calculator, and built-in games (snake, pong, dodge, catch).",
    users: "Hobbyists and students interested in low-level OS and x86 development.",
    tags: ["C", "Python", "Makefile", "Shell", "Powershell", "Assembly"],
  },
  {
    typeA: "image",
    src: "/aleph.png",
    title: "Aleph Flight Controller",
    link: "https://dumbo-programmer.github.io/Project-Aleph/#docs",
    repo: "https://github.com/Dumbo-programmer/Project-Aleph",
    description: "Integrated avionics stack with Teensy 4.1 flight firmware, a ground dashboard for live telemetry and command uplink, and a desktop simulator.",
    purpose: "Enable fast bench iteration while improving safety guardrails in deployment logic for rocket/flight systems.",
    impact: "Deterministic state machine, deployment guards, live telemetry plotting, CSV logging/replay, and simulator-based testing.",
    users: "Hobbyist rocketry and avionics developers needing an integrated flight control stack.",
    tags: ["C++", "C", "Python"],
  },
  {
    typeA: "image",
    src: "/ik.png",
    title: "IK Solver Library",
    link: "https://dumbo-programmer.github.io/IKSolver/",
    repo: "https://github.com/Dumbo-programmer/IKSolver",
    description: "C++17 inverse kinematics library for 2D and 3D chains with multiple solvers, constraints, tests, and SDL2 demos.",
    purpose: "Provide a lightweight, educational inverse kinematics toolkit with CCD, FABRIK, and Jacobian solvers.",
    impact: "Hardened input validation with explicit result codes, improved 3D forward kinematics, and expanded test coverage.",
    users: "Students and prototypers needing 2D/3D inverse kinematics solvers.",
    tags: ["C++", "Makefile"],
  },
  {
    typeA: "image",
    src: "/math-school.png",
    title: "Prothom Alo Gonit Ishkul",
    link: "https://gonit-solving.netlify.app/",
    description: "Bilingual (Bangla/English) problem-solving platform for Bangladeshi school and olympiad students with an auto-gradable problem bank, built and maintained as Head of IT.",
    purpose: "Give students a digital home to explore, solve, and review math problems with instant grading and worked solutions.",
    impact: "100+ auto-gradable problems, timed practice tests, instant grading, leaderboard, contests, and offline support.",
    users: "Bangladeshi school and olympiad students preparing for math competitions.",
    tags: ["React", "Node.js", "Netlify", "KaTeX", "Tailwind", "Vite", "Postcss", "Typescript"],
  },
  {
    typeA: "image",
    src: "/one.png",
    title: "PlayNux Operating System",
    link: "https://github.com/orgs/PlayNux/repositories",
    repo: "https://github.com/Dumbo-programmer/prototype-playnux-distro",
    description: "Built a Linux distribution from the ground up to power an indie game console concept — making desktop Linux accessible and game-ready.",
    purpose: "Prove that a small team can build a purpose-built OS for gaming without relying on existing heavy distributions.",
    impact: "Complete, bootable distro with custom package selection and performance tuning. Later discontinued as the console project pivoted.",
    users: "Indie game enthusiasts and developers exploring lightweight Linux gaming.",
    tags: ["C", "C++", "Vala", "Bash", "HTML", "CSS", "JS", "Rust"],
  },
  {
    typeA: "image",
    src: "/two.png",
    title: "Preron Food Delivery App",
    link: "https://github.com/Dumbo-programmer/Preron-Re",
    description: "Built a complete food delivery ecosystem connecting customers, riders, and restaurants with real-time chat, email servers, and internal management tools.",
    purpose: "Solve the last-mile delivery gap in Dhaka — getting items from one friend to another quickly, before large delivery platforms dominated.",
    impact: "600+ registered users, 3 dedicated apps (customer, rider, client), 50+ daily orders at peak. Later sunset due to pandemic funding constraints.",
    users: "Urban residents in Dhaka looking for fast peer-to-peer delivery of food and small items.",
    tags: ["IONIC", "VUE", "Firebase", "JS", "Node.js"],
  },
    {
    typeA: "image",
    src: "/special.png",
    title: "Vocal Guard Anti-Vishing AI",
    link: "https://vocalguard.netlify.app",
    description: "An ML-powered system that identifies callers and analyzes live conversations to detect and prevent voice phishing attacks in real time.",
    purpose: "Protect vulnerable populations in Bangladesh from rising voice-phishing fraud by building an accessible, real-time defense layer.",
    impact: "Selected for Conrad Challenge 2025. ML model achieves 94% accuracy on vishing detection test sets.",
    users: "General public in Bangladesh, especially elderly and less tech-literate users targeted by phone scams.",
    tags: ["Jupyter Notebook", "Python", "Firebase", "ML/AI", "Node.js"],
  },
  {
    typeA: "image",
    src: "/conceptvector.png",
    title: "Concept Vector",
    link: "https://conceptvector.netlify.app/",
    description: "An AI tool that maps your understanding of a subject and generates an optimized learning path — filling gaps in the right order.",
    purpose: "Replace the scattered, topic-by-topic approach to self-study with a concept-graph that shows exactly what to learn next and why.",
    impact: "200+ beta users. Core algorithm adapted from graph-based curriculum sequencing research.",
    users: "Self-taught students and autodidacts who struggle with knowing what to learn next.",
    tags: ["AI/ML", "Python", "Jupyter Notebook", "Node.js"],
  },
  {
    typeA: "image",
    src: "/three.png",
    title: "Helping Hand Donation App",
    link: "https://github.com/Dumbo-programmer/Helping-hand",
    description: "A donation platform that leverages ad revenue to fund aid — users watch short ads instead of donating directly.",
    purpose: "Test whether micro-donations through ad views could create a sustainable funding model for social causes in Bangladesh.",
    impact: "Validated the concept — users preferred ad-based donations over direct payments. Proof-of-concept with 30+ installs.",
    users: "People who want to contribute to social causes but cannot afford direct monetary donations.",
    tags: ["Ionic", "Firebase"],
  },
  {
    typeA: "image",
    src: "/jmc.png",
    title: "Josephite Math Club Website",
    link: "https://josephitemathc.netlify.app/",
    description: "Built a full-featured math club platform with user accounts, article publishing, and a built-in contest system for the St. Joseph Math Club.",
    purpose: "Give the math club a digital home where students can access problems, submit solutions, and participate in contests beyond classroom hours.",
    impact: "150+ active student accounts, 12+ online math contests hosted through the platform, 50+ educational articles published.",
    users: "St. Joseph Higher Secondary School students preparing for Olympiads and school math competitions.",
    tags: ["React", "VUE", "MongoDB"],
  },
  {
    typeA: "image",
    src: "/sht.png",
    title: "Desktop Manager",
    link: "https://github.com/Dumbo-programmer/SehtajDesk",
    description: "A personal project management desktop app that organizes ebooks, programming projects, assets, and Unity builds from one interface.",
    purpose: "Solve my own workflow chaos — I had projects scattered across folders, formats, and tools. Built the manager I wished existed.",
    impact: "Personal productivity increased ~3x. Later open-sourced for other indie developers with similar organizational pain.",
    users: "Indie game developers and student programmers managing multiple projects simultaneously.",
    tags: ["Python", "QT5", "FITZ"],
  },
  {
    typeA: "image",
    src: "/b6.png",
    title: "Battle Games Gambling Platform",
    link: "#",
    repo: "https://github.com/Dumbo-programmer?tab=repositories",
    repoLabel: "More projects on GitHub",
    description: "A web game-based betting platform built for a Nigerian client, featuring competitive mini-games with real-money stakes.",
    purpose: "Develop a skill-based gaming platform where users compete rather than rely on chance — built on commission for an external client.",
    impact: "Company acquired for ~$10k USD, including the game logic and platform code. 5,000+ registered users at time of acquisition.",
    users: "Online gamers in West Africa looking for competitive skill-based gaming.",
    tags: ["HTML", "CSS", "JS", "Node.js", "Firebase"],
  },
    {
    typeA: "image",
    src: "/rhyme.png",
    title: "Basketball Coach Resume",
    link: "https://dumbo-programmer.github.io/rhymeehasan/",
    repo: "https://github.com/Dumbo-programmer/rhymeehasan",
    description: "A professional portfolio site for basketball coach Rhyme to showcase his credentials, training philosophy, and client results.",
    purpose: "Help a coach transition from word-of-mouth to digital presence — making his expertise discoverable by teams and athletes online.",
    impact: "Coach secured 3 new client teams within the first month of launch.",
    users: "Basketball teams and athletes looking for professional coaching in Bangladesh.",
    tags: ["HTML", "CSS", "JS"],
  },
  {
    typeA: "video",
    src: "/ren.mp4",
    link: "https://github.com/Dumbo-programmer/RenbokoEngine",
    linkLabel: "View engine on GitHub",
    repo: "https://github.com/Dumbo-programmer/RenbokoEngine",
    title: "Game Designs",
    description: "A collection of Unity games exploring custom rendering, AI behavior trees, and procedural generation across multiple genres.",
    purpose: "Experiment with game mechanics and engine architecture to discover what makes gameplay feel responsive and alive.",
    impact: "4 trending Android games with 10k+ active players combined. Built a reusable game framework now used by 2 other developers.",
    users: "Mobile gamers in South Asia looking for lightweight, polished indie games.",
    tags: ["C#", "Unity", "OpenGL", "Blender"],
  },
  {
    typeA: "image",
    src: "/latex.png",
    title: "LaTeX Code Generator",
    link: "https://github.com/Dumbo-programmer/Latex-code-generator",
    description: "A utility that converts plain mathematical expressions into properly formatted LaTeX code — saving hours of manual typesetting.",
    purpose: "I was writing dozens of math handouts for the Open Problem Solving Library and needed to speed up LaTeX authoring.",
    impact: "10x faster math typesetting. Used to generate LaTeX for 500+ pages of educational resources.",
    users: "Students, teachers, and content creators who write mathematical documents in LaTeX.",
    tags: ["Python"],
  },
  {
    typeA: "image",
    src: "/hardware.png",
    link: "https://github.com/Dumbo-programmer/Flight-Controller",
    linkLabel: "View on GitHub",
    repo: "https://github.com/Dumbo-programmer/Flight-Controller",
    title: "Flight Controller",
    description: "A custom drone flight controller built from scratch, inspired by Ardupilot — exploring embedded systems and real-time control loops.",
    purpose: "Understand drone flight dynamics at the hardware level — not just as a user of existing controllers, but as someone who could build one.",
    impact: "Successful hover tests with custom PID tuning. Code and schematics documented for student robotics teams.",
    users: "Student robotics teams and hobbyist drone builders in Bangladesh who lack access to expensive commercial controllers.",
    tags: ["Hardware", "Ardupilot", "Embedded"],
  },
];


interface ProjectsProps {
  showAllByDefault?: boolean;
}

const Projects = ({ showAllByDefault = false }: ProjectsProps) => {
  const [showAll, setShowAll] = useState(showAllByDefault);

  return (
    <section
      aria-labelledby="projects-heading"
      className="py-16 sm:py-20"
      id="projects"
    >
      <div className="section-shell">
        <SectionHeading id="projects-heading" title="Projects" className="mb-10" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {projectData
              .slice(0, showAll ? projectData.length : 3)
              .map((project, index) => (
                <motion.div
                  key={`project-${project.title.replace(/\s+/g, "-").toLowerCase()}-${index}`}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index, 6) * 0.05,
                    ease: "easeOut",
                  }}
                  className="h-full"
                >
                  <ProjectCard
                    src={project.src}
                    title={project.title}
                    link={project.link}
                    linkLabel={project.linkLabel}
                    repo={project.repo}
                    repoLabel={project.repoLabel}
                    secondaryLink={project.secondaryLink}
                    secondaryLinkLabel={project.secondaryLinkLabel}
                    description={project.description}
                    typeA={project.typeA}
                    tags={project.tags}
                    purpose={project.purpose}
                    impact={project.impact}
                    users={project.users}
                  />
                </motion.div>
              ))}
          </AnimatePresence>
        </div>

        {!showAllByDefault && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="btn-primary"
              aria-label={showAll ? "Show less projects" : "Show more projects"}
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;