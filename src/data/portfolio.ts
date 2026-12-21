export type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "Web App"
  | "Frontend"
  | "Community";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  stack: string[];
  highlights: string[];
  image: string;
  alt: string;
  isPortrait?: boolean;
  featured?: boolean;
  accent: string;
  year: string;
  role: string;
  /** Optional links — drop your deployed URLs or GitHub repos here anytime */
  liveUrl?: string;
  githubUrl?: string;
}

export interface StackCategory {
  title: string;
  subtitle: string;
  accent: string;
  items: {
    name: string;
    note: string;
    level: "Core" | "Building" | "Tooling";
    color: string;
    logo?: string;
    logoBgLight?: boolean;
    customLogo?: never;
  }[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
  location: string;
  current?: boolean;
  details: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  badge: string;
  points: string[];
}

export const PROFILE = {
  fullName: "Md. Farhan Ishraq",
  shortName: "Farhan Ishraq",
  monogram: "FI",
  handle: "Galib",
  headlineRoles: [
    "ECE Student @ RUET",
    "MERN & Next.js Builder",
    "Aspiring Forward Deployment Engineer",
  ],
  location: "Rajshahi, Bangladesh",
  email: "farhangalib.cumilla@gmail.com",
  phone: "+880 1827-561764",
  phoneHref: "tel:+8801827561764",
  linkedin: "https://linkedin.com/in/md-farhan-ishraq1",
  linkedinLabel: "linkedin.com/in/md-farhan-ishraq1",
  portrait: "/images/galib-portrait.jpg",
  resumeImage: "/images/farhan-resume.png",
  summary:
    "A motivated Electrical & Computer Engineering (ECE) student at Rajshahi University of Engineering & Technology (RUET) blending full-stack web engineering with proven campus leadership, community building, and event coordination. Passionate about shipping modern, human-centered digital products with Next.js, React, Node.js, and MongoDB.",
  metrics: [
    { label: "RUET CGPA", value: "3.63", suffix: "/ 4.00" },
    { label: "Projects Built", value: "10", suffix: "+" },
    { label: "HSC & SSC GPA", value: "5.00", suffix: "Golden" },
    { label: "Leadership Roles", value: "03", suffix: "Major" },
  ],
  softSkills: [
    "Leadership",
    "Public Speaking",
    "Communication",
    "Teamwork",
    "Event Management",
    "Time Management",
    "Problem Solving",
    "Adaptability",
    "Organizational Skills",
  ],
  languages: [
    { name: "Bengali", level: "Native Proficiency" },
    { name: "English", level: "Professional Working Proficiency" },
  ],
  interests: [
    "Community Service",
    "Leadership Development",
    "Technology & Innovation",
    "Event Management",
    "Public Speaking",
    "Web Development",
  ],
  volunteerPoints: [
    "Organized multiple academic and cultural events during college.",
    "Assisted in volunteer coordination and on-ground event logistics.",
    "Collaborated closely with organizing committees for seamless program execution.",
  ],
  certifications: [
    {
      title: "National STEAM Olympiad — Campus Ambassador",
      issuer: "Ministry of Education, Bangladesh & Itesseract Technologies Ltd.",
      status: "Completed",
    },
    {
      title: "Google Digital Garage (Fundamentals of Digital Marketing)",
      issuer: "Google",
      status: "Completed",
    },
    {
      title: "Leadership & Event Management Workshops",
      issuer: "Academic & Co-curricular Programs",
      status: "Completed",
    },
    {
      title: "Microsoft Office — Productivity Tools",
      issuer: "Word & PowerPoint Proficiency",
      status: "Completed",
    },
  ],
  achievements: [
    "College Boys' Prefect (2023–2024)",
    "Cultural Prefect (2021–2022)",
    "Campus Ambassador — National STEAM Olympiad",
    "GPA 5.00 in HSC (2024)",
    "GPA 5.00 in SSC (2022)",
  ],
};

export const MARQUEE_ITEMS = [
  "NEXT.JS",
  "TYPESCRIPT",
  "REACT.JS",
  "TAILWIND CSS",
  "HEROUI",
  "JAVASCRIPT",
  "C++",
  "NODE.JS",
  "MONGODB",
  "SOCKET.IO",
  "POSTGRESQL",
  "MYSQL",
  "VS CODE",
  "ANTIGRAVITY",
  "FIGMA",
  "VERCEL",
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    title: "Languages & Foundations",
    subtitle: "Core web standards and foundational systems programming",
    accent: "#38BDF8",
    items: [
      {
        name: "JavaScript",
        note: "ES6+ & Async UI",
        level: "Core",
        color: "#FACC15",
        logo: "/images/tech-stacks/javascript.webp",
      },
      {
        name: "C++",
        note: "DSA & Problem Solving",
        level: "Core",
        color: "#3B82F6",
        logo: "/images/tech-stacks/cpp.webp",
      },
      {
        name: "HTML5",
        note: "Semantic Markup",
        level: "Core",
        color: "#F97316",
        logo: "/images/tech-stacks/html5.png",
      },
      {
        name: "CSS3",
        note: "Modern Layout & Motion",
        level: "Core",
        color: "#0EA5E9",
        logo: "/images/tech-stacks/css3.png",
      },
    ],
  },
  {
    title: "Frontend Engineering",
    subtitle: "Fast, responsive, type-safe component interfaces with modern React",
    accent: "#818CF8",
    items: [
      {
        name: "Next.js",
        note: "App Router & SSR",
        level: "Core",
        color: "#E2E8F0",
        logo: "/images/tech-stacks/nextjs.png",
        logoBgLight: true,
      },
      {
        name: "React",
        note: "Component Architecture",
        level: "Core",
        color: "#38BDF8",
        logo: "/images/tech-stacks/react.png",
      },
      {
        name: "TypeScript",
        note: "Type-Safe Frontend",
        level: "Core",
        color: "#3178C6",
        logo: "/images/tech-stacks/typescript.png",
      },
      {
        name: "Tailwind CSS",
        note: "Utility-First Styling",
        level: "Core",
        color: "#2DD4BF",
        logo: "/images/tech-stacks/tailwindcss.png",
      },
      {
        name: "HeroUI",
        note: "Modern UI Components",
        level: "Core",
        color: "#38BDF8",
      },
      {
        name: "DaisyUI",
        note: "Rapid UI Primitives",
        level: "Core",
        color: "#A78BFA",
      },
      {
        name: "Vite",
        note: "Fast Dev Bundling",
        level: "Core",
        color: "#818CF8",
        logo: "/images/tech-stacks/vite.png",
      },
      {
        name: "Context API",
        note: "Global State Flow",
        level: "Core",
        color: "#38BDF8",
      },
      {
        name: "React Hook Form",
        note: "Validated Forms",
        level: "Core",
        color: "#F472B6",
      },
      {
        name: "React Router",
        note: "SPA Navigation",
        level: "Core",
        color: "#FB7185",
      },
    ],
  },
  {
    title: "Backend & Database",
    subtitle: "APIs, real-time communication, NoSQL and relational databases",
    accent: "#34D399",
    items: [
      {
        name: "Node.js",
        note: "JavaScript Runtime",
        level: "Building",
        color: "#4ADE80",
        logo: "/images/tech-stacks/nodejs.png",
      },
      {
        name: "Express.js",
        note: "REST API Layer",
        level: "Building",
        color: "#94A3B8",
        logo: "/images/tech-stacks/express.png",
        logoBgLight: true,
      },
      {
        name: "MongoDB",
        note: "NoSQL Document DB",
        level: "Building",
        color: "#22C55E",
        logo: "/images/tech-stacks/mongodb.png",
      },
      {
        name: "Socket.io",
        note: "Real-Time WebSocket",
        level: "Building",
        color: "#06B6D4",
        logo: "/images/tech-stacks/socketio.png",
        logoBgLight: true,
      },
      {
        name: "PostgreSQL",
        note: "Relational SQL DB",
        level: "Building",
        color: "#60A5FA",
        logo: "/images/tech-stacks/postgresql.png",
      },
      {
        name: "MySQL",
        note: "Structured SQL DB",
        level: "Building",
        color: "#F59E0B",
        logo: "/images/tech-stacks/mysql.png",
      },
    ],
  },
  {
    title: "Tools, Design & Hosting",
    subtitle: "Shipping workflows, collaboration, Linux, and visual polish",
    accent: "#FBBF24",
    items: [
      {
        name: "Git & GitHub",
        note: "Version Control",
        level: "Tooling",
        color: "#E2E8F0",
        logo: "/images/tech-stacks/github.png",
        logoBgLight: true,
      },
      {
        name: "VS Code",
        note: "Code Editor",
        level: "Tooling",
        color: "#38BDF8",
        logo: "/images/tech-stacks/vscode.png",
      },
      {
        name: "Antigravity",
        note: "Agentic AI IDE",
        level: "Tooling",
        color: "#38BDF8",
        logo: "/images/tech-stacks/antigravity.png",
      },
      {
        name: "Vercel",
        note: "Next.js Deployment",
        level: "Tooling",
        color: "#F8FAFC",
        logo: "/images/tech-stacks/vercel.png",
        logoBgLight: true,
      },
      {
        name: "Netlify",
        note: "Static & JAMstack",
        level: "Tooling",
        color: "#2DD4BF",
        logo: "/images/tech-stacks/netlify.svg",
        logoBgLight: true,
      },
      {
        name: "NPM",
        note: "Package Management",
        level: "Tooling",
        color: "#EF4444",
        logo: "/images/tech-stacks/npm.png",
      },
      {
        name: "Linux",
        note: "CLI Environment",
        level: "Tooling",
        color: "#FBBF24",
        logo: "/images/tech-stacks/linux.png",
      },
      {
        name: "Figma",
        note: "UI Wireframing",
        level: "Tooling",
        color: "#FB923C",
        logo: "/images/tech-stacks/figma.png",
      },
      {
        name: "Canva",
        note: "Visual Design",
        level: "Tooling",
        color: "#22D3EE",
        logo: "/images/tech-stacks/canva.png",
      },
      {
        name: "MS Office",
        note: "Word & PowerPoint",
        level: "Tooling",
        color: "#60A5FA",
        logo: "/images/tech-stacks/ms-office.png",
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Rajshahi University of Engineering & Technology (RUET)",
    degree: "B.Sc. in Electrical & Computer Engineering (ECE)",
    period: "Ongoing",
    score: "CGPA: 3.63 / 4.00",
    location: "Rajshahi, Bangladesh",
    current: true,
    details:
      "Focusing on core electrical & computer engineering fundamentals alongside modern full-stack web development and campus technology initiatives.",
  },
  {
    institution: "Ispahani Public School & College, Cumilla Cantonment",
    degree: "Higher Secondary Certificate (HSC)",
    period: "2024",
    score: "GPA: 5.00 / 5.00",
    location: "Cumilla, Bangladesh",
    details:
      "Served as College Boys' Prefect while achieving a perfect GPA and leading campus-wide student events.",
  },
  {
    institution: "Ispahani Public School & College, Cumilla Cantonment",
    degree: "Secondary School Certificate (SSC)",
    period: "2022",
    score: "GPA: 5.00 / 5.00",
    location: "Cumilla, Bangladesh",
    details:
      "Balanced academic excellence with cultural leadership as Cultural Prefect and active event organization.",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "College Boys' Prefect",
    organization: "Ispahani Public School & College",
    period: "Nov 2023 – Jul 2024",
    badge: "Leadership",
    points: [
      "Led student discipline and maintained a positive, respectful academic environment.",
      "Coordinated directly with teachers and administration during institutional activities.",
      "Assisted in organizing college events, ceremonies, and official programs.",
      "Represented the student body in key leadership responsibilities.",
    ],
  },
  {
    role: "Campus Ambassador — National STEAM Olympiad",
    organization: "Ministry of Education, Bangladesh & Itesseract Technologies Ltd.",
    period: "2023",
    badge: "Ambassador",
    points: [
      "Promoted the National STEAM Olympiad across student networks and classrooms.",
      "Boosted student participation through structured campus outreach activities.",
      "Bridged communication between national organizers and student participants.",
      "Represented the organization within the campus community.",
    ],
  },
  {
    role: "Cultural Prefect",
    organization: "Ispahani Public School & College",
    period: "Oct 2021 – Sept 2022",
    badge: "Cultural",
    points: [
      "Organized cultural programs, stage performances, and student initiatives.",
      "Coordinated event planning, schedules, and backstage stage management.",
      "Encouraged active student participation across extracurricular events.",
      "Worked collaboratively with faculty advisors and organizing committees.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ruet-campus",
    index: "01",
    title: "RUETCampus",
    tagline: "Anonymous Campus Connections — Meet beyond the classroom.",
    summary:
      "A privacy-first anonymous campus chat experience built specifically for the RUET community with live server presence and instant zero-signup conversations.",
    description:
      "RUETCampus gives students at Rajshahi University of Engineering & Technology a calm, atmospheric space for spontaneous conversations outside the classroom. Built around a dark editorial interface with real-time online counters, live server status, zero account friction, and strict no-history privacy guidelines.",
    category: "Community",
    tags: ["Anonymous Chat", "Real-Time", "Privacy-First"],
    stack: ["Next.js", "Node.js", "Express.js", "Socket.io"],
    highlights: [
      "Zero sign-up, instant anonymous connection flow designed around RUET",
      "Live server indicator with real-time online user counter",
      "Strict no-chat-history architecture with built-in community safety notice",
      "Atmospheric dark campus photography hero with crisp typographic hierarchy",
    ],
    image: "/images/projects/ruet-campus.webp",
    alt: "RUETCampus anonymous campus chat web application landing page",
    featured: true,
    accent: "#60A5FA",
    year: "2026",
    role: "Full-Stack Developer & UI Designer",
    liveUrl: "https://ruetcampus.vercel.app/",
    githubUrl: "https://github.com/farhangalib-1/RUETCampus",
  },
  {
    id: "startupforge",
    index: "02",
    title: "StartupForge",
    tagline: "Build Your Startup With The Right Team.",
    summary:
      "A matchmaking platform connecting startup founders with developers, designers, marketers, and early collaborators to turn ideas into real ventures.",
    description:
      "StartupForge streamlines early-stage team building by letting founders publish startup ideas, list open roles, and recruit passionate collaborators. Designed with an ultra-clean floating pill navigation, soft blue radial focal glow, and frictionless startup discovery flows.",
    category: "Full-Stack",
    tags: ["Startup Platform", "Recruitment", "Role-Based Access"],
    stack: ["Next.js 15", "React 19", "Tailwind CSS", "HeroUI", "Lucide React", "Framer Motion", "Express.js", "MongoDB", "Better Auth", "Vercel", "Render"],
    highlights: [
      "Dedicated browsing flows for both Startups and Open Opportunities",
      "Clean SaaS floating glass navbar with clear primary call-to-action",
      "Founder sign-in, onboarding, and pricing tier architecture",
      "Focused typography and serene visual spacing built for conversion",
    ],
    image: "/images/projects/startupforge.webp",
    alt: "StartupForge platform homepage for connecting founders with collaborators",
    featured: true,
    accent: "#3B82F6",
    year: "2026",
    role: "Frontend & Architecture",
    liveUrl: "https://startup-forge-plum.vercel.app/",
    githubUrl: "https://github.com/farhangalib-1/StartupForge",
  },
  {
    id: "ideavault",
    index: "03",
    title: "IdeaVault",
    tagline: "Share Ideas, Spark Innovation.",
    summary:
      "A collaborative innovation hub where creators publish concepts, discover trending ideas, vote, and validate solutions through community feedback.",
    description:
      "IdeaVault brings creators and problem-solvers together in a vibrant feedback workspace. Users can explore trending concepts like AI education platforms and urban sustainability tools, join top discussions, and iterate on ideas with active community members.",
    category: "Full-Stack",
    tags: ["Idea Sharing", "Community", "Discussions"],
    stack: ["Next.js", "HeroUI", "Gravity UI Icons", "React Icons", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "Trending ideas feed with upvote counts and discussion metrics",
      "Top community discussions panel and live active-creators presence",
      "Dedicated authentication flow with Login and Register entry points",
      "Expressive illustration-led hero showcasing the live product workspace",
    ],
    image: "/images/projects/ideavault.webp",
    alt: "IdeaVault idea sharing and innovation platform interface",
    featured: true,
    accent: "#818CF8",
    year: "2026",
    role: "Developer & Designer",
    liveUrl: "https://idea-vault-phi.vercel.app/",
    githubUrl: "https://github.com/farhangalib-1/idea-vault",
  },
  {
    id: "bloodlink",
    index: "04",
    title: "BloodLink",
    tagline: "Donate Blood, Save Lives.",
    summary:
      "A compassionate blood donation web platform connecting verified donors with patients, highlighting donation drives, safety steps, and events.",
    description:
      "BloodLink transforms an urgent social-impact workflow into a reassuring, trustworthy web experience. Visitors can immediately donate or locate donors, explore upcoming drives, read awareness articles, and understand the verified safety process at a glance.",
    category: "Community",
    tags: ["Blood Donation", "Role-Based Access", "Payments"],
    stack: ["Next.js", "Tailwind CSS", "HeroUI", "Lucide Icons", "Node.js", "Express.js", "MongoDB", "Better Auth", "Stripe"],
    highlights: [
      "High-clarity dual CTAs for Donate Now and Find Donors",
      "Elevated trust bar detailing safe, tested, and verified donation workflows",
      "Navigation structured across Donate, Events, Donation, Blog, and Sign-in",
      "Warm clinical crimson accents balanced with clean white breathing room",
    ],
    image: "/images/projects/bloodlink.webp",
    alt: "BloodLink blood donation website landing page",
    accent: "#EF4444",
    year: "2025",
    role: "Full Stack Developer",
    liveUrl: "https://bloodlink-client.vercel.app/",
    githubUrl: "https://github.com/farhangalib-1/bloodlink-client",
  },
  {
    id: "digitools",
    index: "05",
    title: "DigiTools",
    tagline: "Supercharge Your Digital Workflow.",
    summary:
      "A modern digital storefront for AI tools, design assets, templates, and productivity software with shopping cart, pricing, and social proof.",
    description:
      "DigiTools packages digital products into a sleek SaaS storefront complete with category navigation, demo preview triggers, cart management, and a bold gradient stats banner emphasizing scale and customer rating.",
    category: "Web App",
    tags: ["Digital Tools", "JSON Data", "Pricing"],
    stack: ["React.js", "Tailwind CSS", "DaisyUI", "JSON", "Netlify"],
    highlights: [
      "Integrated cart state, product browsing, features, pricing, and FAQ",
      "Vibrant purple-to-violet KPI ribbon highlighting user and rating metrics",
      "Dual Explore Products and Watch Demo conversion actions",
      "Modern SaaS visual rhythm tuned for digital creators",
    ],
    image: "/images/projects/digitools.webp",
    alt: "DigiTools AI tools and digital workflow marketplace landing page",
    accent: "#A855F7",
    year: "2025",
    role: "Frontend Developer",
    liveUrl: "https://digitools-zeta.vercel.app/",
    githubUrl: "https://github.com/farhangalib-1/DigiTools",
  },
  {
    id: "boi-bondhu",
    index: "06",
    title: "Boi Bondhu",
    tagline: "Your Ultimate Book Haven.",
    summary:
      "A vibrant literary community and book discovery platform celebrating both Bengali and English titles with membership perks and reader profiles.",
    description:
      "Boi Bondhu creates a welcoming digital library where book lovers discover, share, and connect around literature. It features a live promotional ticker highlighting Bengali classics, an organized book catalog, and personal reader profile spaces.",
    category: "Community",
    tags: ["Book Borrowing", "Authentication", "Book Discovery"],
    stack: ["Next.js", "React.js", "Tailwind CSS", "HeroUI", "DaisyUI", "MongoDB", "Better Auth", "Vercel", "Animate.css", "SwiperJS"],
    highlights: [
      "Live announcement banner highlighting Bengali titles and membership discounts",
      "Dedicated All Books catalog and My Profile views",
      "Clean friendly reading illustration paired with bold typographic hero",
      "Login flow ready for personalized reading shelves",
    ],
    image: "/images/projects/boi-bondhu.webp",
    alt: "Boi Bondhu Bengali and English book community website",
    accent: "#EC4899",
    year: "2025",
    role: "Frontend Developer",
    liveUrl: "https://boi-bondu.vercel.app/",
    githubUrl: "https://github.com/farhangalib-1/Boi-Bondu",
  },
  {
    id: "dragon-news",
    index: "07",
    title: "The Dragon News",
    tagline: "Journalism Without Fear or Favour.",
    summary:
      "A classic three-column news portal featuring breaking news tickers, category feeds, article actions, and Google/GitHub social sign-in.",
    description:
      "The Dragon News pairs an authentic newspaper masthead and live date line with a modern React architecture. Readers browse categorized stories (Breaking, Regular, International, Sports, Entertainment), bookmark or share articles, and authenticate with social providers.",
    category: "Web App",
    tags: ["News Portal", "Social Login", "Categories"],
    stack: ["Next.js", "React.js", "Tailwind CSS", "HeroUI", "DaisyUI", "MongoDB", "Better Auth", "Vercel", "Animate.css", "SwiperJS"],
    highlights: [
      "Editorial newspaper masthead with dynamic date and Latest breaking ticker",
      "Three-column layout with category navigation, feed cards, and auth sidebar",
      "Article author metadata with quick bookmark and share controls",
      "Google and GitHub login UI integration points",
    ],
    image: "/images/projects/dragon-news.webp",
    alt: "The Dragon News dynamic news portal web application",
    accent: "#F43F5E",
    year: "2025",
    role: "Frontend Developer",
    liveUrl: "https://dragon-news-app-seven.vercel.app/",
    githubUrl: "https://github.com/farhangalib-1/Dragon-News-App",
  },
  {
    id: "english-janala",
    index: "08",
    title: "English জানালা",
    tagline: "English is Easy!!! — Interactive Bilingual Learning.",
    summary:
      "A friendly Bengali-English vocabulary and language learning platform designed to make everyday English mastery simple and interactive.",
    description:
      "English Janala removes the intimidation from learning English for Bengali speakers through clear Bengali guidance, structured lesson sections, FAQ help, and a welcoming onboarding card built for learners at every level.",
    category: "Frontend",
    tags: ["Vocabulary Learning", "Search", "Interactive Lessons"],
    stack: ["HTML5", "Tailwind CSS", "DaisyUI", "Vanilla JavaScript"],
    highlights: [
      "Native Bengali + English copy tailored for local learners",
      "Quick onboarding form with instant Get Started flow",
      "Clear top navigation for FAQ, Learn modules, and account session",
      "Bright, encouraging visual design focused on clarity and comfort",
    ],
    image: "/images/projects/english-janala.webp",
    alt: "English Janala bilingual language learning platform",
    accent: "#0EA5E9",
    year: "2025",
    role: "Frontend Developer",
    liveUrl: "https://farhangalib-1.github.io/English-Janala/",
    githubUrl: "https://github.com/farhangalib-1/English-Janala",
  },
  {
    id: "keenkeeper",
    index: "09",
    title: "KeenKeeper",
    tagline: "Friends to keep close in your life.",
    summary:
      "A calm personal CRM and relationship tracker helping you nurture meaningful friendships with stats, timelines, and check-in insights.",
    description:
      "KeenKeeper treats friendships with the care they deserve. Featuring a serene forest-green editorial aesthetic, it tracks total friends, who is on track, who needs attention, and monthly interactions alongside a dedicated Timeline and Stats dashboard.",
    category: "Frontend",
    tags: ["Task Management", "Analytics", "Timeline"],
    stack: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "CSS", "Recharts", "React Router"],
    highlights: [
      "Minimal KPI cards for Total Friends, On Track, Need Attention, and Interactions",
      "Dedicated Home, Timeline, and Stats views for relationship tracking",
      "Clean distraction-free + Add a Friend primary workflow",
      "Thoughtful whitespace and deep botanical green accent palette",
    ],
    image: "/images/projects/keenkeeper.webp",
    alt: "KeenKeeper personal relationship tracker dashboard",
    accent: "#10B981",
    year: "2025",
    role: "Frontend Developer",
    liveUrl: "https://keen-keeper-psi-nine.vercel.app/",
    githubUrl: "https://github.com/farhangalib-1/Keen-Keeper",
  },
  {
    id: "payoo",
    index: "10",
    title: "Payoo",
    tagline: "Easy Pay | Secure Pay — Mobile Wallet UI.",
    summary:
      "A mobile-first digital wallet and MFS authentication interface designed for fast, effortless phone number and 4-digit PIN payments.",
    description:
      "Payoo explores clean, frictionless mobile fintech UX inspired by everyday mobile financial services in Bangladesh. With crisp rounded form inputs, clear hierarchy, and brand-first violet identity, it delivers a trustworthy mobile payment experience.",
    category: "Frontend",
    tags: ["Mobile Banking", "Transactions", "PIN Security"],
    stack: ["HTML", "CSS", "DaisyUI", "Vanilla JavaScript"],
    highlights: [
      "Dedicated mobile-first card layout optimized for thumb reach",
      "Clean Mobile Number and 4-Digit PIN authentication inputs",
      "Sharp origami-bird brand identity and indigo/violet CTA styling",
      "Lightweight, responsive execution for rapid mobile loading",
    ],
    image: "/images/projects/payoo.webp",
    alt: "Payoo mobile wallet login interface",
    isPortrait: true,
    accent: "#6366F1",
    year: "2025",
    role: "Frontend Developer",
    liveUrl: "https://payoo-mobile-banking-app.vercel.app/",
    githubUrl: "https://github.com/farhangalib-1/payoo-mobile-banking-app",
  },
];
