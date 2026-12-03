import React from "react";

export const personalInfo = {
  name: "Pulaboina Vamshi",
  displayName: "Vamshi Mudiraj",
  brandName: "vamshi",
  role: "Full-Stack Developer & Data Science Engineer",
  shortBio: "B.Tech CSE (Data Science) Graduate from Malla Reddy University (CGPA: 8.85) & Trainee Software Engineer.",
  location: "Hyderabad, Telangana, India",
  email: "vmudiraj230@gmail.com",
  status: "Available for Full-Time & Freelance Roles",
  github: "https://github.com/VamshiMudiraj05",
  linkedin: "https://www.linkedin.com/in/vamshi05/",
  twitter: "https://x.com/vamshimudiraj",
  youtube: "https://www.youtube.com/@vamshi_verse",
  instagram: "https://www.instagram.com/vamshi__verse/",
  memePage: "https://www.instagram.com/mruh_meme_project_/",
  resume: "/Vamshi_SD.pdf",
  resumeUrl: "/Vamshi_SD.pdf",
  liveUrl: "https://vamshi.is-a.dev/",
};

export const rotatingRoles = [
  "Full-Stack Developer",
  "Student Content Creator",
  "YouTube Creator (15K+)",
  "Data Science Engineer",
  "Problem Solver",
];

export const heroBio = [
  {
    id: 1,
    content: (
      <>
        I build software products that are{" "}
        <strong className="font-semibold text-gray-900 dark:text-white">
          scalable, reliable, and delightful to use
        </strong>
        . From architecting robust RESTful backends in Java and Python to crafting interactive, fluid interfaces in React and Tailwind CSS, I ensure that{" "}
        <strong className="font-semibold text-gray-900 dark:text-white">
          clean code meets thoughtful product engineering
        </strong>
        .
      </>
    ),
  },
  {
    id: 2,
    content: (
      <>
        A Computer Science Engineering graduate specializing in{" "}
        <strong className="font-semibold text-gray-900 dark:text-white">
          Data Science (CGPA: 8.85)
        </strong>{" "}
        from{" "}
        <strong className="font-semibold text-gray-900 dark:text-white">
          Malla Reddy University, Hyderabad
        </strong>
        . Beyond engineering, I create{" "}
        <strong className="font-semibold text-gray-900 dark:text-white">
          student-focused tech and campus content
        </strong>{" "}
        reaching a combined community of{" "}
        <strong className="font-semibold text-[#c2185b] dark:text-[#f3b9c8]">
          35,000+ students and aspiring developers
        </strong>
        .
      </>
    ),
  },
];

export const techSkills = [
  { name: "React", category: "Frontend", color: "#61DAFB", level: "Expert" },
  { name: "Java", category: "Backend", color: "#EA2D2E", level: "Advanced" },
  { name: "Python", category: "Backend / Data Science", color: "#3776AB", level: "Advanced" },
  { name: "Spring Boot", category: "Backend", color: "#6DB33F", level: "Advanced" },
  { name: "FastAPI", category: "Backend", color: "#009688", level: "Advanced" },
  { name: "JavaScript", category: "Language", color: "#F7DF1E", level: "Expert" },
  { name: "TypeScript", category: "Language", color: "#3178C6", level: "Advanced" },
  { name: "Tailwind CSS", category: "Frontend", color: "#06B6D4", level: "Expert" },
  { name: "Node.js", category: "Backend", color: "#339933", level: "Advanced" },
  { name: "Express", category: "Backend", color: "#68A063", level: "Advanced" },
  { name: "MySQL", category: "Database", color: "#4479A1", level: "Advanced" },
  { name: "MongoDB", category: "Database", color: "#47A248", level: "Advanced" },
  { name: "PostgreSQL", category: "Database", color: "#4169E1", level: "Intermediate" },
  { name: "REST APIs", category: "Backend", color: "#FF5722", level: "Expert" },
  { name: "Playwright", category: "AI / Automation", color: "#2EAD33", level: "Advanced" },
  { name: "Docker", category: "DevOps", color: "#2496ED", level: "Intermediate" },
  { name: "Git", category: "Tools", color: "#F05032", level: "Expert" },
  { name: "GitHub", category: "Tools", color: "#8B5CF6", level: "Expert" },
  { name: "Postman", category: "Tools", color: "#FF6C37", level: "Advanced" },
  { name: "Figma", category: "Design", color: "#F24E1E", level: "Advanced" },
  { name: "Data Analytics", category: "Data Science", color: "#EC4899", level: "Advanced" },
];

