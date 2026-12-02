import type { Dictionary } from "../types";

const en: Dictionary = {
  meta: {
    title: "M.S. Satria Prayudha | Cybersecurity & Fullstack Portfolio",
    description:
      "Portfolio of Muhamad Sandhy Satria Prayudha — Information Systems student specializing in fullstack web development and cybersecurity analysis.",
  },
  nav: {
    projects: "Projects",
    howIWork: "How I Work",
    experience: "Experience",
    about: "About Me",
    contact: "Contact Me",
  },
  hero: {
    signal: "PROFILE ONLINE // READY TO COLLABORATE",
    role: "Information Systems Student · Fullstack Web Developer · Cybersecurity Analyst L1",
    summary:
      "I build and support web systems while developing practical cybersecurity skills. My work spans frontend delivery, backend collaboration, client coordination, and Level 1 security analysis — with a focus on clear communication, structured execution, and continuous improvement.",
    downloadCv: "Download CV",
    cvEn: "English",
    cvId: "Indonesian",
    cvJa: "Japanese",
    cvZh: "Chinese",
    downloadPortfolio: "Download Portfolio PDF",
    portfolioPdf: "Portfolio PDF",
    portfolioEn: "English",
    portfolioId: "Indonesian",
    portfolioJa: "Japanese",
    portfolioZh: "Chinese",
    scroll: "Explore the work below",
  },
  techStack: {
    eyebrow: "CAPABILITIES",
    title: "Technology Stack",
    subtitle:
      "Tools I can use at a practical basic-to-intermediate level — spanning web delivery and cybersecurity-related workflows.",
    items: {
      html: "Build semantic page structure for secure, readable web UIs and form flows.",
      css: "Style responsive layouts and keep interfaces clear for ops and security tooling screens.",
      javascript: "Add interactive client logic and basic validation used in web apps and security labs.",
      react: "Compose reusable UI components for dashboards and product surfaces.",
      vite: "Spin up fast frontend tooling for prototypes and learning projects.",
      nextjs: "Deliver fullstack web apps with routing, APIs, and production-ready structure.",
      nestjs: "Structure backend services and REST APIs with modular, maintainable patterns.",
      tailwind: "Ship consistent UI systems quickly for portfolio and internal tools.",
      python: "Write scripts for automation, parsing logs, and lightweight security tooling.",
      sqlite: "Use lightweight local databases for apps, labs, and quick data experiments.",
      sql: "Query and reason about relational data — useful for app backends and alert investigation context.",
      postgres: "Work with production-grade relational databases for web systems.",
      linux: "Operate in terminal environments used across servers and security workflows.",
      ubuntu: "Administer common Linux desktops/servers for development and lab setups.",
      docker: "Package and run services consistently — helpful for labs and isolated environments.",
      burpsuite: "Practice basic web app testing: intercept, inspect, and understand request/response flows.",
      n8n: "Automate workflows that connect apps, alerts, and operational handoffs.",
      networking:
        "Apply networking basics — IP, subnetting, routing/switching, and traffic flow — to troubleshoot connectivity and support SOC-style investigation context.",
    },
  },
  projects: {
    eyebrow: "SELECTED WORK",
    title: "Projects",
    subtitle:
      "A selection of product and operations work across web platforms, fullstack repositories, and coordination systems.",
    featured: "Featured",
    github: "Repository",
    viewRepo: "View repository",
    items: [
      {
        id: "cakfest",
        title: "Cakrawala Festival Web",
        description:
          "Web system for festival operations and team coordination. I contributed to system planning, frontend structure, workflow design, and integration support so tasks and updates remained visible and actionable.",
        tags: ["System Planning", "Frontend", "Workflow", "Integration"],
        featured: true,
      },
      {
        id: "sync-cakrawala",
        title: "SYNC Cakrawala",
        description:
          "Authenticated coordination platform that organizes operational information into traceable workstreams while keeping decision authority with people, not automation.",
        tags: ["TypeScript", "Operations", "Coordination"],
        href: "https://github.com/PrayudhaSatria70/sync-cakrawala",
        featured: true,
      },
      {
        id: "cuanly",
        title: "Cuanly Platform",
        description:
          "Fullstack product split across frontend, backend, and database repositories — built for structured feature delivery and maintainable service boundaries.",
        tags: ["TypeScript", "Fullstack", "API"],
        href: "https://github.com/PrayudhaSatria70/cuanly-frontend",
      },
      {
        id: "trishanti",
        title: "Trishanti",
        description:
          "Paired frontend and backend repositories supporting interface implementation, API integration, and iterative product delivery.",
        tags: ["TypeScript", "Frontend", "Backend"],
        href: "https://github.com/PrayudhaSatria70/trishanti-frontend",
      },
      {
        id: "nun",
        title: "NUN",
        description:
          "Fullstack application work covering UI development and backend services for coordinated feature releases.",
        tags: ["TypeScript", "Fullstack"],
        href: "https://github.com/PrayudhaSatria70/nun-frontend",
      },
      {
        id: "exposera",
        title: "Exposera Frontend",
        description:
          "Frontend codebase focused on clean interface structure and product presentation for a modern web experience.",
        tags: ["TypeScript", "Frontend"],
        href: "https://github.com/PrayudhaSatria70/exposera-frontend",
      },
      {
        id: "portofolio",
        title: "Personal Portfolio",
        description:
          "This multilingual cybersecurity-themed portfolio site, built with Next.js and Tailwind CSS, including CV downloads in English, Indonesian, Japanese, and Chinese.",
        tags: ["Next.js", "Tailwind", "i18n"],
        href: "https://github.com/PrayudhaSatria70/Portofolio",
      },
    ],
  },
  howIWork: {
    eyebrow: "METHOD",
    title: "How I Work",
    subtitle:
      "A practical delivery loop that connects product building with security awareness, documentation, and teamwork.",
    stepsTitle: "Working Process",
    steps: [
      {
        title: "Understand",
        description:
          "Clarify goals, users, constraints, and risk areas before implementation or investigation begins.",
      },
      {
        title: "Build",
        description:
          "Deliver frontend, backend, and integrations with readable structure, usable interfaces, and steady feedback cycles.",
      },
      {
        title: "Secure / Monitor",
        description:
          "Apply baseline security judgment, review alerts, investigate anomalies, and escalate findings when required.",
      },
      {
        title: "Document / Improve",
        description:
          "Record decisions and outcomes, align with stakeholders, and refine the process for the next iteration.",
      },
    ],
    personalityTitle: "Working Style",
    mbtiLabel: "MBTI",
    mbtiValue: "INFJ-T · The Advocate",
    mbtiText:
      "I work best when tasks have clear purpose. I value careful analysis, accountability, and collaboration — traits that support both engineering delivery and security operations.",
    oceanTitle: "OCEAN Highlights",
    ocean: [
      {
        label: "Conscientiousness",
        value: "100%",
        note: "Structured execution, discipline, and reliable follow-through.",
      },
      {
        label: "Openness",
        value: "72%",
        note: "Willingness to learn new tools, ideas, and evolving threat patterns.",
      },
      {
        label: "Agreeableness",
        value: "72%",
        note: "Clear communication and constructive collaboration across teams.",
      },
    ],
    riasecTitle: "RIASEC",
    riasecText:
      "Top themes: Realistic, Social, and Conventional — hands-on technical work, supporting others, and operating within structured processes.",
    hardSkillsTitle: "Hard Skills",
    hardSkills: [
      "HTML / CSS / JavaScript",
      "React / Vite.js / Next.js",
      "Nest.js & REST APIs",
      "Tailwind CSS",
      "Python (basic)",
      "SQL / SQLite / PostgreSQL",
      "Linux / Ubuntu / Docker",
      "Burp Suite (basic)",
      "n8n automation",
      "Cybersecurity basics",
      "Networking fundamentals",
      "Microsoft Office (basic)",
      "Git (basic)",
    ],
    softSkillsTitle: "Soft Skills",
    softSkills: [
      "Continuous learning",
      "Analytical thinking",
      "Attention to detail",
      "Clear communication",
      "Team collaboration",
      "Structured planning",
      "Problem solving",
      "Documentation discipline",
      "Adaptability",
    ],
  },
  experience: {
    eyebrow: "EXPERIENCE",
    title: "Experience",
    subtitle:
      "Professional and organizational experience across technology delivery, cybersecurity support, client coordination, and event operations.",
    workTitle: "Work Experience",
    leadershipTitle: "Leadership & Organizing",
    work: [
      {
        company: "PT Neurogs Inovasi Teknologi",
        role: "Account Manager | Frontend Developer | Web Developer | Cybersecurity Analyst L1",
        period: "2025–Present",
        location: "Jakarta, Indonesia",
        bullets: [
          "Coordinate with clients to clarify requirements, manage follow-ups, and maintain productive working relationships.",
          "Contribute to frontend and web development by building and refining interfaces that support application workflows.",
          "Perform Level 1 cybersecurity analysis: alert triage, initial investigation, documentation, and escalation when needed.",
        ],
      },
      {
        company: "Comic Frontier",
        role: "Volunteer Staff | Event Staff | Stage Manager",
        period: "2018–2025",
        location: "Jakarta, Indonesia",
        bullets: [
          "Supported multi-year event operations, including preparation, on-site coordination, and team task execution.",
          "Helped manage stage flow and schedule adherence during live event programs.",
        ],
      },
      {
        company: "Impactnation Japan Festival",
        role: "Volunteer Staff | Stage Manager",
        period: "2023",
        location: "Jakarta, Indonesia",
        bullets: [
          "Supported event-day stage operations and communicated operational needs across the event team.",
        ],
      },
      {
        company: "KJV Motosport Jakarta",
        role: "Staff | Sales Assistant",
        period: "2019–2020",
        location: "Jakarta, Indonesia",
        bullets: [
          "Assisted customers with product information and purchase decisions in a retail environment.",
          "Supported daily sales operations and consistent service standards.",
        ],
      },
      {
        company: "Kekean Wastra Gallery",
        role: "Intern Staff | Customer Service | Marketing",
        period: "2017–2018",
        location: "Jakarta, Indonesia",
        bullets: [
          "Provided customer service support and assisted with visitor needs.",
          "Supported marketing activities and day-to-day gallery operations.",
        ],
      },
    ],
    leadership: [
      {
        org: "SMA TN Japanese Ni Hon Go Team",
        role: "Team Leader",
        period: "2014–2017",
        bullets: [
          "Led team activities and coordinated members to complete shared responsibilities.",
        ],
      },
      {
        org: "SMPN 2 Jember English Club",
        role: "Club Leader",
        period: "2012",
        bullets: [
          "Organized club members and supported English Club program activities.",
        ],
      },
    ],
  },
  about: {
    eyebrow: "ABOUT",
    title: "About Me",
    subtitle:
      "Building a career at the intersection of software engineering and cybersecurity.",
    bio: [
      "I am an Information Systems student focused on web development and cybersecurity. I work across frontend and backend delivery, and I continue strengthening my foundation in infrastructure, networking, and security operations.",
      "Through roles in technology and research environments, I have developed a practical balance of implementation skills, analytical thinking, and professional collaboration.",
      "My goal is to contribute as someone who can ship reliable systems and also understand how those systems should be monitored, secured, and improved over time.",
    ],
    educationTitle: "Education",
    education: [
      {
        school: "Cakrawala University",
        period: "2026–",
        detail: "Information Systems",
      },
      { school: "SMA Taruna Nusantara", period: "2014–2017" },
      { school: "SMPN 103 Jakarta", period: "2012–2014" },
      { school: "SDN 07 Sudirman Kariango", period: "2004–2011" },
    ],
    careerTitle: "Career Direction",
    careerText:
      "Near-term focus: strengthen Software Engineering and Cybersecurity Operations toward SOC Analyst L1 and related roles. Longer-term path includes Security Engineering, Cloud Security, Threat Intelligence, and technology leadership.",
    valuesTitle: "Core Values",
    values: [
      "Integrity",
      "Responsibility",
      "Precision",
      "Discipline",
      "Continuous Learning",
      "Problem Solving",
      "Useful impact",
    ],
  },
  contact: {
    eyebrow: "CONTACT",
    title: "Contact Me",
    subtitle:
      "Open to collaboration, internship discussions, and project opportunities.",
    email: "Email",
    location: "Based in",
    status: "Status",
    availability: "Available for focused technical collaboration.",
  },
  cta: {
    eyebrow: "LET’S CONNECT",
    title: "Let’s build and secure better systems together",
    text: "If you need someone who can contribute to web delivery and think with a security mindset, I would be glad to connect. I work with ownership, clear communication, and a commitment to keep learning.",
    email: "Email",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    github: "GitHub",
  },
  footer: {
    builtWith: "Built with Next.js & Tailwind CSS",
    rights: "All rights reserved.",
  },
};

export default en;
