// Single source of truth for portfolio content.
// Mirrors portfolio-site/index.html and public/Aditya_Murarka_Resume.pdf — update them together.

export interface Basics {
  name: string;
  firstName: string;
  role: string;
  location: string;
  email: string;
  links: {
    github: string;
    linkedin: string;
    resume: string;
  };
  intro: string;
  summary: string;
  openTo: string;
  /** Optional transparent-background portrait for the hero ASCII canvas. Falls back to a lit sphere. */
  heroImage?: string;
}

export interface TitleHeld {
  title: string;
  period: string;
}

export interface Experience {
  company: string;
  tabLabel: string;
  url?: string;
  role: string;
  period: string;
  location?: string;
  /** Titles held at the company, most recent first. */
  titles?: readonly TitleHeld[];
  bullets: readonly string[];
}

export interface Project {
  title: string;
  subtitle: string;
  organization: string;
  description: string;
  tech: readonly string[];
  github?: string;
  live?: string;
}

export interface SkillGroup {
  category: string;
  items: readonly string[];
}

export interface Education {
  school: string;
  url: string;
  degree: string;
  period: string;
  location: string;
  gpa?: string;
  coursework?: readonly string[];
}

export interface Award {
  title: string;
  organization: string;
  date?: string;
  detail: string;
}

export interface Highlight {
  metric: string;
  label: string;
}

export interface Resume {
  basics: Basics;
  aboutTech: readonly string[];
  highlights: readonly Highlight[];
  experience: readonly Experience[];
  projects: readonly Project[];
  skills: readonly SkillGroup[];
  education: readonly Education[];
  awards: readonly Award[];
}