export const experienceData = [
  {
    id: 1,
    company: "Isthara Parks Private Limited",
    location: "Hyderabad, India",
    role: "Trainee Software Engineer Intern",
    period: "May 2026 — Oct 2026",
    description:
      "Contributed to enterprise hospitality and co-living web applications across backend services and frontend interfaces. Worked with both Java and Python ecosystems to build scalable REST APIs, integrate databases, and deliver end-to-end product features.",
    responsibilities: [
      "Engineered backend services and RESTful APIs across Java (Spring Boot) and Python (FastAPI) workflows.",
      "Built responsive, accessible user interfaces using React and modern CSS.",
      "Optimized SQL and NoSQL database queries, schemas, and backend data integration.",
      "Integrated secure authentication, payment flows, and third-party APIs while troubleshooting system issues.",
      "Collaborated using Git in daily standups, code reviews, and Agile sprint delivery.",
    ],
    tools: ["Java", "Python", "React", "Spring Boot", "FastAPI", "REST APIs", "MySQL", "Git"],
  },
  {
    id: 2,
    company: "Freelance & Client Engineering",
    location: "Remote / Hyderabad",
    role: "Full-Stack Web Developer",
    period: "2024 — Present",
    description:
      "Architected and shipped production client websites, hospitality portals, quantitative analytics dashboards, and custom web applications deployed across Vercel and Render.",
    responsibilities: [
      "Built client platforms including WindIntel, InDining & Co., Kiplings Deli & Bistro, Snap Shot Photography, and Hotel Highway.",
      "Implemented full-stack architectures using React 19, Next.js, FastAPI, Python, Node.js, and MongoDB.",
      "Designed bespoke editorial interfaces and interactive experiences with Tailwind CSS and Motion.",
      "Deployed and maintained production sites on Vercel and Render with automated CI/CD workflows.",
    ],
    tools: ["React 19", "FastAPI", "Python", "Tailwind CSS", "TypeScript", "Node.js", "Vercel"],
  },
  {
    id: 3,
    company: "Malla Reddy University",
    location: "Hyderabad, India",
    role: "B.Tech CSE (Data Science) — CGPA 8.85",
    period: "2022 — 2026",
    description:
      "Graduated with distinction in Computer Science & Engineering with specialization in Data Science. Strong academic and practical foundation in Data Structures, OOP, DBMS, Machine Learning, and Software Engineering.",
    responsibilities: [
      "Graduated with top academic standing (CGPA: 8.85 / 10).",
      "Led technical project teams during hackathons and university showcases.",
      "Conducted data analysis and predictive modeling using Python, Pandas, and Scikit-Learn.",
    ],
    tools: ["Python", "Machine Learning", "Data Analytics", "Java", "DSA", "DBMS", "OOP"],
  },
];

