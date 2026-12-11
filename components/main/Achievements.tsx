import React from "react";
import AchievementCard from "../sub/AchievementCard";
import Reveal from "@/components/ui/Reveal";

const achievementData: {
  src: string;
  title: string;
  description: string;
  imageAlt?: string;
  link?: string;
}[] = [
  {
    src: "/bdpho.png",
    title: "Bangladesh Physics Olympiad (BdPhO)",
    description:
      "1× national champion · 2× regional champion · 2× national finalist · IPhO Camper.",
    imageAlt:
      "Bangladesh Physics Olympiad (BdPhO) national champion award graphic for Tawhid Bin Omar",
  },
  {
    src: "/certis/pb29.png",
    title: "Physics Brawl",
    description:
      "29th place out of 1,584 teams internationally · 10th nationwide.",
    imageAlt:
      "Physics Brawl certificate — Tawhid Bin Omar's team ranked 29th out of 1,584 international teams",
  },
  {
    src: "/physicscup.png",
    title: "Physics Cup 2026 — Bronze",
    description:
      "First undergraduate team to solve Problem 2 in the Physics Cup 2026 competition.",
    imageAlt:
      "Physics Cup 2026 bronze award graphic — first undergraduate team to solve Problem 2",
  },
  {
    src: "/phiga.png",
    title: "PHIGA #1 Worldwide",
    description:
      "1st place out of 1,211 participants in the PHIGA International Physics Competition.",
    imageAlt:
      "PHIGA International Physics Competition #1 worldwide award graphic — Tawhid Bin Omar ranked 1st out of 1,211 participants",
  },
  {
    src: "/certis/qcwc.png",
    title: "Queen’s Commonwealth Essay Competition — Silver Award",
    description: "Silver Award out of 53,840 entries.",
    imageAlt:
      "Queen's Commonwealth Essay Competition Silver Award certificate for Tawhid Bin Omar",
  },
  {
    src: "/paper1.png",
    title: "Published Research Papers",
    description:
      "Peer-reviewed publication on entropy-minimal noise schedules for diffusion models; preprint on geometric distortion of quantum state space under noise.",
    imageAlt:
      "Published research papers by Tawhid Bin Omar on diffusion models and quantum state space",
  },
  {
    src: "/bdoaa.png",
    title: "Bangladesh Olympiad on Astronomy and Astrophysics (BDOAA)",
    description: "15th Nationally · IOAA Camper.",
    imageAlt:
      "Bangladesh Olympiad on Astronomy and Astrophysics (BDOAA) award graphic — 15th nationally and IOAA camper",
  },
  {
    src: "/certis/kaipho.png",
    title: "KAIPHO — Silver Medal",
    description:
      "Awarded a silver medal at KAIPHO, hosted by Kazan National Research Technical University.",
    imageAlt:
      "KAIPHO silver medal certificate — Tawhid Bin Omar, Kazan National Research Technical University",
  },
  {
    src: "/certis/iaac_hon.png",
    title: "International Astronomy and Astrophysics Competition (IAAC)",
    description: "Silver Honor.",
    imageAlt:
      "International Astronomy and Astrophysics Competition (IAAC) Silver Honor certificate for Tawhid Bin Omar",
  },
  {
    src: "/certis/bdoc.png",
    title: "Bangladesh Chemistry Olympiad & Stockholm Junior Water Prize",
    description:
      "National finalist in the Bangladesh Chemistry Olympiad (BDOC) and the Stockholm Junior Water Prize.",
    imageAlt:
      "Bangladesh Chemistry Olympiad and Stockholm Junior Water Prize national finalist certificate for Tawhid Bin Omar",
  },
  {
    src: "/certis/nasac.png",
    title: "NASA Space Apps Challenge 2025 — Exoplanet Detection AI",
    description:
      "Exoplanet detection AI model. Built the physics, abstract, model selection, and UI.",
    imageAlt:
      "NASA Space Apps Challenge 2025 exoplanet detection AI model certificate for Tawhid Bin Omar",
  },
  {
    src: "/nsac.png",
    title: "AstraFlame — NASA Space Apps Challenge 2026 Global Finalists",
    description:
      "Global Finalists in NASA Space Apps 2026 for Team Agnishikha's AstraFlame project in the Flame in Freefall challenge. Created the entire idea, abstract, and UI.",
    imageAlt:
      "AstraFlame NASA Space Apps Challenge 2026 global finalists graphic — idea, abstract, and UI creator",
    link: "https://github.com/Dumbo-programmer/NASA-Space-Apps-2026",
  },
  {
    src: "/deadboot-harvest.webp",
    title: "Hack Club Harvest — 68th Place",
    description:
      "DeadBoot, a short puzzle platformer built for Hack Club Harvest, was rated 68th in the global event.",
    imageAlt:
      "DeadBoot gameplay screenshot — rated 68th at Hack Club Harvest",
    link: "https://indie.fabless-bridge.ai/deadboot/",
  },
  {
    src: "/lc.png",
    title: "LeetCode",
    description: "Top 7% · 200+ problems solved.",
    imageAlt:
      "LeetCode achievement graphic — Tawhid Bin Omar is in the top 7% with 200+ problems solved",
  },
  {
    src: "/codeforces.png",
    title: "Codeforces",
    description: "1300+ rating.",
    imageAlt:
      "Codeforces profile rating graphic — Tawhid Bin Omar has a 1300+ rating",
  },
];

const Achievements = () => {
  return (
    <section
      className="w-full py-16 sm:py-20"
      id="achievements"
      aria-label="Achievements"
    >
      <div className="section-shell">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {achievementData.map((achievement, index) => (
            <Reveal
              key={achievement.title}
              className="h-full"
              delay={Math.min(index, 8) * 0.04}
            >
              <AchievementCard
                src={achievement.src}
                title={achievement.title}
                description={achievement.description}
                imageAlt={achievement.imageAlt}
                link={achievement.link}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
