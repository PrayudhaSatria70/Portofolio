export type TechStackItem = {
  id: string;
  name: string;
  /** simpleicons.org slug; null = use localIcon or text fallback */
  icon: string | null;
  color: string;
  /** Optional local asset path, e.g. /tech/ccna.svg */
  localIcon?: string;
};

/** Featured stack shown above Projects (logos + localized descriptions). */
export const featuredTechStack: TechStackItem[] = [
  { id: "html", name: "HTML", icon: "html5", color: "E34F26" },
  { id: "css", name: "CSS", icon: "css", color: "663399" },
  { id: "javascript", name: "JavaScript", icon: "javascript", color: "F7DF1E" },
  { id: "react", name: "React", icon: "react", color: "61DAFB" },
  { id: "vite", name: "Vite.js", icon: "vite", color: "646CFF" },
  { id: "nextjs", name: "Next.js", icon: "nextdotjs", color: "FFFFFF" },
  { id: "nestjs", name: "Nest.js", icon: "nestjs", color: "E0234E" },
  { id: "tailwind", name: "Tailwind CSS", icon: "tailwindcss", color: "06B6D4" },
  { id: "python", name: "Python", icon: "python", color: "3776AB" },
  { id: "sqlite", name: "SQLite", icon: "sqlite", color: "003B57" },
  { id: "sql", name: "SQL", icon: null, color: "2DE2C5" },
  { id: "postgres", name: "PostgreSQL", icon: "postgresql", color: "4169E1" },
  { id: "linux", name: "Linux", icon: "linux", color: "FCC624" },
  { id: "ubuntu", name: "Ubuntu", icon: "ubuntu", color: "E95420" },
  { id: "docker", name: "Docker", icon: "docker", color: "2496ED" },
  { id: "burpsuite", name: "Burp Suite", icon: null, color: "FF6633" },
  { id: "n8n", name: "n8n", icon: "n8n", color: "EA4B71" },
  {
    id: "networking",
    name: "Network Fundamentals",
    icon: null,
    color: "049FD9",
    localIcon: "/tech/ccna.jpg",
  },
];

/** Hero marquee remains a broader cyber + web signal strip. */
export const techStack = [
  "JavaScript",
  "TypeScript",
  "Next.js",
  "Nest.js",
  "React",
  "Tailwind CSS",
  "Python",
  "HTML",
  "CSS",
  "REST API",
  "Git",
  "Linux",
  "Network",
  "TCP/IP",
  "DNS",
  "HTTP/HTTPS",
  "DHCP",
  "NAT",
  "VPN",
  "Firewall",
  "OSI Model",
  "Subnetting",
  "Routing",
  "Switching",
  "Wireshark",
  "SOC",
  "SIEM",
  "IDS/IPS",
] as const;

export function techIconUrl(item: TechStackItem) {
  if (item.localIcon) return item.localIcon;
  if (!item.icon) return null;
  return `https://cdn.simpleicons.org/${item.icon}/${item.color}`;
}