export const projectsData = [
  {
    id: "nexgile-travai",
    title: "Nexgile-TravAI",
    category: "Full Stack",
    tagline: "Autonomous Enterprise Travel & Hospitality Management Platform.",
    description:
      "Decoupled cloud-native travel and Property Management System built with React 19 (SPA/PWA) and a high-concurrency FastAPI + MongoDB backend. Supports 7 enterprise role portals, WebSockets, SSE AI concierge streaming, dual Razorpay/PayPal checkout, and PDF document generation.",
    liveUrl: "https://nexgile-travai.vercel.app/",
    githubUrl: "https://github.com/VamshiMudiraj05/nexgile-travai",
    tech: ["React 19", "FastAPI", "Python", "MongoDB", "WebSockets", "PWA"],
    gradient: "from-[#FDE68A] via-[#FEF3C7] to-white",
    highlights: ["7 Enterprise Portals", "SSE AI Concierge", "Razorpay & PayPal", "Multi-Currency PMS"],
  },
  {
    id: "pg-made-eazy",
    title: "PG Made Eazy",
    category: "Full Stack",
    tagline: "Real-time PG listing, search, and booking platform.",
    description:
      "A comprehensive full-stack accommodation portal designed to streamline finding, verifying, and booking student and professional PGs. Features automated rental workflows, interactive maps, admin management, and secure PayPal payments.",
    liveUrl: "https://pg-made-eazy.vercel.app/",
    githubUrl: "https://github.com/VamshiMudiraj05/PGMadeEazy",
    tech: ["React", "Spring Boot", "MongoDB", "Tailwind CSS", "REST APIs"],
    gradient: "from-[#F9D3DD] via-[#F7E8EC] to-white",
    highlights: ["Real-time Search & Filters", "Booking Engine", "Admin Dashboard", "Automated Workflows"],
  },
  {
    id: "creator-sphere",
    title: "CreatorSphere",
    category: "Full Stack",
    tagline: "Influencer marketing & brand collaboration platform.",
    description:
      "A full-stack ecosystem bridging creators and brands. Enables brands to discover creators, launch targeted campaigns, track metrics in real time, and process automated milestone payouts.",
    liveUrl: "https://creator-sphere-iota.vercel.app/",
    githubUrl: "https://github.com/VamshiMudiraj05/CreatorSphere",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    gradient: "from-[#E0E7FF] via-[#EEF2FF] to-white",
    highlights: ["Creator Discovery", "Campaign Tracker", "Analytics Dashboard", "Secure Messaging"],
  },
  {
    id: "dsa-tracker-extension",
    title: "LoopLog — DSA Tracker",
    category: "Full Stack",
    tagline: "Active-recall DSA learning journal & Manifest V3 Chrome extension.",
    description:
      "Local-first full-stack DSA revision system paired with a Manifest V3 Chrome extension for LeetCode. Automatically captures accepted and failed submissions, tracks 1–5 confidence ratings across 25 DSA patterns, schedules spaced repetition, and syncs solutions to GitHub.",
    githubUrl: "https://github.com/VamshiMudiraj05/DSA-Tracker-Extension",
    tech: ["JavaScript", "Node.js", "Express v5", "Chrome MV3", "Docker"],
    gradient: "from-[#CFFAFE] via-[#ECFEFF] to-white",
    highlights: ["LeetCode Auto-Capture", "Spaced Repetition", "25 DSA Patterns", "GitHub Sync"],
  },
  {
    id: "instagram-automation",
    title: "InstaAuto",
    category: "Full Stack",
    tagline: "Keyword-triggered Instagram DM, comment & story automation SaaS.",
    description:
      "Full-stack social automation platform built with Next.js 16, React 19, TypeScript, and Supabase Postgres to manage keyword-triggered auto-replies across Instagram comments, DMs, and stories.",
    liveUrl: "https://instagram-automation-brown.vercel.app/",
    githubUrl: "https://github.com/VamshiMudiraj05/Instagram-Automation",
    tech: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Tailwind CSS"],
    gradient: "from-[#FCE7F3] via-[#FDF2F8] to-white",
    highlights: ["Keyword Triggers", "DM & Comment Flows", "Supabase Postgres", "Analytics UI"],
  },
  {
    id: "email-extractor",
    title: "Email-Extractor & Cold Outreach",
    category: "AI Agents",
    tagline: "Multi-agent LinkedIn employee discovery, email finder & SMTP outreach.",
    description:
      "Event-driven multi-agent automation platform combining Playwright, Node.js, Express v5, WebSockets, and Nodemailer SMTP. Discovers relevant company employees on LinkedIn, ranks high-affinity contacts, resolves verified business emails, and streamlines cold referral outreach.",
    githubUrl: "https://github.com/VamshiMudiraj05/Email-Extractor",
    tech: ["Node.js", "Playwright", "React 19", "Express v5", "WebSockets", "Nodemailer"],
    gradient: "from-[#E0F2FE] via-[#F0F9FF] to-white",
    highlights: ["Multi-Agent Pipeline", "Business Email Finder", "SMTP Cold Outreach", "Real-Time Stream"],
  },
  {
    id: "linkedin-referral-agent",
    title: "ReferPilot — LinkedIn Referral Agent",
    category: "AI Agents",
    tagline: "Browser Automation · Personalized LinkedIn referral outreach platform.",
    description:
      "Safety-first AI networking platform built with Playwright, Express v5, WebSockets, and React 19 that identifies relevant professionals on LinkedIn, matches target companies and roles, and automates personalized referral outreach.",
    githubUrl: "https://github.com/VamshiMudiraj05/Referral-Agent-LinkedIn",
    tech: ["Playwright", "Node.js", "React 19", "Express v5", "WebSockets"],
    gradient: "from-[#DBEAFE] via-[#EFF6FF] to-white",
    highlights: ["Connection Discovery", "Company & Role Matching", "Personalized Outreach", "Safety Controls"],
  },
  {
    id: "it-career-discovery-agent",
    title: "Job Scraper India",
    category: "AI Agents",
    tagline: "Multi-platform job discovery, matching & application tracker.",
    description:
      "Modular SQLite-backed job discovery and matching system focused on Software Development, Data Science, AI, and QA roles across India. Features adapters for LinkedIn, Naukri, and Indeed with configurable role filtering and explainable matching.",
    githubUrl: "https://github.com/VamshiMudiraj05/Job-Scraper",
    tech: ["Python", "Flask", "SQLite", "BeautifulSoup4", "curl_cffi"],
    gradient: "from-[#DCFCE7] via-[#F0FDF4] to-white",
    highlights: ["LinkedIn, Naukri & Indeed", "11 Role Categories", "SQLite Persistence", "Explainable Matching"],
  },
  {
    id: "github-automation",
    title: "Autonomous 30-Day Builder Agent",
    category: "AI Agents",
    tagline: "Cloud-scheduled autonomous engineering & GitHub commit agent.",
    description:
      "Enterprise-grade autonomous engineering agent running via GitHub Actions cron workflows, Python, FastAPI, and SQLAlchemy that plans 30-day technical roadmaps, implements tested code changes, writes documentation, and commits progress daily.",
    githubUrl: "https://github.com/VamshiMudiraj05/Github-Automation",
    tech: ["Python", "FastAPI", "SQLAlchemy", "GitHub Actions", "Pytest"],
    gradient: "from-[#EDE9FE] via-[#F5F3FF] to-white",
    highlights: ["30-Day Roadmaps", "Scheduled CI Execution", "Automated Testing", "Semantic Commits"],
  },
  {
    id: "naukri-job-agent",
    title: "Naukri Job Application Agent",
    category: "AI Agents",
    tagline: "Browser Automation · Automated job discovery and Quick Apply.",
    description:
      "Developed an AI-powered Naukri Job Application Agent to automate job discovery and streamline applications based on predefined search criteria. The agent leverages an existing candidate profile and resume to identify relevant opportunities and automate supported application workflows.",
    githubUrl: "https://github.com/VamshiMudiraj05",
    tech: ["AI Agents", "Browser Automation", "Web Interaction", "Job Filtering", "Workflow Automation"],
    gradient: "from-[#FEF3C7] via-[#FFFBEB] to-white",
    highlights: ["Role & Skill Matching", "Profile & Resume Sync", "Quick Apply Automation", "Zero Manual Repetition"],
  },
  {
    id: "text-to-sql",
    title: "Text-to-SQL Engine",
    category: "Data Science / ML",
    tagline: "Natural language to validated SQL translation & benchmarking.",
    description:
      "Modular Python and FastAPI backend converting natural language questions into validated SQL queries across dialects with semantic caching, security guardrails, automated benchmarking, and export endpoints.",
    githubUrl: "https://github.com/VamshiMudiraj05/Text-to-SQL",
    tech: ["Python", "FastAPI", "LLMs", "SQL", "Docker", "Pytest"],
    gradient: "from-[#D1FAE5] via-[#ECFDF5] to-white",
    highlights: ["Multi-Dialect SQL", "Security Guardrails", "Query Benchmarking", "REST API Export"],
  },
  {
    id: "cloud-commerce",
    title: "Cloud Commerce",
    category: "Full Stack",
    tagline: "High-performance modular e-commerce storefront.",
    description:
      "Modern e-commerce platform built with fast client-side state management, real-time product filtering, search autocomplete, persistent cart storage, and checkout flow.",
    liveUrl: "https://github.com/VamshiMudiraj05/Cloud-Commerce",
    githubUrl: "https://github.com/VamshiMudiraj05/Cloud-Commerce",
    tech: ["React", "Tailwind CSS", "JavaScript", "Node.js"],
    gradient: "from-[#F3E8FF] via-[#FAF5FF] to-white",
    highlights: ["Real-time Filters", "Persistent Cart", "Mock Checkout", "Fast Search"],
  },
  {
    id: "ctr-analysis",
    title: "CTR Machine Learning Analysis",
    category: "Data Science / ML",
    tagline: "Ad Click-Through Rate prediction & exploratory data analysis.",
    description:
      "An end-to-end data science project analyzing digital advertising datasets, performing feature engineering, identifying key drivers of user engagement, and training predictive classification models.",
    liveUrl: "https://github.com/VamshiMudiraj05/CTR-Analysis",
    githubUrl: "https://github.com/VamshiMudiraj05/CTR-Analysis",
    tech: ["Python", "Pandas", "Scikit-Learn", "Matplotlib", "Jupyter"],
    gradient: "from-[#FCE7F3] via-[#FDF2F8] to-white",
    highlights: ["Exploratory Data Analysis", "Predictive ML Model", "Feature Engineering", "Data Visualizations"],
  },
  {
    id: "windintel",
    title: "WindIntel",
    category: "Freelance",
    tagline: "Day-Ahead Wind Forecast & UK Wholesale Procurement Benchmark.",
    description:
      "Quantitative decision-support portal built for a UK electricity utility procurement desk. Interfaces with National Grid ESO and Elexon BMRS datasets to enforce zero-lookahead gate-closure cutoffs (11:00 UTC), evaluate BSC settlement forecast error margins, and simulate financial cash-out exposure.",
    liveUrl: "https://q7m2x9kp.vercel.app/",
    githubUrl: "https://github.com/VamshiMudiraj05/WindIntel",
    tech: ["React 19", "FastAPI", "Python", "Tailwind CSS v4", "Recharts", "Docker"],
    gradient: "from-[#E0F2FE] via-[#F0F9FF] to-white",
    highlights: ["Zero-Lookahead Forecasts", "1,488 BSC Periods", "Imbalance Risk Simulator", "Live Render API"],
  },
  {
    id: "kiplings-links",
    title: "Kiplings — Deli & Bistro",
    category: "Freelance",
    tagline: "European-inspired Deli, Bistro & Bakery digital link hub.",
    description:
      "Custom hospitality link hub built for Kiplings Deli & Bistro (Hyderabad), featuring a preloaded food & ambience image carousel, direct table booking integration, Swiggy/Zomato online ordering links, PDF menu access, and Google Maps & reviews routing.",
    liveUrl: "https://kiplings-links.vercel.app/",
    githubUrl: "https://github.com/VamshiMudiraj05/kiplings-links",
    tech: ["React 19", "Tailwind CSS v4", "Vite", "JavaScript"],
    gradient: "from-[#FEF3C7] via-[#FFFBEB] to-white",
    highlights: ["Preloaded Photo Carousel", "Table Booking Hub", "Interactive Order Modal", "PDF Menu Viewer"],
  },
  {
    id: "snapshotphotography",
    title: "Snap Shot Photography",
    category: "Freelance",
    tagline: "Wedding Photography, Pre-Wedding & Cinematic Films Studio.",
    description:
      "Editorial portfolio and booking website for Snap Shot Photography serving Telangana & Andhra Pradesh. Features curated wedding, pre-wedding, and milestone chapters, DI colour-graded films showcase, lightbox gallery viewer, FAQ section, and WhatsApp inquiry drawer.",
    liveUrl: "https://snapshotphotography.vercel.app/",
    githubUrl: "https://github.com/VamshiMudiraj05/snapshotphotography",
    tech: ["React 19", "Vite", "JavaScript", "CSS3"],
    gradient: "from-[#FEE2E2] via-[#FEF2F2] to-white",
    highlights: ["Editorial Chapters", "Films Showcase", "Lightbox Gallery", "WhatsApp Inquiry Drawer"],
  },
  {
    id: "indining",
    title: "InDining & Co.",
    category: "Freelance",
    tagline: "Corporate & Institutional Dining and Cafeteria Management Website.",
    description:
      "Production corporate hospitality website for InDining & Co., delivering turnkey cafeteria management and institutional food services across Indian IT parks, corporate HQs, and universities with luxury editorial styling and Motion animations.",
    liveUrl: "https://indining.vercel.app/",
    githubUrl: "https://github.com/VamshiMudiraj05/indining",
    tech: ["React 19", "Tailwind CSS v4", "Motion", "React Router", "Vite"],
    gradient: "from-[#FDE68A] via-[#FFFBEB] to-white",
    highlights: ["Editorial Brand System", "Multi-Page Routing", "Motion Choreography", "Mobile Responsive"],
  },
  {
    id: "hotel-highway",
    title: "Hotel Highway",
    category: "Freelance",
    tagline: "Interactive Digital Restaurant Menu & QR Dining Experience.",
    description:
      "Modern dark-themed digital restaurant menu application built for Hotel Highway, featuring an animated interactive intro reveal, categorized starters and main course browsing, and smooth Framer Motion transitions optimized for QR code scanning.",
    liveUrl: "https://hotel-highway.vercel.app/",
    githubUrl: "https://github.com/VamshiMudiraj05/Hotel-Highway",
    tech: ["React 19", "Tailwind CSS v4", "Framer Motion", "Vite"],
    gradient: "from-[#E5E7EB] via-[#F3F4F6] to-white",
    highlights: ["Animated Intro Reveal", "Categorized Digital Menu", "QR Mobile UX", "Framer Motion"],
  },
];

