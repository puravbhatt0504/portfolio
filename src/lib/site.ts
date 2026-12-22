export const siteConfig = {
  name: "Purav Bhatt",
  shortName: "Purav",
  title: "Purav Bhatt | Full-Stack & AI Engineer",
  role: "Full-Stack & AI Engineer",
  // Canonical production origin. Used for metadataBase (OG/Twitter URLs) and to
  // avoid rendering a self-link in the socials row.
  url: "https://puravbhatt.me",
  description:
    "Portfolio of Purav Bhatt, a full-stack and AI engineer building reliable backends, production LLM features, and Flutter and Next.js apps.",
  availability: "Open to internships from January 2027, full-time roles, and contract work.",
  email: "pbhatt340@gmail.com",
  linkedin: "https://www.linkedin.com/in/pb0504/",
  resumeUrl: "/resume.pdf",
  services: [
    {
      title: "Frontend Experiences",
      description:
        "Marketing sites, portfolio builds, and product surfaces with motion, clarity, and conversion in mind.",
    },
    {
      title: "Full-Stack Delivery",
      description:
        "Next.js, TypeScript, and backend workflows connected into maintainable products that can keep shipping.",
    },
    {
      title: "Ops and Admin Tools",
      description:
        "Dashboards, internal tools, and business workflows that stay usable under real team pressure.",
    },
  ],
  process: [
    {
      step: "01",
      title: "Clarify the business goal",
      description:
        "Start from the outcome we want the interface or system to drive, not just the features list.",
    },
    {
      step: "02",
      title: "Shape the interaction model",
      description:
        "Map layout, motion, and information hierarchy so the product feels confident before the polish pass.",
    },
    {
      step: "03",
      title: "Build for real usage",
      description:
        "Translate the concept into production-ready code with data flow, responsiveness, and maintainability in place.",
    },
    {
      step: "04",
      title: "Polish and tighten",
      description:
        "Use motion, micro-details, and QA to make the final result feel premium instead of merely finished.",
    },
  ],
};

export type TimelineEntry = {
  title: string;
  org: string;
  location: string;
  period: string;
  points: string[];
};

export const experience: TimelineEntry[] = [
  {
    title: "Full-Stack Developer Intern",
    org: "City Fire Services India",
    location: "Delhi, India",
    period: "Sep 2025 – Oct 2026",
    points: [
      "Built and shipped Marka, the attendance and payroll platform used daily by field crews: two Flutter apps and a Next.js admin portal on Supabase.",
      "Designed the PostgreSQL data layer with Row-Level Security on every table; payroll and secret handling run server-side in Supabase Edge Functions, scheduled via pg_cron.",
      "Shipped GPS-verified check-in with a live crew map, on-device receipt OCR, leave approvals, push notifications, and automated salary slips.",
    ],
  },
  {
    title: "Data Science Intern",
    org: "IIIT Delhi",
    location: "Delhi, India",
    period: "Jul 2025 – Aug 2025",
    points: [
      "Cleaned and prepared research datasets with pandas, built scikit-learn baselines, and ran graph neural network training jobs for the research team.",
    ],
  },
];

export const education: TimelineEntry[] = [
  {
    title: "B.Tech, Artificial Intelligence and Data Science",
    org: "Guru Gobind Singh Indraprastha University",
    location: "Delhi, India",
    period: "Expected 2027",
    points: ["CGPA: 8.0 / 10"],
  },
];

export type FeaturedProject = {
  name: string;
  tag: string;
  desc: string;
  image: string;
  repo?: string;
  live?: string;
  demoVideo?: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    name: "Marka",
    tag: "Flutter · Next.js · Supabase",
    desc: "Attendance and payroll platform used daily by all 20 employees of a fire-services company: two Flutter apps and a Next.js admin portal with live GPS tracking, biometric check-in, OCR receipt scanning, and payroll.",
    image: "/projects/marka.jpg",
    live: "https://employee-manager-final.vercel.app",
    demoVideo: "/marka-demo.mp4",
  },
  {
    name: "RelayQ",
    tag: "Node.js · BullMQ · Redis · Postgres · Docker",
    desc: "Multi-tenant background-job service that survives workers being killed mid-flight: 33k jobs/min, and 0 lost or duplicated across 10k jobs under chaos testing.",
    image: "/projects/relayq.jpg",
    repo: "https://github.com/puravbhatt0504/relayq",
    live: "https://relayq-demo.onrender.com/demo",
    demoVideo: "/relayq-demo.mp4",
  },
  {
    name: "PulseBoard",
    tag: "Socket.io · Redis · Postgres · AWS CDK",
    desc: "Real-time collaborative Kanban with live cursors and shared editing, ran on ECS Fargate behind CloudFront (CDK) with AI on Bedrock, and a CI-gated RAG eval: citation precision 1.0, 10/10 prompt injections resisted.",
    image: "/projects/pulseboard.jpg",
    repo: "https://github.com/puravbhatt0504/pulseboard",
    live: "https://pulseboard-fmbj.onrender.com",
    demoVideo: "/pulseboard-demo.mp4",
  },
  {
    name: "Munshi",
    tag: "Python · FastAPI · LLM tool calling · MCP",
    desc: "Tool-calling AI agent for office ops (leave, tasks, invoice checks) in English and Hinglish: permissions checked in code, writes need human approval, and a 48-case eval on Groq and Gemini blocked 9/9 unauthorized requests. Ships an MCP server.",
    image: "/projects/munshi.jpg",
    repo: "https://github.com/puravbhatt0504/munshi",
    live: "https://munshi-3n0y.onrender.com",
  },
];
