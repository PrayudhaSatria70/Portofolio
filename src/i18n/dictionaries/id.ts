import type { Dictionary } from "../types";

const id: Dictionary = {
  meta: {
    title: "M.S. Satria Prayudha | Portofolio Cybersecurity & Fullstack",
    description:
      "Portofolio Muhamad Sandhy Satria Prayudha — mahasiswa Sistem Informasi dengan fokus pengembangan web fullstack dan analisis cybersecurity.",
  },
  nav: {
    projects: "Proyek",
    howIWork: "Cara Saya Bekerja",
    experience: "Pengalaman",
    about: "Tentang Saya",
    contact: "Kontak",
  },
  hero: {
    signal: "PROFIL ONLINE // SIAP BERKOLABORASI",
    role: "Mahasiswa Sistem Informasi · Fullstack Web Developer · Cybersecurity Analyst L1",
    summary:
      "Saya membangun dan mendukung sistem web sambil mengembangkan kemampuan cybersecurity secara praktis. Pekerjaan saya mencakup delivery frontend, kolaborasi backend, koordinasi klien, dan analisis keamanan Level 1 — dengan fokus pada komunikasi yang jelas, eksekusi terstruktur, dan continuous improvement.",
    downloadCv: "Unduh CV",
    cvEn: "Inggris",
    cvId: "Indonesia",
    cvJa: "Jepang",
    cvZh: "Cina",
    scroll: "Jelajahi karya di bawah",
  },
  projects: {
    eyebrow: "KARYA TERPILIH",
    title: "Proyek",
    subtitle:
      "Kumpulan karya produk dan operasional pada platform web, repositori fullstack, serta sistem koordinasi.",
    featured: "Unggulan",
    github: "Repositori",
    viewRepo: "Lihat repositori",
    items: [
      {
        id: "cakfest",
        title: "Cakrawala Festival Web",
        description:
          "Sistem web untuk operasional festival dan koordinasi tim. Saya berkontribusi pada perencanaan sistem, struktur frontend, desain alur kerja, dan dukungan integrasi agar tugas serta pembaruan tetap terlihat dan dapat ditindaklanjuti.",
        tags: ["Perencanaan Sistem", "Frontend", "Workflow", "Integrasi"],
        featured: true,
      },
      {
        id: "sync-cakrawala",
        title: "SYNC Cakrawala",
        description:
          "Platform koordinasi terautentikasi yang menyusun informasi operasional menjadi workstream yang terlacak, dengan keputusan tetap berada di tangan manusia.",
        tags: ["TypeScript", "Operasional", "Koordinasi"],
        href: "https://github.com/PrayudhaSatria70/sync-cakrawala",
        featured: true,
      },
      {
        id: "cuanly",
        title: "Platform Cuanly",
        description:
          "Produk fullstack yang terbagi ke repositori frontend, backend, dan database — dibangun untuk delivery fitur yang terstruktur dan batas layanan yang mudah dirawat.",
        tags: ["TypeScript", "Fullstack", "API"],
        href: "https://github.com/PrayudhaSatria70/cuanly-frontend",
      },
      {
        id: "trishanti",
        title: "Trishanti",
        description:
          "Repositori frontend dan backend berpasangan untuk implementasi antarmuka, integrasi API, dan delivery produk secara iteratif.",
        tags: ["TypeScript", "Frontend", "Backend"],
        href: "https://github.com/PrayudhaSatria70/trishanti-frontend",
      },
      {
        id: "nun",
        title: "NUN",
        description:
          "Pengembangan aplikasi fullstack yang mencakup UI dan layanan backend untuk rilis fitur yang terkoordinasi.",
        tags: ["TypeScript", "Fullstack"],
        href: "https://github.com/PrayudhaSatria70/nun-frontend",
      },
      {
        id: "exposera",
        title: "Exposera Frontend",
        description:
          "Kodebase frontend yang berfokus pada struktur antarmuka yang rapi dan presentasi produk untuk pengalaman web modern.",
        tags: ["TypeScript", "Frontend"],
        href: "https://github.com/PrayudhaSatria70/exposera-frontend",
      },
      {
        id: "portofolio",
        title: "Portofolio Pribadi",
        description:
          "Situs portofolio multibahasa bertema cybersecurity ini dibangun dengan Next.js dan Tailwind CSS, termasuk unduhan CV dalam bahasa Inggris, Indonesia, dan Jepang.",
        tags: ["Next.js", "Tailwind", "i18n"],
        href: "https://github.com/PrayudhaSatria70/Portofolio",
      },
    ],
  },
  howIWork: {
    eyebrow: "METODE",
    title: "Cara Saya Bekerja",
    subtitle:
      "Loop kerja praktis yang menghubungkan pembangunan produk dengan kesadaran keamanan, dokumentasi, dan kerja tim.",
    stepsTitle: "Proses Kerja",
    steps: [
      {
        title: "Pahami",
        description:
          "Perjelas tujuan, pengguna, batasan, dan area risiko sebelum implementasi atau investigasi dimulai.",
      },
      {
        title: "Bangun",
        description:
          "Sampaikan frontend, backend, dan integrasi dengan struktur yang terbaca, antarmuka yang usable, serta siklus umpan balik yang stabil.",
      },
      {
        title: "Amankan / Monitor",
        description:
          "Terapkan penilaian keamanan dasar, tinjau alert, investigasi anomali, dan eskalasi temuan bila diperlukan.",
      },
      {
        title: "Dokumentasikan / Perbaiki",
        description:
          "Catat keputusan dan hasil, selaraskan dengan pemangku kepentingan, lalu sempurnakan proses untuk iterasi berikutnya.",
      },
    ],
    personalityTitle: "Gaya Kerja",
    mbtiLabel: "MBTI",
    mbtiValue: "INFJ-T · The Advocate",
    mbtiText:
      "Saya bekerja paling baik ketika tugas memiliki tujuan yang jelas. Saya menghargai analisis yang cermat, akuntabilitas, dan kolaborasi — karakter yang mendukung delivery engineering maupun operasi keamanan.",
    oceanTitle: "Sorotan OCEAN",
    ocean: [
      {
        label: "Conscientiousness",
        value: "100%",
        note: "Eksekusi terstruktur, disiplin, dan tindak lanjut yang andal.",
      },
      {
        label: "Openness",
        value: "72%",
        note: "Kesiapan mempelajari tools, ide baru, dan pola ancaman yang berkembang.",
      },
      {
        label: "Agreeableness",
        value: "72%",
        note: "Komunikasi yang jelas dan kolaborasi yang konstruktif lintas tim.",
      },
    ],
    riasecTitle: "RIASEC",
    riasecText:
      "Tema tertinggi: Realistic, Social, dan Conventional — kerja teknis praktis, mendukung orang lain, dan beroperasi dalam proses yang terstruktur.",
    hardSkillsTitle: "Hard Skill",
    hardSkills: [
      "Frontend",
      "Backend",
      "API & Database",
      "Dasar jaringan",
      "Dasar cybersecurity",
      "Dasar Linux",
      "Dasar Git",
    ],
    softSkillsTitle: "Soft Skill",
    softSkills: [
      "Continuous Learning",
      "Critical Thinking",
      "Attention to Detail",
      "Komunikasi",
      "Kerja Tim",
      "Perencanaan",
    ],
  },
  experience: {
    eyebrow: "PENGALAMAN",
    title: "Pengalaman",
    subtitle:
      "Pengalaman profesional dan organisasi di delivery teknologi, dukungan cybersecurity, koordinasi klien, serta operasional event.",
    workTitle: "Pengalaman Kerja",
    leadershipTitle: "Kepemimpinan & Organisasi",
    work: [
      {
        company: "PT Neurogs Inovasi Teknologi",
        role: "Account Manager | Frontend Developer | Web Developer | Cybersecurity Analyst L1",
        period: "2025–Sekarang",
        location: "Jakarta, Indonesia",
        bullets: [
          "Berkoordinasi dengan klien untuk memperjelas kebutuhan, mengelola follow-up, dan menjaga hubungan kerja yang produktif.",
          "Berkontribusi pada pengembangan frontend dan web dengan membangun serta menyempurnakan antarmuka yang mendukung alur aplikasi.",
          "Melakukan analisis cybersecurity Level 1: triage alert, investigasi awal, dokumentasi, dan eskalasi bila diperlukan.",
        ],
      },
      {
        company: "Comic Frontier",
        role: "Volunteer Staff | Event Staff | Stage Manager",
        period: "2018–2025",
        location: "Jakarta, Indonesia",
        bullets: [
          "Mendukung operasional event multi-tahun, termasuk persiapan, koordinasi lapangan, dan eksekusi tugas tim.",
          "Membantu mengelola alur panggung dan kepatuhan jadwal selama program event berlangsung.",
        ],
      },
      {
        company: "Impactnation Japan Festival",
        role: "Volunteer Staff | Stage Manager",
        period: "2023",
        location: "Jakarta, Indonesia",
        bullets: [
          "Mendukung operasional panggung hari-H dan menyampaikan kebutuhan operasional kepada tim event.",
        ],
      },
      {
        company: "KJV Motosport Jakarta",
        role: "Staff | Sales Assistant",
        period: "2019–2020",
        location: "Jakarta, Indonesia",
        bullets: [
          "Membantu pelanggan terkait informasi produk dan keputusan pembelian di lingkungan retail.",
          "Mendukung operasional penjualan harian dan standar layanan yang konsisten.",
        ],
      },
      {
        company: "Kekean Wastra Gallery",
        role: "Intern Staff | Customer Service | Marketing",
        period: "2017–2018",
        location: "Jakarta, Indonesia",
        bullets: [
          "Memberikan dukungan layanan pelanggan dan membantu kebutuhan pengunjung.",
          "Mendukung aktivitas pemasaran serta operasional harian galeri.",
        ],
      },
    ],
    leadership: [
      {
        org: "SMA TN Japanese Ni Hon Go Team",
        role: "Ketua Tim",
        period: "2014–2017",
        bullets: [
          "Memimpin aktivitas tim dan mengoordinasikan anggota untuk menyelesaikan tanggung jawab bersama.",
        ],
      },
      {
        org: "SMPN 2 Jember English Club",
        role: "Ketua Club",
        period: "2012",
        bullets: [
          "Mengorganisasi anggota club dan mendukung kegiatan program English Club.",
        ],
      },
    ],
  },
  about: {
    eyebrow: "TENTANG",
    title: "Tentang Saya",
    subtitle:
      "Membangun karier di persimpangan software engineering dan cybersecurity.",
    bio: [
      "Saya mahasiswa Sistem Informasi yang fokus pada pengembangan web dan cybersecurity. Saya bekerja di sisi frontend maupun backend, dan terus memperkuat fondasi infrastruktur, jaringan, serta operasi keamanan.",
      "Melalui peran di lingkungan teknologi dan riset, saya mengembangkan keseimbangan praktis antara kemampuan implementasi, berpikir analitis, dan kolaborasi profesional.",
      "Tujuan saya adalah berkontribusi sebagai seseorang yang mampu mengirimkan sistem yang andal, sekaligus memahami bagaimana sistem tersebut dipantau, diamankan, dan ditingkatkan dari waktu ke waktu.",
    ],
    educationTitle: "Pendidikan",
    education: [
      {
        school: "Universitas Cakrawala",
        period: "2026–",
        detail: "Sistem Informasi",
      },
      { school: "SMA Taruna Nusantara", period: "2014–2017" },
      { school: "SMPN 103 Jakarta", period: "2012–2014" },
      { school: "SDN 07 Sudirman Kariango", period: "2004–2011" },
    ],
    careerTitle: "Arah Karier",
    careerText:
      "Fokus jangka dekat: memperkuat Software Engineering dan Cybersecurity Operations menuju peran SOC Analyst L1 dan yang terkait. Jalur jangka panjang mencakup Security Engineering, Cloud Security, Threat Intelligence, dan kepemimpinan teknologi.",
    valuesTitle: "Nilai Inti",
    values: [
      "Integritas",
      "Tanggung jawab",
      "Ketelitian",
      "Kedisiplinan",
      "Continuous Learning",
      "Problem Solving",
      "Dampak yang berguna",
    ],
  },
  contact: {
    eyebrow: "KONTAK",
    title: "Kontak",
    subtitle:
      "Terbuka untuk kolaborasi, diskusi magang, dan peluang proyek.",
    email: "Email",
    location: "Berbasis di",
    status: "Status",
    availability: "Tersedia untuk kolaborasi teknis yang terarah.",
  },
  cta: {
    eyebrow: "MARI TERHUBUNG",
    title: "Mari bangun dan amankan sistem yang lebih baik bersama",
    text: "Jika Anda membutuhkan seseorang yang dapat berkontribusi pada delivery web dan berpikir dengan mindset keamanan, saya senang untuk terhubung. Saya bekerja dengan ownership, komunikasi yang jelas, dan komitmen untuk terus belajar.",
    email: "Email",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    github: "GitHub",
  },
  footer: {
    builtWith: "Dibangun dengan Next.js & Tailwind CSS",
    rights: "Hak cipta dilindungi.",
  },
};

export default id;
