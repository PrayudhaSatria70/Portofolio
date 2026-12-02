export type FloatingSnippetCategory = "code" | "network" | "cyber";

export type FloatingSnippet = {
  text: string;
  category: FloatingSnippetCategory;
};

export const floatingSnippets: FloatingSnippet[] = [
  // Programming / script snippets
  { category: "code", text: "const token = jwt.verify(payload)" },
  { category: "code", text: "async function scanPorts()" },
  { category: "code", text: "import { NestFactory } from '@nestjs/core'" },
  { category: "code", text: "export default function App()" },
  { category: "code", text: "useEffect(() => fetchLogs(), [])" },
  { category: "code", text: "def traceroute(host):" },
  { category: "code", text: "print(socket.gethostbyname(host))" },
  { category: "code", text: "SELECT * FROM auth_logs WHERE risk > 7" },
  { category: "code", text: "git commit -m \"harden endpoints\"" },
  { category: "code", text: "npm run build && npm start" },
  { category: "code", text: "curl -I https://api.local/health" },
  { category: "code", text: "interface Alert { id: string; sev: number }" },
  { category: "code", text: "try { await api.post('/login') }" },
  { category: "code", text: "map((pkt) => pkt.src + ':' + pkt.dst)" },
  { category: "code", text: "tail -f /var/log/auth.log" },
  { category: "code", text: "chmod 600 ~/.ssh/id_ed25519" },

  // Network terms / commands
  { category: "network", text: "TCP/IP handshake" },
  { category: "network", text: "DNS lookup AAAA" },
  { category: "network", text: "SYN -> SYN-ACK -> ACK" },
  { category: "network", text: "0x7f000001" },
  { category: "network", text: "TTL=64" },
  { category: "network", text: "dst port 443/tcp" },
  { category: "network", text: "HTTP/2 200 OK" },
  { category: "network", text: "DHCP DISCOVER" },
  { category: "network", text: "NAT translation hit" },
  { category: "network", text: "VPN tunnel established" },
  { category: "network", text: "OSI L3 routing update" },
  { category: "network", text: "subnet 192.168.1.0/24" },
  { category: "network", text: "traceroute hop 8" },
  { category: "network", text: "Wireshark frame #2048" },
  { category: "network", text: "MTU 1500" },
  { category: "network", text: "BGP peer up" },

  // Cybersecurity terms
  { category: "cyber", text: "CVE-2024-3094" },
  { category: "cyber", text: "SOC alert: brute force" },
  { category: "cyber", text: "SIEM correlate events" },
  { category: "cyber", text: "IDS/IPS signature match" },
  { category: "cyber", text: "zero-trust verify" },
  { category: "cyber", text: "threat intel IOC" },
  { category: "cyber", text: "incident triage L1" },
  { category: "cyber", text: "malware hash sha256" },
  { category: "cyber", text: "phishing indicator" },
  { category: "cyber", text: "lateral movement?" },
  { category: "cyber", text: "privilege escalation" },
  { category: "cyber", text: "YARA rule hit" },
  { category: "cyber", text: "EDR quarantine" },
  { category: "cyber", text: "MITRE T1110" },
  { category: "cyber", text: "firewall DROP" },
  { category: "cyber", text: "harden SSH config" },
];

export function pickRandomSnippet(pool: FloatingSnippet[] = floatingSnippets) {
  return pool[Math.floor(Math.random() * pool.length)];
}
