export type CvLocale = "en" | "id" | "ja" | "zh";

export type CvContent = {
  name: string;
  contactLine: string;
  location: string;
  summaryTitle: string;
  summary: string;
  experienceTitle: string;
  leadershipTitle: string;
  educationTitle: string;
  skillsTitle: string;
  experience: Array<{
    company: string;
    role: string;
    period: string;
    location: string;
    bullets: string[];
  }>;
  leadership: Array<{
    org: string;
    role: string;
    period: string;
    bullets: string[];
  }>;
  education: Array<{ school: string; period: string }>;
  skills: {
    technical: string;
    tools: string;
    professional: string;
  };
};

export const cvByLocale: Record<CvLocale, CvContent> = {
  en: {
    name: "MUHAMAD SANDHY SATRIA PRAYUDHA",
    contactLine:
      "087771871777 | muhasandy70@gmail.com | LinkedIn: linkedin.com/in/prayudhasatria",
    location: "Cijantung, East Jakarta, Indonesia 13780",
    summaryTitle: "PROFESSIONAL SUMMARY",
    summary:
      "I am an Information Systems student at Cakrawala University and a versatile technology professional with experience spanning account management, frontend and web development, and entry-level cybersecurity analysis. I also have experience in customer service, sales support, and event operations. I combine technical interests with communication, teamwork, planning, and coordination skills, and I am comfortable working across functions and collaborating with varied teams.",
    experienceTitle: "WORK EXPERIENCE",
    leadershipTitle: "LEADERSHIP & ORGANIZING EXPERIENCE",
    educationTitle: "EDUCATION",
    skillsTitle: "SKILLS",
    experience: [
      {
        company: "PT Neurogs Inovasi Teknologi",
        role: "Account Manager | Frontend Developer | Web Developer | Cybersecurity Analyst L1",
        period: "2025–Present",
        location: "Jakarta, Indonesia",
        bullets: [
          "Support account management activities by communicating with clients, understanding requirements, coordinating follow-ups, and helping maintain client relationships.",
          "Contribute to frontend and web development tasks, including building and refining user interfaces and supporting web application functionality.",
          "Perform Level 1 cybersecurity analysis activities, including initial alert review, basic investigation, documentation, and escalation of findings when required.",
        ],
      },
      {
        company: "Comic Frontier",
        role: "Volunteer Staff | Event Staff | Stage Manager",
        period: "2018–2025",
        location: "Jakarta, Indonesia",
        bullets: [
          "Support event preparation and on-site operations, coordinating assigned tasks with event teams and other staff.",
          "Assist with stage operations and event flow to help activities run according to the event schedule.",
        ],
      },
      {
        company: "Impactnation Japan Festival",
        role: "Volunteer Staff | Stage Manager",
        period: "2023",
        location: "Jakarta, Indonesia",
        bullets: [
          "Assist with event-day operations and stage coordination, helping manage activity flow and communicate operational needs to the event team.",
        ],
      },
      {
        company: "KJV Motosport Jakarta",
        role: "Staff | Sales Assistant",
        period: "2019–2020",
        location: "Jakarta, Indonesia",
        bullets: [
          "Assist customers with product inquiries and provide basic information to support their purchasing decisions.",
          "Support daily sales activities and help maintain an orderly customer service and store environment.",
        ],
      },
      {
        company: "Kekean Wastra Gallery",
        role: "Intern Staff | Customer Service | Marketing",
        period: "2017–2018",
        location: "Jakarta, Indonesia",
        bullets: [
          "Support customer service by responding to customer inquiries and assisting with general customer needs.",
          "Assist with marketing-related activities and routine operational tasks as part of the gallery team.",
        ],
      },
    ],
    leadership: [
      {
        org: "SMA TN Japanese Ni Hon Go Team",
        role: "Team Leader",
        period: "2014–2017",
        bullets: [
          "Lead team activities and coordinate members in carrying out the team's activities and responsibilities.",
        ],
      },
      {
        org: "SMPN 2 Jember English Club",
        role: "Club Leader",
        period: "2012",
        bullets: [
          "Coordinate club members and support the organization of English Club activities.",
        ],
      },
    ],
    education: [
      { school: "Cakrawala University", period: "2026-" },
      { school: "SMA Taruna Nusantara", period: "2014–2017" },
      { school: "SMPN 103 Jakarta", period: "2012–2014" },
      { school: "SDN 07 Sudirman Kariango", period: "2004–2011" },
    ],
    skills: {
      technical:
        "Technical: Frontend/backend fundamentals (HTML, CSS, JavaScript, React, Vite, Next.js, Nest.js, Tailwind); SQL/SQLite/PostgreSQL; Python scripting; Linux/Ubuntu/Docker basics.",
      tools:
        "Tools & Technologies: REST APIs, Git (basic), networking fundamentals, cybersecurity basics, Burp Suite (basic), n8n automation, Microsoft Office (basic).",
      professional:
        "Professional: Continuous learning, analytical thinking, attention to detail, clear communication, teamwork, structured planning, problem solving, documentation discipline, and adaptability.",
    },
  },
  id: {
    name: "MUHAMAD SANDHY SATRIA PRAYUDHA",
    contactLine:
      "087771871777 | muhasandy70@gmail.com | LinkedIn: linkedin.com/in/prayudhasatria",
    location: "Cijantung, Jakarta Timur, Indonesia 13780",
    summaryTitle: "RINGKASAN PROFESIONAL",
    summary:
      "Saya mahasiswa Sistem Informasi di Universitas Cakrawala dan profesional teknologi yang serba bisa dengan pengalaman di account management, pengembangan frontend dan web, serta analisis cybersecurity tingkat awal. Saya juga berpengalaman di layanan pelanggan, dukungan penjualan, dan operasional event. Saya menggabungkan minat teknis dengan kemampuan komunikasi, kerja tim, perencanaan, dan koordinasi, serta nyaman bekerja lintas fungsi bersama berbagai tim.",
    experienceTitle: "PENGALAMAN KERJA",
    leadershipTitle: "PENGALAMAN KEPEMIMPINAN & ORGANISASI",
    educationTitle: "PENDIDIKAN",
    skillsTitle: "KEAHLIAN",
    experience: [
      {
        company: "PT Neurogs Inovasi Teknologi",
        role: "Account Manager | Frontend Developer | Web Developer | Cybersecurity Analyst L1",
        period: "2025–Sekarang",
        location: "Jakarta, Indonesia",
        bullets: [
          "Mendukung kegiatan account management dengan berkomunikasi kepada klien, memahami kebutuhan, mengoordinasikan follow-up, dan membantu menjaga hubungan klien.",
          "Berkontribusi pada tugas pengembangan frontend dan web, termasuk membangun serta menyempurnakan antarmuka pengguna dan mendukung fungsionalitas aplikasi web.",
          "Melakukan aktivitas analisis cybersecurity Level 1, termasuk tinjauan alert awal, investigasi dasar, dokumentasi, dan eskalasi temuan jika diperlukan.",
        ],
      },
      {
        company: "Comic Frontier",
        role: "Volunteer Staff | Event Staff | Stage Manager",
        period: "2018–2025",
        location: "Jakarta, Indonesia",
        bullets: [
          "Mendukung persiapan event dan operasional di lapangan, mengoordinasikan tugas bersama tim event dan staf lainnya.",
          "Membantu operasi panggung dan alur kegiatan agar berjalan sesuai jadwal event.",
        ],
      },
      {
        company: "Impactnation Japan Festival",
        role: "Volunteer Staff | Stage Manager",
        period: "2023",
        location: "Jakarta, Indonesia",
        bullets: [
          "Membantu operasional hari-H dan koordinasi panggung, mengelola alur kegiatan, serta menyampaikan kebutuhan operasional kepada tim event.",
        ],
      },
      {
        company: "KJV Motosport Jakarta",
        role: "Staff | Sales Assistant",
        period: "2019–2020",
        location: "Jakarta, Indonesia",
        bullets: [
          "Membantu pelanggan terkait pertanyaan produk dan memberikan informasi dasar untuk mendukung keputusan pembelian.",
          "Mendukung aktivitas penjualan harian dan menjaga lingkungan layanan pelanggan serta toko yang tertib.",
        ],
      },
      {
        company: "Kekean Wastra Gallery",
        role: "Intern Staff | Customer Service | Marketing",
        period: "2017–2018",
        location: "Jakarta, Indonesia",
        bullets: [
          "Mendukung layanan pelanggan dengan merespons pertanyaan dan membantu kebutuhan umum pelanggan.",
          "Membantu aktivitas terkait pemasaran dan tugas operasional rutin sebagai bagian dari tim galeri.",
        ],
      },
    ],
    leadership: [
      {
        org: "SMA TN Japanese Ni Hon Go Team",
        role: "Ketua Tim",
        period: "2014–2017",
        bullets: [
          "Memimpin aktivitas tim dan mengoordinasikan anggota dalam menjalankan kegiatan serta tanggung jawab tim.",
        ],
      },
      {
        org: "SMPN 2 Jember English Club",
        role: "Ketua Club",
        period: "2012",
        bullets: [
          "Mengoordinasikan anggota club dan mendukung organisasi kegiatan English Club.",
        ],
      },
    ],
    education: [
      { school: "Universitas Cakrawala", period: "2026-" },
      { school: "SMA Taruna Nusantara", period: "2014–2017" },
      { school: "SMPN 103 Jakarta", period: "2012–2014" },
      { school: "SDN 07 Sudirman Kariango", period: "2004–2011" },
    ],
    skills: {
      technical:
        "Teknis: Dasar frontend/backend (HTML, CSS, JavaScript, React, Vite, Next.js, Nest.js, Tailwind); SQL/SQLite/PostgreSQL; skrip Python; dasar Linux/Ubuntu/Docker.",
      tools:
        "Tools & Teknologi: REST APIs, Git (dasar), dasar jaringan, dasar cybersecurity, Burp Suite (dasar), otomasi n8n, Microsoft Office (dasar).",
      professional:
        "Profesional: Continuous learning, berpikir analitis, attention to detail, komunikasi jelas, kolaborasi tim, perencanaan terstruktur, problem solving, disiplin dokumentasi, dan adaptabilitas.",
    },
  },
  ja: {
    name: "MUHAMAD SANDHY SATRIA PRAYUDHA",
    contactLine:
      "087771871777 | muhasandy70@gmail.com | LinkedIn: linkedin.com/in/prayudhasatria",
    location: "チジャントン、東ジャカルタ、インドネシア 13780",
    summaryTitle: "プロフェッショナルサマリー",
    summary:
      "チャクラワラ大学の情報システム学生であり、アカウントマネジメント、フロントエンドおよびWeb開発、初級サイバーセキュリティ分析にわたる経験を持つテクノロジー人材です。カスタマーサービス、販売支援、イベント運営の経験もあります。技術への関心とコミュニケーション、チームワーク、計画、調整力を組み合わせ、異なる機能や多様なチームとの協働に対応できます。",
    experienceTitle: "職務経験",
    leadershipTitle: "リーダーシップと組織経験",
    educationTitle: "学歴",
    skillsTitle: "スキル",
    experience: [
      {
        company: "PT Neurogs Inovasi Teknologi",
        role: "Account Manager | Frontend Developer | Web Developer | Cybersecurity Analyst L1",
        period: "2025–現在",
        location: "ジャカルタ、インドネシア",
        bullets: [
          "顧客とのコミュニケーション、要件理解、フォローアップ調整、関係維持を通じてアカウントマネジメントを支援。",
          "フロントエンドおよびWeb開発に貢献し、UIの構築・改善とWebアプリ機能のサポートを実施。",
          "初期アラート確認、基本調査、文書化、必要時のエスカレーションを含むレベル1サイバーセキュリティ分析を実施。",
        ],
      },
      {
        company: "Comic Frontier",
        role: "Volunteer Staff | Event Staff | Stage Manager",
        period: "2018–2025",
        location: "ジャカルタ、インドネシア",
        bullets: [
          "イベント準備と現場運営を支援し、割り当てられた業務をチームと連携して調整。",
          "ステージ運営と進行をサポートし、スケジュール通りの運営を支援。",
        ],
      },
      {
        company: "Impactnation Japan Festival",
        role: "Volunteer Staff | Stage Manager",
        period: "2023",
        location: "ジャカルタ、インドネシア",
        bullets: [
          "当日運営とステージ調整を支援し、活動の流れ管理と運用ニーズの伝達を実施。",
        ],
      },
      {
        company: "KJV Motosport Jakarta",
        role: "Staff | Sales Assistant",
        period: "2019–2020",
        location: "ジャカルタ、インドネシア",
        bullets: [
          "商品に関する問い合わせ対応と購買判断を支える基本情報の提供。",
          "日々の販売活動を支援し、整然とした接客と店舗環境の維持に貢献。",
        ],
      },
      {
        company: "Kekean Wastra Gallery",
        role: "Intern Staff | Customer Service | Marketing",
        period: "2017–2018",
        location: "ジャカルタ、インドネシア",
        bullets: [
          "顧客問い合わせ対応と一般的な来客支援を通じてカスタマーサービスをサポート。",
          "マーケティング関連業務とギャラリーチームの日常運営を補助。",
        ],
      },
    ],
    leadership: [
      {
        org: "SMA TN Japanese Ni Hon Go Team",
        role: "チームリーダー",
        period: "2014–2017",
        bullets: [
          "チーム活動を率い、メンバーの活動と責任遂行を調整。",
        ],
      },
      {
        org: "SMPN 2 Jember English Club",
        role: "クラブリーダー",
        period: "2012",
        bullets: [
          "クラブメンバーを調整し、English Clubの活動運営を支援。",
        ],
      },
    ],
    education: [
      { school: "Cakrawala University", period: "2026-" },
      { school: "SMA Taruna Nusantara", period: "2014–2017" },
      { school: "SMPN 103 Jakarta", period: "2012–2014" },
      { school: "SDN 07 Sudirman Kariango", period: "2004–2011" },
    ],
    skills: {
      technical:
        "技術：フロント/バック基礎（HTML、CSS、JavaScript、React、Vite、Next.js、Nest.js、Tailwind）、SQL/SQLite/PostgreSQL、Pythonスクリプト、Linux/Ubuntu/Docker基礎。",
      tools:
        "ツールと技術：REST APIs、Git（基礎）、ネットワーク基礎、サイバーセキュリティ基礎、Burp Suite（基礎）、n8n自動化、Microsoft Office（基礎）。",
      professional:
        "プロフェッショナル：継続学習、分析的思考、細部への注意、明確なコミュニケーション、チーム協働、構造的計画、問題解決、文書化の習慣、適応力。",
    },
  },
  zh: {
    name: "MUHAMAD SANDHY SATRIA PRAYUDHA",
    contactLine:
      "087771871777 | muhasandy70@gmail.com | LinkedIn: linkedin.com/in/prayudhasatria",
    location: "芝占东，东雅加达，印度尼西亚 13780",
    summaryTitle: "职业摘要",
    summary:
      "我是查克拉瓦拉大学信息系统专业学生，也是一名跨领域技术从业者，经验涵盖客户管理、前端与 Web 开发，以及入门级网络安全分析。同时具备客服、销售支持与活动运营经验。我将技术兴趣与沟通、协作、规划与协调能力结合，能够跨职能并与多元团队合作。",
    experienceTitle: "工作经历",
    leadershipTitle: "领导与组织经历",
    educationTitle: "教育背景",
    skillsTitle: "技能",
    experience: [
      {
        company: "PT Neurogs Inovasi Teknologi",
        role: "Account Manager | Frontend Developer | Web Developer | Cybersecurity Analyst L1",
        period: "2025–至今",
        location: "雅加达，印度尼西亚",
        bullets: [
          "通过与客户沟通、理解需求、协调跟进并维护客户关系，支持客户管理工作。",
          "参与前端与 Web 开发，包括构建与优化用户界面，并支持 Web 应用功能。",
          "执行一级网络安全分析：告警初审、基础调查、文档记录，并在必要时升级。",
        ],
      },
      {
        company: "Comic Frontier",
        role: "Volunteer Staff | Event Staff | Stage Manager",
        period: "2018–2025",
        location: "雅加达，印度尼西亚",
        bullets: [
          "支持活动筹备与现场运营，与活动团队及其他工作人员协调分配任务。",
          "协助舞台运营与活动流程，确保活动按日程顺利进行。",
        ],
      },
      {
        company: "Impactnation Japan Festival",
        role: "Volunteer Staff | Stage Manager",
        period: "2023",
        location: "雅加达，印度尼西亚",
        bullets: [
          "协助活动当日运营与舞台协调，管理活动流程并向活动团队传达运营需求。",
        ],
      },
      {
        company: "KJV Motosport Jakarta",
        role: "Staff | Sales Assistant",
        period: "2019–2020",
        location: "雅加达，印度尼西亚",
        bullets: [
          "协助顾客产品咨询，并提供支持购买决策的基本信息。",
          "支持日常销售活动，并帮助维护有序的客服与门店环境。",
        ],
      },
      {
        company: "Kekean Wastra Gallery",
        role: "Intern Staff | Customer Service | Marketing",
        period: "2017–2018",
        location: "雅加达，印度尼西亚",
        bullets: [
          "通过回应顾客咨询并协助一般需求，支持客户服务。",
          "协助与营销相关的活动以及画廊团队的日常运营任务。",
        ],
      },
    ],
    leadership: [
      {
        org: "SMA TN Japanese Ni Hon Go Team",
        role: "团队负责人",
        period: "2014–2017",
        bullets: ["领导团队活动，并协调成员履行团队职责与任务。"],
      },
      {
        org: "SMPN 2 Jember English Club",
        role: "社团负责人",
        period: "2012",
        bullets: ["协调社团成员，并支持英语俱乐部活动的组织工作。"],
      },
    ],
    education: [
      { school: "Cakrawala University", period: "2026-" },
      { school: "SMA Taruna Nusantara", period: "2014–2017" },
      { school: "SMPN 103 Jakarta", period: "2012–2014" },
      { school: "SDN 07 Sudirman Kariango", period: "2004–2011" },
    ],
    skills: {
      technical:
        "技术：前后端基础（HTML、CSS、JavaScript、React、Vite、Next.js、Nest.js、Tailwind）；SQL/SQLite/PostgreSQL；Python 脚本；Linux/Ubuntu/Docker 基础。",
      tools:
        "工具与技术：REST APIs、Git（基础）、网络基础、网络安全基础、Burp Suite（基础）、n8n 自动化、Microsoft Office（基础）。",
      professional:
        "职业素养：持续学习、分析思维、注重细节、清晰沟通、团队协作、结构化规划、问题解决、文档习惯与适应力。",
    },
  },
};