export const contentCreationData = {
  headline: "Empowering 35K+ Students with Tech & Relatable Content",
  subheading:
    "Building an active digital community of 35,000+ students across YouTube and Instagram by delivering honest engineering guides, relatable campus humor, and practical coding tutorials.",
  stats: {
    totalAudience: "35K+",
    youtubeSubs: "15,000+",
    memeFollowers: "15,000+",
    instaFollowers: "5,000+",
    totalImpressions: "1.2M+",
  },
  platforms: [
    {
      id: "youtube",
      name: "YouTube Channel",
      handle: "@vamshi_verse",
      reach: "15,000+ Subscribers",
      type: "Long & Short Form Video",
      focus: "Student Tech Guides & Roadmaps",
      description:
        "Comprehensive engineering roadmaps, full-stack project builds, semester study tactics, and honest survival tips designed for college students.",
      tags: ["Web Dev Tutorials", "Engineering Roadmaps", "Placement Prep", "Student Tech Hacks"],
      url: "https://www.youtube.com/@vamshi_verse",
      accent: "#EF4444",
      gradient: "from-red-500/10 via-rose-500/5 to-transparent",
      badgeColor: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
      highlightMetric: "15K Subs",
      iconType: "youtube",
    },
    {
      id: "meme-page",
      name: "MRUH Meme Project",
      handle: "@mruh_meme_project_",
      reach: "15,000+ Followers",
      type: "Hyper-Engaged Campus Community",
      focus: "Relatable Student Life & Campus Culture",
      description:
        "The go-to viral hub for college students—capturing exam panic, viva experiences, 11:59 PM deadlines, and authentic campus humor with viral reach.",
      tags: ["Campus Memes", "MRUH Relatability", "Hostel Stories", "Student Humor"],
      url: "https://www.instagram.com/mruh_meme_project_/",
      accent: "#F59E0B",
      gradient: "from-amber-500/10 via-orange-500/5 to-transparent",
      badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
      highlightMetric: "15K Followers",
      iconType: "laugh",
    },
    {
      id: "instagram",
      name: "Instagram Creator Profile",
      handle: "@vamshi__verse",
      reach: "5,000+ Followers",
      type: "Short-Form Reels & Stories",
      focus: "Student Developer Life & Quick Tips",
      description:
        "30-second coding tricks, day in the life of a student developer, desk setups, productivity tools, and daily interactive Q&As with aspiring engineers.",
      tags: ["Developer Reels", "Coding Tips", "Day In The Life", "Productivity"],
      url: "https://www.instagram.com/vamshi__verse/",
      accent: "#EC4899",
      gradient: "from-pink-500/10 via-purple-500/5 to-transparent",
      badgeColor: "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20",
      highlightMetric: "5K Followers",
      iconType: "instagram",
    },
  ],
  pillars: [
    {
      id: 1,
      title: "🎓 Relatable Student Life",
      subtitle: "Connecting with the authentic student journey",
      description:
        "Covering the real college experience—from surviving back-to-back semesters and hostel food to viva struggles and last-minute exam preparation.",
    },
    {
      id: 2,
      title: "💻 Coding for College Students",
      subtitle: "Simplifying software engineering concepts",
      description:
        "Demystifying full-stack development, Java, React, and Data Structures without overwhelming jargon, making tech approachable for college beginners.",
    },
    {
      id: 3,
      title: "⚡ Viral Campus Culture & Memes",
      subtitle: "High-engagement humor & viral storytelling",
      description:
        "Curating top-tier relatable memes that spread organically through student WhatsApp groups, campus circles, and college communities.",
    },
    {
      id: 4,
      title: "🚀 Career & Internship Guidance",
      subtitle: "Navigating resumes, projects & placements",
      description:
        "Actionable advice on building portfolio projects that stand out, applying for off-campus internships, and gaining practical developer experience.",
    },
  ],
  showcaseItems: [
    {
      id: "video-1",
      title: "The Realistic CSE Engineering Roadmap (1st Year to Placements)",
      platform: "YouTube",
      category: "Career & Tech",
      views: "48K+ views",
      description: "A comprehensive guide on what skills actually matter in college vs what they teach in outdated syllabus.",
      tag: "Roadmap",
      duration: "14:20",
      gradient: "from-red-500/20 via-rose-500/10 to-transparent",
    },
    {
      id: "meme-1",
      title: "Exam Night at 3:00 AM vs When the Question Paper Arrives",
      platform: "College Meme Page",
      category: "Student Life",
      views: "120K+ reach",
      description: "Hyper-relatable meme series capturing the collective panic of university semester exams that went viral across colleges.",
      tag: "Campus Humor",
      duration: "Viral Post",
      gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    },
    {
      id: "reel-1",
      title: "3 Websites Every Engineering Student Must Know in 2026",
      platform: "Instagram Reel",
      category: "Student Hacks",
      views: "85K+ views",
      description: "Fast-paced, high-retention reel revealing productivity tools and free resources for college assignments and learning to code.",
      tag: "Productivity",
      duration: "0:45",
      gradient: "from-pink-500/20 via-purple-500/10 to-transparent",
    },
    {
      id: "video-2",
      title: "Building a Full Stack Project as a College Student from Scratch",
      platform: "YouTube",
      category: "Coding & Tech",
      views: "32K+ views",
      description: "Step-by-step walk-through building and deploying a React + Spring Boot application to put on student resumes.",
      tag: "Tutorial",
      duration: "22:15",
      gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
    },
    {
      id: "meme-2",
      title: "Internal Viva: Expectation vs Reality with the External Examiner",
      platform: "College Meme Page",
      category: "Student Life",
      views: "95K+ reach",
      description: "Relatable depiction of lab external exams that resonated with thousands of university engineering students.",
      tag: "Relatable",
      duration: "Viral Reel",
      gradient: "from-amber-500/20 via-yellow-500/10 to-transparent",
    },
    {
      id: "reel-2",
      title: "Day in the Life of a CSE Student & Developer",
      platform: "Instagram Reel",
      category: "Developer Life",
      views: "42K+ views",
      description: "Balancing college classes, coding projects, and content creation from morning till night.",
      tag: "Vlog",
      duration: "0:58",
      gradient: "from-rose-500/20 via-pink-500/10 to-transparent",
    },
  ],
};
