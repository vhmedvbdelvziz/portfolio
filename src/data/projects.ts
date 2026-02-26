export type ProjectCategory = "Full-Stack Web" | "UI/UX Showcase";

export type ProjectItem = {
  slug: string;
  projectUrl: string;
  title: string;
  shortDescription: string;
  overview: string;
  image: string;
  category: ProjectCategory;
  role: string;
  timeline: string;
  stack: string[];
  challenge: string;
  solution: string;
  impact: string;
};

export const projects: ProjectItem[] = [
  {
    slug: "portfolio-website",
    projectUrl: "https://vhmedvbdelvziz.xyz/",
    title: "Portfolio Website",
    shortDescription: "A clean personal portfolio website to showcase work, skills, and contact details.",
    overview:
      "CommerceHub is a full-stack web platform built to help local brands manage products, customers, and orders in one place with a smooth admin experience.",
    image: "/projects/portfolio-website.jpg",
    category: "Full-Stack Web",
    role: "Full-Stack Developer",
    timeline: "8 Weeks",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    challenge: "Manual order tracking and poor visibility over inventory and customer activity.",
    solution: "Designed a unified dashboard with product management, analytics widgets, and order lifecycle controls.",
    impact: "Reduced manual operations time and improved order processing consistency for the team.",
  },
  {
    slug: "noor-al-quran",
    projectUrl: "https://noor-alquran.vhmedvbdelvziz.xyz/",
    title: "Noor Al-Quran",
    shortDescription: "A religious website offering the Quran, Adhkar, and real-time prayer times in one place.",
    overview:
      "TaskFlow Suite is a productivity platform that allows teams to organize work through shared boards, priorities, and progress tracking.",
    image: "/projects/noor-al-quran.jpg",
    category: "Full-Stack Web",
    role: "Full-Stack Developer",
    timeline: "6 Weeks",
    stack: ["React", "Express", "MongoDB", "Socket.IO"],
    challenge: "Teams needed a lightweight tool for planning and monitoring tasks without complex setup.",
    solution: "Built a modular board workflow with role permissions, comments, and status history.",
    impact: "Helped teams improve delivery transparency and daily collaboration efficiency.",
  },
  {
    slug: "fullstack-soon",
    projectUrl: "#",
    title: "SOON",
    shortDescription: "",
    overview:
      "LearnSpace is a full-stack LMS solution for educational content delivery, student progress tracking, and simple instructor workflows.",
    image: "",
    category: "Full-Stack Web",
    role: "Full-Stack Developer",
    timeline: "10 Weeks",
    stack: ["Next.js", "Prisma", "MySQL", "Tailwind CSS"],
    challenge: "Educators needed a clean platform to publish lessons and monitor student outcomes.",
    solution: "Implemented course modules, quiz engine, and instructor dashboard with learner insights.",
    impact: "Improved learning continuity and gave instructors actionable progress visibility.",
  },
  {
    slug: "fitness-app-nti-final-project",
    projectUrl: "https://www.behance.net/gallery/234980451/Fitness-App-NTI-Final-Project",
    title: "Fitness App - NTI Final Project",
    shortDescription: "A simple fitness app design focused on helping users track workouts and stay motivated.",
    overview:
      "FinTrack is a UI/UX showcase exploring clean data hierarchy, card-based metrics, and frictionless interaction patterns.",
    image: "/projects/fitness-app-nti-final-project.jpg",
    category: "UI/UX Showcase",
    role: "UI/UX Designer",
    timeline: "3 Weeks",
    stack: ["Figma", "Design System", "Prototyping"],
    challenge: "Financial interfaces often overload users with dense and hard-to-scan information.",
    solution: "Created a visual system with clear information hierarchy and contextual actions.",
    impact: "Boosted readability and reduced interaction friction in testing feedback sessions.",
  },
  {
    slug: "basic-hall-mobile-app-case-study",
    projectUrl: "https://www.behance.net/gallery/244293327/Basic-Hall-Mobile-App-Case-Study",
    title: "Basic Hall - Mobile App Case Study",
    shortDescription: "A simple mobile app design focused on providing an easy shopping experience for browsing and purchasing everyday clothing.",
    overview:
      "HealthApp is a UX case study centered around accessibility, calm interface behavior, and simple daily healthcare flows.",
    image: "/projects/basic-hall-mobile-app-case-study.jpg",
    category: "UI/UX Showcase",
    role: "UI/UX Designer",
    timeline: "4 Weeks",
    stack: ["Figma", "User Flows", "Wireframing"],
    challenge: "Users struggled with fragmented health tasks across multiple disconnected screens.",
    solution: "Designed a guided journey for booking, tracking, and accessing key health information.",
    impact: "Improved overall task completion confidence and reduced cognitive load.",
  },
  {
    slug: "uiux-soon",
    projectUrl: "#",
    title: "SOON",
    shortDescription: "",
    overview:
      "TravelMate is a UI/UX redesign focused on trust-building visuals, clearer CTAs, and smoother booking steps.",
    image: "",
    category: "UI/UX Showcase",
    role: "UI/UX Designer",
    timeline: "3 Weeks",
    stack: ["UX Research", "Figma", "Interaction Design"],
    challenge: "The previous journey had high drop-off due to unclear navigation and weak content structure.",
    solution: "Reorganized user flow and refined interface components with stronger visual guidance.",
    impact: "Produced a cleaner experience with better clarity across discovery and booking stages.",
  },
];
