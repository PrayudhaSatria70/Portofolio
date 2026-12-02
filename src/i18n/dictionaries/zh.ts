import type { Dictionary } from "../types";

const zh: Dictionary = {
  meta: {
    title: "M.S. Satria Prayudha | 网络安全与全栈作品集",
    description:
      "Muhamad Sandhy Satria Prayudha 的作品集 — 信息系统专业学生，专注全栈 Web 开发与网络安全分析。",
  },
  nav: {
    projects: "项目",
    howIWork: "工作方式",
    experience: "经历",
    about: "关于我",
    contact: "联系",
  },
  hero: {
    signal: "个人资料在线 // 可协作",
    role: "信息系统学生 · 全栈 Web 开发者 · 网络安全分析师 L1",
    summary:
      "我在构建与支持 Web 系统的同时，持续提升实践型网络安全能力。工作涵盖前端交付、后端协作、客户协调以及一级安全分析，注重清晰沟通、结构化执行与持续改进。",
    downloadCv: "下载简历",
    cvEn: "英语",
    cvId: "印尼语",
    cvJa: "日语",
    cvZh: "中文",
    scroll: "向下查看作品",
  },
  techStack: {
    eyebrow: "能力",
    title: "技术栈",
    subtitle: "我能以基础到中级水平实际使用的工具，覆盖 Web 交付与网络安全相关工作流。",
    items: {
      html: "构建语义化页面结构，支撑安全、清晰的 Web 界面与表单流程。",
      css: "设计响应式布局，让运维与安全工具界面保持清晰可用。",
      javascript: "为 Web 应用与安全实验补充客户端交互逻辑与基础校验。",
      react: "组合可复用的 UI 组件，用于仪表盘与产品界面。",
      vite: "快速搭建前端工具链，用于原型与学习项目。",
      nextjs: "交付具备路由、API 与可上线结构的全栈 Web 应用。",
      nestjs: "以模块化、可维护的方式组织后端服务与 REST API。",
      tailwind: "快速构建一致的 UI 系统，用于作品集与内部工具。",
      python: "编写自动化、日志解析与轻量安全工具脚本。",
      sqlite: "使用轻量本地数据库支撑应用、实验与快速数据尝试。",
      sql: "理解并编写关系型查询 — 有助于应用后端与告警排查上下文。",
      postgres: "处理面向生产的 Web 系统关系型数据库。",
      linux: "在服务器与安全工作流常用的终端环境中操作。",
      ubuntu: "管理常见 Linux 桌面/服务器，用于开发与实验环境搭建。",
      docker: "一致地打包与运行服务 — 便于实验与隔离环境。",
      burpsuite: "练习基础 Web 应用测试：拦截、检查并理解请求/响应流程。",
      n8n: "自动化连接应用、告警与运营交接的工作流。",
      networking:
        "运用网络基础（IP、子网、路由/交换与流量路径）排查连通性问题，并为 SOC 风格的调查提供网络上下文。",
    },
  },
  projects: {
    eyebrow: "精选作品",
    title: "项目",
    subtitle: "涵盖 Web 平台、全栈仓库与协作系统的产品与运营相关成果。",
    featured: "重点",
    github: "仓库",
    viewRepo: "查看仓库",
    items: [
      {
        id: "cakfest",
        title: "Cakrawala Festival Web",
        description:
          "用于节日运营与团队协作的 Web 系统。我参与系统规划、前端结构、工作流设计与集成支持，使任务与更新保持可见且可执行。",
        tags: ["系统规划", "Frontend", "Workflow", "Integration"],
        featured: true,
      },
      {
        id: "sync-cakrawala",
        title: "SYNC Cakrawala",
        description:
          "带认证的协作平台，将运营信息整理为可追踪工作流，同时把决策权保留给人，而非自动化。",
        tags: ["TypeScript", "运营", "协作"],
        href: "https://github.com/PrayudhaSatria70/sync-cakrawala",
        featured: true,
      },
      {
        id: "cuanly",
        title: "Cuanly Platform",
        description:
          "拆分为前端、后端与数据库仓库的全栈产品，面向结构化功能交付与可维护的服务边界。",
        tags: ["TypeScript", "Fullstack", "API"],
        href: "https://github.com/PrayudhaSatria70/cuanly-frontend",
      },
      {
        id: "trishanti",
        title: "Trishanti",
        description:
          "成对的前端与后端仓库，支持界面实现、API 集成与迭代式产品交付。",
        tags: ["TypeScript", "Frontend", "Backend"],
        href: "https://github.com/PrayudhaSatria70/trishanti-frontend",
      },
      {
        id: "nun",
        title: "NUN",
        description: "覆盖 UI 开发与后端服务的全栈应用工作，用于协调功能发布。",
        tags: ["TypeScript", "Fullstack"],
        href: "https://github.com/PrayudhaSatria70/nun-frontend",
      },
      {
        id: "exposera",
        title: "Exposera Frontend",
        description: "聚焦清晰界面结构与产品展示层的前端代码库。",
        tags: ["TypeScript", "Frontend"],
        href: "https://github.com/PrayudhaSatria70/exposera-frontend",
      },
      {
        id: "portofolio",
        title: "个人作品集",
        description:
          "本多语言网络安全主题作品集网站，使用 Next.js 与 Tailwind CSS 构建，支持英语、印尼语、日语与中文简历下载。",
        tags: ["Next.js", "Tailwind", "i18n"],
        href: "https://github.com/PrayudhaSatria70/Portofolio",
      },
    ],
  },
  howIWork: {
    eyebrow: "方法",
    title: "工作方式",
    subtitle: "将产品构建与安全意识、文档记录和团队协作连接起来的实用交付循环。",
    stepsTitle: "工作流程",
    steps: [
      {
        title: "理解",
        description: "在开始实现或调查前，先明确目标、用户、约束与风险面。",
      },
      {
        title: "构建",
        description: "以可读结构、可用界面和稳定反馈循环交付前端、后端与集成。",
      },
      {
        title: "防护 / 监控",
        description: "应用基础安全判断，审查告警，调查异常，并在必要时升级处理。",
      },
      {
        title: "记录 / 改进",
        description: "记录决策与结果，与相关方对齐，并为下一次迭代优化流程。",
      },
    ],
    personalityTitle: "工作风格",
    mbtiLabel: "MBTI",
    mbtiValue: "INFJ-T · The Advocate",
    mbtiText:
      "当任务目标清晰时，我能发挥最佳表现。我重视细致分析、责任感和协作，这些特质同时支持工程交付与安全运营。",
    oceanTitle: "OCEAN 要点",
    ocean: [
      {
        label: "Conscientiousness",
        value: "100%",
        note: "结构化执行、纪律性与可靠跟进。",
      },
      {
        label: "Openness",
        value: "72%",
        note: "愿意学习新工具、新想法与不断变化的威胁模式。",
      },
      {
        label: "Agreeableness",
        value: "72%",
        note: "清晰沟通与跨团队建设性协作。",
      },
    ],
    riasecTitle: "RIASEC",
    riasecText:
      "最高主题：Realistic、Social、Conventional — 动手技术工作、支持他人，并在结构化流程中运作。",
    hardSkillsTitle: "硬技能",
    hardSkills: [
      "HTML / CSS / JavaScript",
      "React / Vite.js / Next.js",
      "Nest.js 与 REST APIs",
      "Tailwind CSS",
      "Python（基础）",
      "SQL / SQLite / PostgreSQL",
      "Linux / Ubuntu / Docker",
      "Burp Suite（基础）",
      "n8n 自动化",
      "网络安全基础",
      "网络基础",
      "Microsoft Office（基础）",
      "Git（基础）",
    ],
    softSkillsTitle: "软技能",
    softSkills: [
      "持续学习",
      "分析思维",
      "注重细节",
      "清晰沟通",
      "团队协作",
      "结构化规划",
      "问题解决",
      "文档习惯",
      "适应力",
    ],
  },
  experience: {
    eyebrow: "经历",
    title: "经历",
    subtitle: "覆盖技术交付、网络安全支持、客户协调与活动运营的专业与组织经历。",
    workTitle: "工作经历",
    leadershipTitle: "领导与组织",
    work: [
      {
        company: "PT Neurogs Inovasi Teknologi",
        role: "Account Manager | Frontend Developer | Web Developer | Cybersecurity Analyst L1",
        period: "2025–至今",
        location: "雅加达，印度尼西亚",
        bullets: [
          "与客户协调以明确需求、跟进事项，并维护高效的合作关系。",
          "参与前端与 Web 开发，构建并优化支撑业务流程的界面。",
          "执行一级网络安全分析：告警分流、初步调查、文档记录，并在必要时升级。",
        ],
      },
      {
        company: "Comic Frontier",
        role: "Volunteer Staff | Event Staff | Stage Manager",
        period: "2018–2025",
        location: "雅加达，印度尼西亚",
        bullets: [
          "支持多年活动运营，包括筹备、现场协调与团队任务执行。",
          "协助管理舞台流程，并在活动进行中保障日程执行。",
        ],
      },
      {
        company: "Impactnation Japan Festival",
        role: "Volunteer Staff | Stage Manager",
        period: "2023",
        location: "雅加达，印度尼西亚",
        bullets: ["支持活动当日舞台运营，并向活动团队传达运营需求。"],
      },
      {
        company: "KJV Motosport Jakarta",
        role: "Staff | Sales Assistant",
        period: "2019–2020",
        location: "雅加达，印度尼西亚",
        bullets: [
          "在零售环境中协助顾客了解产品信息并做出购买决策。",
          "支持日常销售运营与一致的服务标准。",
        ],
      },
      {
        company: "Kekean Wastra Gallery",
        role: "Intern Staff | Customer Service | Marketing",
        period: "2017–2018",
        location: "雅加达，印度尼西亚",
        bullets: [
          "提供客户服务支持，并协助访客需求。",
          "支持营销活动与画廊日常运营。",
        ],
      },
    ],
    leadership: [
      {
        org: "SMA TN Japanese Ni Hon Go Team",
        role: "团队负责人",
        period: "2014–2017",
        bullets: ["带领团队活动，并协调成员完成共同职责。"],
      },
      {
        org: "SMPN 2 Jember English Club",
        role: "社团负责人",
        period: "2012",
        bullets: ["组织社团成员，并支持英语社团活动。"],
      },
    ],
  },
  about: {
    eyebrow: "关于",
    title: "关于我",
    subtitle: "在软件工程与网络安全的交叉点上构建职业发展。",
    bio: [
      "我是一名聚焦 Web 开发与网络安全的信息系统学生。我同时参与前端与后端交付，并持续夯实基础设施、网络与安全运营基础。",
      "通过在技术与研究环境中的角色，我形成了实现能力、分析思维与专业协作之间的务实平衡。",
      "我的目标是成为既能交付可靠系统，也理解系统如何被监控、防护并持续改进的人。",
    ],
    educationTitle: "教育背景",
    education: [
      {
        school: "Cakrawala University",
        period: "2026–",
        detail: "信息系统",
      },
      { school: "SMA Taruna Nusantara", period: "2014–2017" },
      { school: "SMPN 103 Jakarta", period: "2012–2014" },
      { school: "SDN 07 Sudirman Kariango", period: "2004–2011" },
    ],
    careerTitle: "职业方向",
    careerText:
      "短期重点：强化软件工程与网络安全运营，迈向 SOC Analyst L1 及相关角色。长期路径包括安全工程、云安全、威胁情报与技术领导力。",
    valuesTitle: "核心价值观",
    values: [
      "诚信",
      "责任",
      "精准",
      "纪律",
      "持续学习",
      "问题解决",
      "有用影响",
    ],
  },
  contact: {
    eyebrow: "联系",
    title: "联系我",
    subtitle: "欢迎协作、实习交流与项目机会。",
    email: "邮箱",
    location: "所在地",
    status: "状态",
    availability: "可进行目标明确的技术协作。",
  },
  cta: {
    eyebrow: "建立联系",
    title: "一起构建并防护更好的系统",
    text: "如果你需要既能贡献 Web 交付、又能以安全视角思考的人，欢迎联系我。我以主人翁意识、清晰沟通与持续学习的态度投入工作。",
    email: "邮箱",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    github: "GitHub",
  },
  footer: {
    builtWith: "使用 Next.js 与 Tailwind CSS 构建",
    rights: "版权所有。",
  },
};

export default zh;