export const resume: Resume = {
  basics: {
    name: "Aditya Murarka",
    firstName: "aditya",
    role: "Full-Stack & AI Engineer",
    heroImage: "/profile.png",
    location: "San Jose, CA",
    email: "adityamurarka14@gmail.com",
    links: {
      github: "https://github.com/amurark3",
      linkedin: "https://www.linkedin.com/in/adityamurarka14",
      resume: "/Aditya_Murarka_Resume.pdf",
    },
    intro:
      "Full-stack and AI engineer in San Jose, CA with 5+ years building React and TypeScript front ends, Java, Python, and Node.js services, real-time systems, and now AI agents that cite their sources.",
    summary:
      "Full-stack and AI engineer in San Jose, CA with 5+ years building React and TypeScript front ends, Java, Python, and Node.js services, real-time systems, and AI agents. Previously at Walmart Global Tech and Nineleaps.",
    openTo: "Open to full-time full-stack and AI engineering roles in the U.S.",
  },

  aboutTech: [
    "TypeScript",
    "React / Next.js",
    "Java / Spring Boot",
    "Python / FastAPI",
    "Node.js",
    "LangChain & MCP",
    "Kafka",
    "PostgreSQL",
  ],

  highlights: [
    { metric: "3 min", label: "to edit club allocation parameters, down from 30, after I built bulk item editing" },
    { metric: "80+", label: "screens instrumented with Adobe Analytics, grown from a 20-screen MVP I led" },
    { metric: "93%", label: "frontend test coverage, alongside Java unit tests for Spring Boot services" },
    { metric: "~15%", label: "lower cloud spend in the affected area, after my dashboards exposed idle resources" },
  ],

  experience: [
    {
      company: "Pure Health Culture",
      tabLabel: "Pure Health",
      role: "Web Developer",
      period: "Sep 2026 – Present",
      bullets: [
        "Built and launched 10+ responsive Squarespace pages and sections, translating Figma designs into production-ready layouts across desktop and mobile while keeping the brand and design system consistent.",
        "Wrote custom CSS and JavaScript for navigation, tabs, accessibility, responsive behavior, gated member pages, and a Calendly integration, and resolved dozens of UI, content, and cross-device defects found in QA.",
        "Refined the B2B and B2C page structure, accessibility, SEO configuration, forms, membership flows, and reusable styling patterns, working with design and business stakeholders on what was feasible and how to build it.",
      ],
    },
    {
      company: "Walmart Global Tech",
      tabLabel: "Walmart",
      url: "https://tech.walmart.com/",
      role: "Software Engineer III",
      period: "Mar 2022 – Jul 2024",
      location: "Bengaluru, India",
      bullets: [
        "Developed Spring Boot REST APIs and Kafka consumers that process events from upstream producers and deliver real-time notifications for supply chain applications, with OAuth-based authentication and role-based access control (RBAC).",
        "Built real-time notifications across browser tabs: one Server-Sent Events connection owned by a SharedWorker and shared with every open tab over MessagePorts, reconnecting after failures and recovering missed events through REST APIs.",
        "Designed and developed the conversational UI for an enterprise RAG assistant and its integration with backend AI services: multi-turn conversations over supply chain and inventory data, streaming responses, and dynamic tables and interactive charts.",
        "Built bulk editing for item parameters in Omni Item Allocation, cutting the time to edit club allocation parameters from 30 minutes to 3; also built forecasting parameters on the item page, multi-market support, and a notifications panel for carrier and SFC alerts.",
        "Built spreadsheet-style inline multi-value editing for structured enterprise data: paste many values at once, with normalization, validation, and a review of previous against proposed values before saving.",
        "Rebuilt legacy AngularJS screens in React and TypeScript within a Module Federation micro-frontend architecture, preserving business functionality during an incremental rollout.",
        "Compared Mixpanel, Google Analytics, and other options, selected Adobe Analytics, and led a proof of concept and 20-screen MVP; instrumented the first 8+ feature screens, trained teammates, and guided instrumentation across 80+ screens.",
        "Built resource-utilization dashboards that informed infrastructure-team changes, lowering cloud spend in the affected area by about 15%.",
        "Added Java unit tests for Spring Boot services, raised frontend test coverage to 93% with Jest and React Testing Library, and reduced critical code-quality issues to zero. Coordinated the rollback of a failed shared component library release and set clearer verification steps. Deployed through Jenkins pipelines to Kubernetes workloads on Walmart Cloud Native Platform.",
        "Worked with external accessibility auditors to resolve their findings: clearer ARIA labeling, keyboard navigation, and focus management across React screens.",
        "Helped introduce Vite into an existing Babel-based project to speed up builds and local iteration; took part in frontend architecture decisions and release planning, reviewed code, and mentored engineers.",
      ],
    },
    {
      company: "Nineleaps Technology Solutions",
      tabLabel: "Nineleaps",
      url: "https://www.nineleaps.com/",
      role: "Software Engineer I",
      period: "Aug 2019 – Mar 2022",
      location: "Bengaluru, India",
      titles: [
        { title: "Software Developer Engineer 1", period: "2021–22" },
        { title: "Member of Technical Staff III", period: "2020–21" },
        { title: "Member of Technical Staff II", period: "2019–20" },
        { title: "Intern", period: "2019" },
      ],
      bullets: [
        "Led and mentored a five-engineer team delivering SPRY, a sports compliance platform, from sprint planning and scoping to client calls and releases.",
        "Built React and Redux interfaces for contract management and multi-step disclosure forms, with file uploads and interactive earnings dashboards, managing shared state across long workflows and integrating each screen with backend APIs.",
        "With the team and the client, prioritized seven or eight of ten planned workflows and deferred the rest, so the release kept its testing time.",
        "Built a shared React component library documented in Storybook, organized in a Yarn Workspaces monorepo with shared ESLint and Prettier standards, reducing duplicate UI code by about 30%.",
        "Reduced the JavaScript loaded up front with route-level code splitting (React.lazy and dynamic imports), Webpack bundle analysis, tree shaking, and lighter replacements for heavy libraries.",
        "Investigated First Contentful Paint and Cumulative Layout Shift with Lighthouse: deferred noncritical resources, reserved image dimensions, fixed shifts from asynchronously rendered content, and tuned font loading.",
        "Added section-level loading states so each part of a data-heavy page renders as soon as its own API responds, and virtualized infinite scrolling for large datasets that restores scroll position on navigation.",
        "Built a TypeScript content platform for nontechnical authors, with recursive tree navigation, reusable editing widgets, and Redux-Saga for asynchronous state.",
        "Implemented fixes for Content Security Policy, cross-site scripting, and cross-site request forgery findings from an external security audit of a client application.",
        "Internationalized a client application’s interface across locales, and integrated Razorpay subscription payments into apnaIAS, an education technology platform.",
        "Helped set shared code review conventions (blocking, non-blocking, and nit comments) backed by linting, formatting, and Sonar quality checks.",
        "Started as an intern on a survey management system, building survey creation, feedback collection, and survey management workflows.",
      ],
    },
  ],

  projects: [
    {
      title: "F1 AI",
      subtitle: "Agentic AI Assistant for Formula 1",
      organization: "Personal project · In active development",
      description:
        "An agentic assistant that answers Formula 1 questions only from data it has retrieved. A custom agent loop selects from 16 specialized tools — race analysis, lap-telemetry comparison, race prediction, read-only SQL over 75+ years of results, and regulation search — streams its progress to the interface, and fails over to a secondary model automatically. Aggregates computed in code and an automated checker for every driver–team claim keep answers grounded; 10 tools are callable from Claude Desktop and Cursor over MCP. I own the product, architecture, and data design; implementation is done with AI coding agents, gated by tests and CI.",
      tech: ["Next.js", "FastAPI", "DeepSeek", "Gemini", "LangChain", "Supabase pgvector", "scikit-learn", "MCP", "GitHub Actions"],
      github: "https://github.com/amurark3/F1-AI",
      live: "https://f1-ai-delta.vercel.app",
    },
    {
      title: "Elastic Face Recognition",
      subtitle: "One Service, Three AWS Architectures",
      organization: "Arizona State University · Solo project",
      description:
        "A face-recognition service implemented three ways for a graduate cloud computing course. On EC2, a Flask web tier stores uploads in S3 and queues only their keys in SQS for up to 15 workers, scaled by a custom queue-depth controller because AWS Auto Scaling was prohibited. On Lambda, detection and recognition run as container images from ECR. At the edge, an AWS IoT Greengrass device answers frames without faces locally. The course set the architecture and provided the recognition model; I implemented the services and configured every AWS resource.",
      tech: ["AWS S3", "EC2", "SQS", "Lambda", "ECR", "IAM", "IoT Greengrass", "Python", "Flask", "PyTorch", "Docker", "MQTT"],
    },
    {
      title: "WeVibe",
      subtitle: "iOS Dating App",
      organization: "Arizona State University · Team project",
      description:
        "Pairs two nearby users in a 24-hour chat with a limit of 20 messages each; it becomes a match only if both opt in. I developed most of the SwiftUI client — authentication, onboarding, profiles, photos, location, the matchmaking queue, and chat — including its Socket.IO real-time layer, and extended the Node.js backend with photo uploads, location sync, push notifications, message pagination, Apple Sign-In token revocation, and rate limiting for AI-generated bios.",
      tech: ["SwiftUI", "Node.js", "Express", "TypeScript", "Prisma", "PostgreSQL", "Socket.IO", "Firebase"],
    },
    {
      title: "Gotham Watch",
      subtitle: "Crime Analytics on a Knowledge Graph",
      organization: "Arizona State University · Team project",
      description:
        "Makes FBI county crime data (2011–2014) explorable through an interactive heat map and filters. I cleaned the data with pandas, modeled it with an OWL ontology as about 400,000 RDF triples in GraphDB on Azure, normalized inconsistent county FIPS codes so related records resolve to one graph node, and built the Flask API that turns filters into SPARQL and the React interface. Teammates contributed to the written report.",
      tech: ["React", "Python", "Flask", "SPARQL", "GraphDB", "Azure"],
      github: "https://github.com/amurark3/gotham-watch",
    },
    {
      title: "MoneyNest",
      subtitle: "Financial Literacy Through Games",
      organization: "Hackathon project",
      description:
        "A game-based financial literacy platform in English and Spanish for gig workers, students, immigrants, retirees, and single parents. Claude turns an opening conversation into a structured financial profile and health score; users then learn through Wealth Farm, an investing simulation on historical market data with personalized feedback from Claude, Term Match, and FinWord, a Wordle-style vocabulary game, earning XP on a shared leaderboard.",
      tech: ["Next.js", "React", "TypeScript", "Vercel AI SDK", "Claude", "Zod", "Supabase", "Tailwind CSS"],
      github: "https://github.com/ak-asu/ihack",
    },
  ],

  skills: [
    {
      category: "Languages",
      items: ["JavaScript", "TypeScript", "Python", "Java", "SQL", "Swift", "SPARQL"],
    },
    {
      category: "AI & Machine Learning",
      items: [
        "LangChain", "Vercel AI SDK", "Agentic AI", "RAG", "Structured Outputs", "MCP", "Claude", "DeepSeek",
        "Gemini", "Groq", "pgvector", "scikit-learn", "PyTorch", "NumPy", "Pandas",
      ],
    },
    {
      category: "Frontend",
      items: [
        "React", "Next.js", "Redux", "Zustand", "React Router", "SWR", "Tailwind CSS", "Material UI",
        "Squarespace", "Figma", "Storybook", "HTML5", "CSS3", "Responsive Design", "SwiftUI",
      ],
    },
    {
      category: "Backend & Data",
      items: [
        "Node.js", "Express", "FastAPI", "Spring Boot", "REST", "GraphQL", "PostgreSQL", "Supabase", "SQLite",
        "Firebase", "Prisma", "Flask", "Zod", "OAuth", "RBAC", "SSO", "JWT", "pgvector",
      ],
    },
    {
      category: "AWS",
      items: ["S3", "EC2", "SQS", "Lambda", "ECR", "IAM", "IoT Greengrass"],
    },
    {
      category: "Real-Time",
      items: ["WebSockets", "Server-Sent Events", "Kafka", "SharedWorker", "Socket.IO", "asyncio", "MQTT"],
    },
    {
      category: "Architecture & Performance",
      items: [
        "Micro Frontends", "Module Federation", "React Server Components", "Webpack", "Code Splitting",
        "Lazy Loading", "Core Web Vitals", "Lighthouse", "SEO", "WCAG",
      ],
    },
    {
      category: "Cloud, DevOps & Testing",
      items: [
        "Jest", "React Testing Library", "pytest", "Git", "CI/CD", "GitHub Actions", "Jenkins", "Kubernetes",
        "WCNP", "Docker", "Azure", "Vercel", "Render", "ESLint", "Ruff", "Adobe Analytics",
      ],
    },
  ],

  education: [
    {
      school: "Arizona State University",
      url: "https://www.asu.edu/",
      degree: "Master of Science in Software Engineering",
      period: "Aug 2024 – May 2026",
      location: "Tempe, AZ",
      gpa: "3.63 / 4.0",
      coursework: ["Data Structures & Algorithms", "Data Visualization", "Cybersecurity", "Cloud Computing"],
    },
    {
      school: "Manipal University Jaipur",
      url: "https://jaipur.manipal.edu/",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      period: "Aug 2015 – May 2019",
      location: "Jaipur, India",
    },
  ],

  awards: [
    {
      title: "Excellence Award",
      organization: "Walmart Global Tech",
      date: "May 2023",
      detail:
        "Individual award for work on Omni Item Allocation: bulk editing for item parameters (club allocation edits cut from 30 minutes to 3), allocation features, an Adobe Analytics rollout, code coverage above 85%, and zero critical code-quality issues.",
    },
    {
      title: "Team Award",
      organization: "Walmart Global Tech India",
      date: "Jan 2023",
      detail: "Recognized under the “Reuse over Reinvention” value for contributions to Omni Item Allocation.",
    },
    {
      title: "“Feather on the Hat” Awards",
      organization: "Nineleaps",
      date: "2019–22",
      detail: "Received multiple times during my years at Nineleaps.",
    },
    {
      title: "Spotlight Award",
      organization: "Nineleaps",
      date: "Mar 2021",
      detail: "Awarded as a Member of Technical Staff III.",
    },
    {
      title: "“Million Dollar Idea” Hackathon",
      organization: "Nineleaps",
      date: "Jun 2019",
      detail: "Winning entry, submitted as an intern.",
    },
  ],
};

/** Looks up an experience entry by its tab label; throws if missing so a content edit can't silently break the page. */
export function findExperience(tabLabel: string): Experience {
  const job = resume.experience.find((entry) => entry.tabLabel === tabLabel);
  if (!job) throw new Error(`No experience entry with tab label "${tabLabel}"`);
  return job;
}
