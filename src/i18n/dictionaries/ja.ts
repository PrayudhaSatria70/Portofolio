import type { Dictionary } from "../types";

const ja: Dictionary = {
  meta: {
    title: "M.S. Satria Prayudha | サイバーセキュリティ & フルスタックポートフォリオ",
    description:
      "Muhamad Sandhy Satria Prayudhaのポートフォリオ — 情報システム学を学び、フルスタックWeb開発とサイバーセキュリティ分析に取り組む学生。",
  },
  nav: {
    projects: "プロジェクト",
    howIWork: "働き方",
    experience: "経験",
    about: "自己紹介",
    contact: "連絡先",
  },
  hero: {
    signal: "プロフィールオンライン // 協業可能",
    role: "情報システム学生 · フルスタックWeb開発者 · サイバーセキュリティアナリスト L1",
    summary:
      "Webシステムの構築・運用支援と、実践的なサイバーセキュリティスキルの習得に取り組んでいます。フロントエンド実装、バックエンド連携、顧客調整、レベル1セキュリティ分析まで幅広く担当し、明確なコミュニケーション、構造的な実行、継続的な改善を大切にしています。",
    downloadCv: "CVをダウンロード",
    cvEn: "英語",
    cvId: "インドネシア語",
    cvJa: "日本語",
    cvZh: "中国語",
    downloadPortfolio: "ポートフォリオPDFをダウンロード",
    portfolioPdf: "ポートフォリオPDF",
    portfolioEn: "英語",
    portfolioId: "インドネシア語",
    portfolioJa: "日本語",
    portfolioZh: "中国語",
    scroll: "下記の実績を見る",
  },
  techStack: {
    eyebrow: "ケイパビリティ",
    title: "テクノロジースタック",
    subtitle:
      "基礎〜中級レベルで実務的に使えるツール群です。Web開発とサイバーセキュリティ関連のワークフローをつなぎます。",
    items: {
      html: "セキュアで読みやすいWeb UIやフォームフローのためのセマンティックなページ構造を構築。",
      css: "運用・セキュリティ系画面でも見やすいレスポンシブレイアウトを整える。",
      javascript: "Webアプリやセキュリティラボ向けに、クライアント側の対話ロジックと基本バリデーションを追加。",
      react: "ダッシュボードやプロダクト画面向けの再利用可能なUIコンポーネントを構成。",
      vite: "プロトタイプや学習プロジェクト向けに高速なフロントエンド環境を立ち上げ。",
      nextjs: "ルーティング、API、本番向け構成を備えたフルスタックWebアプリを提供。",
      nestjs: "モジュール化された保守しやすいパターンでバックエンドとREST APIを設計。",
      tailwind: "ポートフォリオや社内ツール向けに一貫したUIを素早く構築。",
      python: "自動化、ログ解析、軽量なセキュリティツール向けのスクリプトを作成。",
      sqlite: "アプリ、ラボ、素早いデータ実験向けの軽量ローカルDBを利用。",
      sql: "リレーショナルデータのクエリと理解 — アプリ基盤やアラート調査の文脈に有用。",
      postgres: "Webシステム向けの本番級リレーショナルDBを扱う。",
      linux: "サーバやセキュリティ業務で使うターミナル環境を操作。",
      ubuntu: "開発とラボ構築向けの一般的なLinuxデスクトップ/サーバを管理。",
      docker: "サービスを一貫してパッケージ実行 — ラボや隔離環境に有効。",
      burpsuite: "Webアプリの基礎テスト：リクエスト/レスポンスの傍受・確認・理解を練習。",
      n8n: "アプリ、アラート、運用ハンドオフをつなぐワークフローを自動化。",
      networking:
        "ネットワーク基礎（IP、サブネット、ルーティング/スイッチング、トラフィックの流れ）を使い、接続障害の切り分けやSOC的な調査文脈を支える。",
    },
  },
  projects: {
    eyebrow: "選定実績",
    title: "プロジェクト",
    subtitle:
      "Webプラットフォーム、フルスタックリポジトリ、運用調整システムにわたる製品・オペレーション実績の一部です。",
    featured: "注目",
    github: "リポジトリ",
    viewRepo: "リポジトリを見る",
    items: [
      {
        id: "cakfest",
        title: "Cakrawala Festival Web",
        description:
          "フェスティバル運用とチーム調整のためのWebシステム。システム計画、フロントエンド構造、ワークフロー設計、統合支援に貢献し、タスクと更新を追跡可能で実行しやすい形に整えました。",
        tags: ["システム計画", "Frontend", "Workflow", "Integration"],
        featured: true,
      },
      {
        id: "sync-cakrawala",
        title: "SYNC Cakrawala",
        description:
          "運用情報を追跡可能なワークストリームへ整理しつつ、最終判断は人が行う認証付き調整プラットフォーム。",
        tags: ["TypeScript", "運用", "調整"],
        href: "https://github.com/PrayudhaSatria70/sync-cakrawala",
        featured: true,
      },
      {
        id: "cuanly",
        title: "Cuanly Platform",
        description:
          "フロントエンド、バックエンド、データベースを分離したフルスタック製品構成。構造的な機能提供と保守しやすいサービス境界を重視しています。",
        tags: ["TypeScript", "Fullstack", "API"],
        href: "https://github.com/PrayudhaSatria70/cuanly-frontend",
      },
      {
        id: "trishanti",
        title: "Trishanti",
        description:
          "UI実装、API連携、反復的な製品提供を支えるフロントエンドとバックエンドのペア構成リポジトリ。",
        tags: ["TypeScript", "Frontend", "Backend"],
        href: "https://github.com/PrayudhaSatria70/trishanti-frontend",
      },
      {
        id: "nun",
        title: "NUN",
        description:
          "調整された機能リリースのためのUI開発とバックエンドサービスを含むフルスタック開発。",
        tags: ["TypeScript", "Fullstack"],
        href: "https://github.com/PrayudhaSatria70/nun-frontend",
      },
      {
        id: "exposera",
        title: "Exposera Frontend",
        description:
          "洗練されたインターフェース構造と製品プレゼンテーションに焦点を当てたフロントエンドコードベース。",
        tags: ["TypeScript", "Frontend"],
        href: "https://github.com/PrayudhaSatria70/exposera-frontend",
      },
      {
        id: "portofolio",
        title: "個人ポートフォリオ",
        description:
          "Next.jsとTailwind CSSで構築した多言語対応のサイバーセキュリティテーマのポートフォリオ。英語・インドネシア語・日本語のCVダウンロードを含みます。",
        tags: ["Next.js", "Tailwind", "i18n"],
        href: "https://github.com/PrayudhaSatria70/Portofolio",
      },
    ],
  },
  howIWork: {
    eyebrow: "メソッド",
    title: "働き方",
    subtitle:
      "プロダクト開発とセキュリティ意識、文書化、チームワークをつなぐ実践的なデリバリーループです。",
    stepsTitle: "作業プロセス",
    steps: [
      {
        title: "理解する",
        description:
          "実装や調査を始める前に、目的・ユーザー・制約・リスク領域を明確にします。",
      },
      {
        title: "構築する",
        description:
          "読みやすい構造、使いやすいUI、安定したフィードバックサイクルでフロントエンド、バックエンド、統合を届けます。",
      },
      {
        title: "防御 / 監視",
        description:
          "基本的なセキュリティ判断を適用し、アラートを確認し、異常を調査し、必要に応じてエスカレーションします。",
      },
      {
        title: "文書化 / 改善",
        description:
          "判断と結果を記録し、関係者と揃え、次の反復のためにプロセスを改善します。",
      },
    ],
    personalityTitle: "仕事のスタイル",
    mbtiLabel: "MBTI",
    mbtiValue: "INFJ-T · The Advocate",
    mbtiText:
      "目的が明確な仕事で最も力を発揮します。丁寧な分析、責任感、協働を重視しており、エンジニアリング提供とセキュリティ運用の両方に適しています。",
    oceanTitle: "OCEANの要点",
    ocean: [
      {
        label: "Conscientiousness",
        value: "100%",
        note: "構造的な実行、規律、信頼できるフォロースルー。",
      },
      {
        label: "Openness",
        value: "72%",
        note: "新しいツール、アイデア、変化する脅威パターンを学ぶ意欲。",
      },
      {
        label: "Agreeableness",
        value: "72%",
        note: "明確なコミュニケーションと建設的なチーム協働。",
      },
    ],
    riasecTitle: "RIASEC",
    riasecText:
      "上位テーマは Realistic、Social、Conventional — 実践的な技術作業、他者支援、構造化されたプロセスでの遂行。",
    hardSkillsTitle: "ハードスキル",
    hardSkills: [
      "HTML / CSS / JavaScript",
      "React / Vite.js / Next.js",
      "Nest.js & REST APIs",
      "Tailwind CSS",
      "Python（基礎）",
      "SQL / SQLite / PostgreSQL",
      "Linux / Ubuntu / Docker",
      "Burp Suite（基礎）",
      "n8n 自動化",
      "サイバーセキュリティ基礎",
      "ネットワーク基礎",
      "Microsoft Office（基礎）",
      "Git（基礎）",
    ],
    softSkillsTitle: "ソフトスキル",
    softSkills: [
      "継続学習",
      "分析的思考",
      "細部への注意",
      "明確なコミュニケーション",
      "チーム協働",
      "構造的な計画",
      "問題解決",
      "文書化の習慣",
      "適応力",
    ],
  },
  experience: {
    eyebrow: "経験",
    title: "経験",
    subtitle:
      "技術提供、サイバーセキュリティ支援、顧客調整、イベント運営にわたる専門・組織経験です。",
    workTitle: "職務経験",
    leadershipTitle: "リーダーシップと組織活動",
    work: [
      {
        company: "PT Neurogs Inovasi Teknologi",
        role: "Account Manager | Frontend Developer | Web Developer | Cybersecurity Analyst L1",
        period: "2025–現在",
        location: "ジャカルタ、インドネシア",
        bullets: [
          "顧客と要件を明確化し、フォローアップを管理し、生産的な協力関係を維持。",
          "アプリケーションの業務フローを支えるUIの構築・改善を通じてフロントエンドおよびWeb開発に貢献。",
          "アラートトリアージ、初期調査、文書化、必要時のエスカレーションを含むレベル1サイバーセキュリティ分析を実施。",
        ],
      },
      {
        company: "Comic Frontier",
        role: "Volunteer Staff | Event Staff | Stage Manager",
        period: "2018–2025",
        location: "ジャカルタ、インドネシア",
        bullets: [
          "準備、現場調整、チーム業務の遂行を含む複数年のイベント運営を支援。",
          "ライブプログラム中のステージ進行とスケジュール遵守をサポート。",
        ],
      },
      {
        company: "Impactnation Japan Festival",
        role: "Volunteer Staff | Stage Manager",
        period: "2023",
        location: "ジャカルタ、インドネシア",
        bullets: [
          "当日のステージ運営を支援し、イベントチームへ運用ニーズを伝達。",
        ],
      },
      {
        company: "KJV Motosport Jakarta",
        role: "Staff | Sales Assistant",
        period: "2019–2020",
        location: "ジャカルタ、インドネシア",
        bullets: [
          "小売環境で商品情報と購買判断を顧客にサポート。",
          "日々の販売運営と一貫したサービス水準を支援。",
        ],
      },
      {
        company: "Kekean Wastra Gallery",
        role: "Intern Staff | Customer Service | Marketing",
        period: "2017–2018",
        location: "ジャカルタ、インドネシア",
        bullets: [
          "カスタマーサービスを提供し、来客対応を支援。",
          "マーケティング活動とギャラリーの日常運営をサポート。",
        ],
      },
    ],
    leadership: [
      {
        org: "SMA TN Japanese Ni Hon Go Team",
        role: "チームリーダー",
        period: "2014–2017",
        bullets: [
          "チーム活動を率い、共通の責任を果たすためにメンバーを調整。",
        ],
      },
      {
        org: "SMPN 2 Jember English Club",
        role: "クラブリーダー",
        period: "2012",
        bullets: [
          "クラブメンバーを組織し、English Clubのプログラム活動を支援。",
        ],
      },
    ],
  },
  about: {
    eyebrow: "自己紹介",
    title: "自己紹介",
    subtitle:
      "ソフトウェアエンジニアリングとサイバーセキュリティの交差点でキャリアを構築しています。",
    bio: [
      "私はWeb開発とサイバーセキュリティに注力する情報システム学の学生です。フロントエンドとバックエンドの両方で開発に取り組み、インフラ、ネットワーク、セキュリティ運用の基礎を継続的に強化しています。",
      "技術・研究の現場での役割を通じて、実装力、分析思考、専門的な協働の実践的なバランスを培ってきました。",
      "信頼できるシステムを届けつつ、その監視・防御・継続改善の仕方も理解できる人材として貢献することが目標です。",
    ],
    educationTitle: "学歴",
    education: [
      {
        school: "Cakrawala University",
        period: "2026–",
        detail: "情報システム",
      },
      { school: "SMA Taruna Nusantara", period: "2014–2017" },
      { school: "SMPN 103 Jakarta", period: "2012–2014" },
      { school: "SDN 07 Sudirman Kariango", period: "2004–2011" },
    ],
    careerTitle: "キャリアの方向性",
    careerText:
      "短期焦点：Software EngineeringとCybersecurity Operationsを強化し、SOC Analyst L1および関連役割へ。長期には Security Engineering、Cloud Security、Threat Intelligence、テクノロジーリーダーシップを視野に入れています。",
    valuesTitle: "コアバリュー",
    values: [
      "誠実さ",
      "責任",
      "精密さ",
      "規律",
      "継続学習",
      "問題解決",
      "有用な貢献",
    ],
  },
  contact: {
    eyebrow: "連絡先",
    title: "連絡先",
    subtitle: "協業、インターンシップ相談、プロジェクト案件を歓迎します。",
    email: "メール",
    location: "拠点",
    status: "ステータス",
    availability: "目的の明確な技術協業に対応可能です。",
  },
  cta: {
    eyebrow: "つながりましょう",
    title: "より良いシステムを、一緒に構築し守りましょう",
    text: "Web提供に貢献でき、セキュリティ視点で考えられる人材をお探しなら、ぜひご連絡ください。オーナーシップ、明確なコミュニケーション、学び続ける姿勢で取り組みます。",
    email: "メール",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    github: "GitHub",
  },
  footer: {
    builtWith: "Next.js & Tailwind CSS で構築",
    rights: "All rights reserved.",
  },
};

export default ja;
