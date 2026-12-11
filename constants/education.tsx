import {
  FaChalkboardTeacher,
  FaCalculator,
  FaStar,
  FaBookOpen,
  FaUsers,
  FaRocket,
  FaRobot,
  FaSchool,
  FaPenFancy,
  FaClipboardList,
} from "react-icons/fa";
import { SiGoogleclassroom } from "react-icons/si";
import { ReactNode } from "react";
import { impact } from "@/constants/profile";

export interface GallerySlide {
  id: string;
  image?: string;
  gradient: string;
  icon: ReactNode;
  title: string;
  organization: string;
  date: string;
  caption: string;
  imageAlt: string;
}

export interface Statistic {
  icon: ReactNode;
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

export interface TimelineEntry {
  year: string;
  items: string[];
  isFuture?: boolean;
  highlight?: boolean;
}

export interface Initiative {
  icon: ReactNode;
  title: string;
  description: string;
}

export const sectionTitle = "Building the Next Generation of Problem Solvers";

export const sectionSubtitle =
  "Free, open-access learning infrastructure built through teaching, mentoring, publishing, and developer education — reaching 15,000+ event attendees and 54,000+ developers.";

export const gallerySlides: GallerySlide[] = [
  {
    id: "math-workshop-one",
    image: "/sessions/tawhid-bin-omar-math-workshop.png",
    imageAlt:
      "Tawhid Bin Omar leading a mathematics problem-solving workshop at St. Joseph Higher Secondary School in Dhaka, Bangladesh — students working on Olympiad-level math problems on the whiteboard during a Math Club session.",
    gradient: "from-indigo-900/80 via-purple-900/80 to-pink-900/80",
    icon: <FaCalculator className="text-5xl text-purple-300" />,
    title: "Mathematics Problem-Solving Workshop",
    organization: "St. Joseph Higher Secondary School",
    date: "2024 – Present",
    caption:
      "Leading mathematics problem-solving workshops for aspiring Olympiad students at St. Joseph Higher Secondary School, covering number theory, combinatorics, and geometry.",
  },
  {
    id: "math-workshop",
    image: "/sessions/tawhid-bin-omar-math-bootcamp.jpg",
    imageAlt:
      "Tawhid Bin Omar teaching mathematics at St. Joseph Higher Secondary School Math Club in Dhaka — students engaged in collaborative problem solving during a Math Bootcamp session.",
    gradient: "from-indigo-900/80 via-purple-900/80 to-pink-900/80",
    icon: <FaCalculator className="text-5xl text-purple-300" />,
    title: "Mathematics Bootcamp Session",
    organization: "St. Joseph Higher Secondary School",
    date: "2024 – Present",
    caption:
      "Teaching mathematics through the Math Bootcamp program at St. Joseph Higher Secondary School, building strong problem-solving foundations for Olympiad aspirants.",
  },
  {
    id: "physics-demo",
    image: "/sessions/tawhid-bin-omar-physics-demonstration.jpg",
    imageAlt:
      "Tawhid Bin Omar conducting a physics demonstration for community outreach in Bangladesh — students observing a hands-on science experiment during a STEM education event.",
    gradient: "from-slate-900/80 via-blue-900/80 to-teal-900/80",
    icon: <FaRocket className="text-5xl text-purple-300" />,
    title: "Astrophysics, Astronomy Session",
    organization: "Community Outreach Program",
    date: "2025",
    caption:
      "Conducting interactive physics demonstrations during community outreach to spark curiosity about the natural world and encourage STEM learning.",
  },
  {
    id: "olympiad-mentoring",
    image: "/sessions/tawhid-bin-omar-olympiad-mentorship.jpg",
    imageAlt:
      "Tawhid Bin Omar mentoring Bangladesh Physics Olympiad (BdPhO) and mathematics Olympiad students at St. Joseph Higher Secondary School — preparing for national and international competitions.",
    gradient: "from-amber-900/80 via-purple-900/80 to-rose-900/80",
    icon: <FaStar className="text-5xl text-purple-300" />,
    title: "Olympiad Mentorship Program",
    organization: "BdPhO & St. Joseph Higher Secondary School",
    date: "2024 – Present",
    caption:
      "Mentoring students preparing for national and international Olympiads in mathematics and physics through structured problem-solving sessions and personalized guidance.",
  },
  {
    id: "stem-teaching-session",
    image: "/sessions/tawhid-bin-omar-teaching-session.jpg",
    imageAlt:
      "Tawhid Bin Omar teaching a STEM session to students in Bangladesh — a classroom problem-solving session led by the President of the St. Joseph Higher Secondary School Math Club.",
    gradient: "from-emerald-900/80 via-cyan-900/80 to-slate-900/80",
    icon: <FaChalkboardTeacher className="text-5xl text-purple-300" />,
    title: "Hosted a national math event with 22 segments",
    organization: "St. Joseph Higher Secondary School",
    date: "2025 – Present",
    caption:
      "Teaching STEM and problem solving in the classroom as President of the St. Joseph Higher Secondary School Math Club.",
  },
  {
    id: "8th-jmm-speech",
    image: "/sessions/tawhid-bin-omar-8thjmm-speech.JPG",
    imageAlt:
      "Tawhid Bin Omar delivering a speech at the 8th Josephite Math Mania, one of the largest mathematical events in Bangladesh.",
    gradient: "from-amber-900/80 via-purple-900/80 to-rose-900/80",
    icon: <FaStar className="text-5xl text-purple-300" />,
    title: "8th Josephite Math Mania",
    organization: "St. Joseph Higher Secondary School",
    date: "2026",
    caption:
      "Hosted the 8th Josephite Math Mania — one of the largest mathematical events in Bangladesh, uniting thousands of students across 22 segments of competition, workshops, and celebration.",
  },
  {
    id: "robotics-session",
    image: "/sessions/ndsctnp2.png",
    imageAlt:
      "Tawhid Bin Omar leading a robotics session with students in Bangladesh, guiding hands-on building and problem solving.",
    gradient: "from-cyan-900/80 via-slate-900/80 to-purple-900/80",
    icon: <FaRobot className="text-5xl text-purple-300" />,
    title: "Robotics Session",
    organization: "Community Outreach Program",
    date: "2025",
    caption:
      "Leading a robotics session where students explored hands-on building, logic, and problem solving.",
  },
  {
    id: "nokkhotropoth-drone-build",
    image: "/sessions/tnp2.png",
    imageAlt:
      "Members of Team Nokkhotropoth building an autonomous drone with a self-positioning system — a student robotics team co-founded by Tawhid Bin Omar working on autonomous navigation hardware in Bangladesh.",
    gradient: "from-cyan-900/80 via-slate-900/80 to-indigo-900/80",
    icon: <FaRobot className="text-5xl text-purple-300" />,
    title: "Autonomous Drone Build",
    organization: "Team Nokkhotropoth",
    date: "2025",
    caption:
      "Members of Team Nokkhotropoth building an autonomous drone with self positioning system",
  },
];

export const statistics: Statistic[] = [
  {
    icon: <FaRocket className="text-2xl" />,
    value: impact.projectsBuilt,
    suffix: "+",
    label: "Projects built over 9 years",
  },
  {
    icon: <FaUsers className="text-2xl" />,
    value: impact.toolUsers,
    suffix: "+",
    label: "STEM tool users",
  },
  {
    icon: <FaCalculator className="text-2xl" />,
    value: impact.mathEngineStudents,
    suffix: "+",
    label: "Students using the math engine",
  },
  {
    icon: <FaChalkboardTeacher className="text-2xl" />,
    value: impact.grepperDevelopers,
    suffix: "+",
    label: "Developers helped via Grepper",
  },
  {
    icon: <FaClipboardList className="text-2xl" />,
    value: impact.grepperBugs,
    suffix: "+",
    label: "Programming bugs solved",
  },
  {
    icon: <FaUsers className="text-2xl" />,
    value: impact.studentsTrained,
    suffix: "+",
    label: "Students trained",
  },
  {
    icon: <FaStar className="text-2xl" />,
    value: impact.nationalMedals,
    suffix: "+",
    label: "National medals earned by students",
  },
  {
    icon: <FaSchool className="text-2xl" />,
    value: impact.mathClubAttendees,
    suffix: "+",
    label: "People reached at 6 national events",
  },
  {
    icon: <FaBookOpen className="text-2xl" />,
    value: impact.problemsAuthored,
    suffix: "+",
    label: "Original problems authored",
  },
  {
    icon: <FaPenFancy className="text-2xl" />,
    value: impact.articlesHandouts,
    suffix: "+",
    label: "Articles & handouts authored",
  },
];

export const timelineEntries: TimelineEntry[] = [
  {
    year: "2022",
    items: [
      "Joined Josephite Math Club as an Academic Member",
      "Began building and shipping public software projects",
    ],
  },
  {
    year: "2023",
    items: [
      "Began tutoring mathematics to junior students",
      "Deepened involvement in Math Club activities",
      "Started contributing code answers on Grepper",
    ],
  },
  {
    year: "2024",
    items: [
      "Became Vice President & Head of Academics, Josephite Math Club",
      "Started teaching mathematics and programming workshops",
      "Led problem-solving sessions for Olympiad aspirants",
      "Started writing technical articles on Dev.to",
    ],
    highlight: true,
  },
  {
    year: "2024–2025",
    items: [
      "Launched the Math Bootcamp program",
      "Directed 6 national events reaching 15,000+ people",
      "Trained 500+ students in 9+ workshops; 300+ earned national medals",
      "Raised $12,000+ in sponsors",
      "Authored 1,000+ original problems plus 32+ articles and handouts",
      "Co-founded Team Nokkhotropoth × Hack Club assistive robotics",
    ],
    highlight: true,
  },
  {
    year: "2026",
    items: [
      "President of Josephite Math Club (one of the biggest in the country)",
      "Organized the 8th Josephite Math Mania — 5,000+ participants across 22 events",
      "Founded the Open Problem Solving Library with Dr. MAH Khan, Head of Mathematics, BUET",
      "Published 50+ advanced Math and Physics problems used by 500+ users",
      "Built a 60,000+ reader community",
      "Published 50+ Dev.to articles reaching 93,000+ readers",
      "Enabled 54,000+ developers to fix 85,000+ bugs via Grepper",
    ],
    highlight: true,
  },
  {
    year: "Future",
    items: [
      "National Open Learning Platform",
      "Teacher Academy & Training Program",
      "Problem Solving Curriculum Development",
      "Open STEM Library & Open Textbooks",
      "Student Research Incubation Program",
    ],
    isFuture: true,
  },
];

export const initiatives: Initiative[] = [
  {
    icon: <FaBookOpen className="text-2xl" />,
    title: "Open Problem Solving Library",
    description:
      "Founded with Dr. MAH Khan, Head of Mathematics at BUET. Free handouts, 50+ advanced problems, articles, and research in mathematics, physics, programming, and astronomy — used by 500+ users across Bangladesh.",
  },
  {
    icon: <FaStar className="text-2xl" />,
    title: "Olympiad Mentorship",
    description:
      "Structured preparation for national and international mathematics, physics, and astronomy Olympiads. 500+ students trained, with 300+ national medalists.",
  },
  {
    icon: <FaCalculator className="text-2xl" />,
    title: "Math & Programming Workshops",
    description:
      "Hands-on sessions in number theory, combinatorics, algorithms, and Python/C++ for school and Olympiad learners across 9+ workshops.",
  },
  {
    icon: <FaSchool className="text-2xl" />,
    title: "Literacy School Outreach",
    description:
      "Computational thinking and STEM sessions for under-resourced students at St. Joseph Literacy School.",
  },
  {
    icon: <FaPenFancy className="text-2xl" />,
    title: "Bangla Articles & Teacher Resources",
    description:
      "Bilingual articles, handouts, and teaching guides — 32+ authored — that help educators bring advanced topics into ordinary classrooms.",
  },
  {
    icon: <FaRocket className="text-2xl" />,
    title: "STEM Tools & Math Engine",
    description:
      "Independent tools used by 15,000+ people, including a math engine used by 1,000+ students across universities, classroom utilities, and Python curricula.",
  },
  {
    icon: <FaClipboardList className="text-2xl" />,
    title: "Developer Education",
    description:
      "Technical writing on Dev.to (50+ articles, 93,000+ readers) and Grepper answers that helped 54,000+ developers fix 85,000+ bugs.",
  },
];
