export const portfolioData = {
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      badge: 'Available for Full-Stack & AI Engineering Roles',
      greeting: 'Hi, I am',
      name: 'Rohith Raj',
      jpName: 'ロヒス・ラジ',
      role: 'Software Developer & Former Startup CTO',
      summary:
        'Full-stack developer, AI systems builder, and Linux open-source enthusiast based in Kannur, India. Experienced in leading product architecture as a Startup CTO and delivering end-to-end web, LLM, and embedded OpenCV systems.',
      ctaPrimary: 'Explore Projects',
      ctaSecondary: 'Get in Touch',
      location: 'Kannur, Kerala, India',
      languages: 'English • Japanese (JLPT N4) • Hindi • Malayalam',
    },
    awards: [
      {
        title: 'ARAMBH Season I Winner',
        org: 'Startup & Innovation Competition',
        detail: '1st Place Winner for product innovation and technical execution.',
      },
      {
        title: 'T-Hub Incubation Finalist',
        org: 'T-Hub',
        detail: 'Selected as a finalist for startup incubation and technical scalability.',
      },
    ],
    experience: [
      {
        role: 'Chief Technology Officer (C.T.O)',
        company: 'NextUniTech Pvt. Ltd.',
        period: 'Sep 2023 – Nov 2024',
        type: 'Leadership & Architecture',
        highlights: [
          'Led company-wide technical strategy, system architecture redesign, and engineering team management for EdTech and custom software products.',
          'Directed end-to-end product lifecycle from requirements definition to CI/CD standardization, cloud deployment (AWS), and backend scaling.',
        ],
        stack: ['Java', 'Node.js', 'AWS', 'MySQL', 'Git'],
      },
      {
        role: 'Freelance Software Engineer',
        company: 'Independent / Global Clients',
        period: 'Apr 2019 – Present',
        type: 'Full-Stack & AI Development',
        highlights: [
          'Designed, built, and maintained full-stack web applications, LLM-integrated tools, and embedded computer vision systems for startups and individual clients.',
          'Delivered end-to-end architecture, API design, database modeling, and open-source Linux automation tools.',
        ],
        stack: ['Python', 'React.js', 'Express.js', 'Flutter', 'Docker', 'OpenCV'],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Computer Applications (B.C.A.)',
        institution: 'Sri Balaji University, Pune',
        period: 'Aug 2022 – Nov 2025',
      },
      {
        degree: 'Higher Secondary (Class XII)',
        institution: 'Kendriya Vidyalaya Army Area, Pune',
        period: 'Apr 2021 – Jul 2022',
      },
    ],
    projects: [
      {
        title: 'Madhav A.I',
        category: 'AI & Full-Stack',
        description:
          'Conversational AI mental-wellness and personal growth assistant inspired by the Bhagavad Gita and Indian classical philosophy to help youth manage stress and focus.',
        highlights: 'LLM API integration, cloud backend architecture, and responsive React UI.',
        stack: ['Python', 'React.js', 'AWS', 'DynamoDB', 'MySQL'],
        github: 'https://github.com/INFERNORAJ12',
        live: null,
      },
      {
        title: 'UWSM Hyprland with WPE',
        category: 'Linux & Systems',
        description:
          'Modular Lua-based Hyprland Wayland desktop configuration engineered for CachyOS with UWSM session management and integrated Wallpaper Engine support.',
        highlights: 'Custom Lua compositor bindings, automated Wayland session workflow.',
        stack: ['Lua', 'Linux (CachyOS)', 'Hyprland', 'UWSM', 'Shell'],
        github: 'https://github.com/INFERNORAJ12/just_right_hyprland_config',
        live: null,
      },
      {
        title: 'EzPCPicker',
        category: 'AI & Full-Stack',
        description:
          'Intelligent PC hardware compatibility diagnostic web tool that validates component pairings and recommends builds using Google Gemini API.',
        highlights: 'RESTful API design, automated hardware rule checks, and Gemini LLM integration.',
        stack: ['Node.js', 'Express.js', 'Gemini API', 'JavaScript'],
        github: 'https://github.com/INFERNORAJ12',
        live: 'https://ezpcpicker.onrender.com',
      },
      {
        title: 'Raspberry Pi Motion Detection',
        category: 'IoT & Vision',
        description:
          'Real-time embedded surveillance system running on Raspberry Pi that analyzes live camera feeds with OpenCV to detect motion and trigger automated alarms.',
        highlights: 'Frame-differencing computer vision pipeline and GPIO hardware alarm triggers.',
        stack: ['Python', 'OpenCV', 'Raspberry Pi', 'Linux'],
        github: 'https://github.com/INFERNORAJ12',
        live: null,
      },
      {
        title: 'Joycon Linux Fix',
        category: 'Linux & Systems',
        description:
          'Open-source shell utility resolving Bluetooth pairing and auto-reconnection failures for Nintendo Switch Joy-Cons and Sony DualShock 4 controllers on Fedora GNOME.',
        highlights: 'Automated Bluetooth stack reset and HID controller handshake scripts.',
        stack: ['Shell Script', 'Fedora Linux', 'BlueZ', 'udev'],
        github: 'https://github.com/INFERNORAJ12/Joycons-linux-fix',
        live: null,
      },
    ],
    skills: {
      languages: ['Python', 'Java', 'C / C++', 'C#', 'JavaScript', 'Lua', 'Shell', 'Dart (Flutter)'],
      frameworks: ['React.js', 'Node.js', 'Express.js', 'Flutter', 'Unity', 'Godot'],
      databasesCloud: ['MySQL', 'Oracle', 'MongoDB', 'DynamoDB', 'AWS', 'Docker'],
      toolsEmbedded: ['Linux (Arch / Fedora)', 'OpenCV', 'Raspberry Pi', 'n8n', 'Link ECU', 'Git'],
    },
    contact: {
      title: 'Let’s Build Something Reliable',
      subtitle:
        'Open to entry-level & full-stack software engineering opportunities in Japan and globally. Reach out directly or send a message below.',
      email: 'infernoraj12@gmail.com',
      phone: '+91-7874011273',
      namePlaceholder: 'Your Name / 会社名・お名前',
      emailPlaceholder: 'Your Email Address',
      messagePlaceholder: 'Tell me about your team, role, or project...',
      sendButton: 'Send Message',
      sending: 'Sending...',
      success: 'Message sent! Thank you for reaching out.',
    },
  },
  jp: {
    nav: {
      about: '概要・実績',
      experience: '職務経歴',
      projects: '開発実績',
      skills: 'スキル',
      contact: 'お問い合わせ',
    },
    hero: {
      badge: 'ソフトウェアエンジニア / フルスタック開発職 募集中',
      greeting: 'はじめまして、',
      name: 'ロヒス・ラジ',
      jpName: 'Rohith Raj',
      role: 'ソフトウェアエンジニア ・ 元スタートアップCTO',
      summary:
        'インド・ケララ州カンヌール在住。大学にてコンピュータ応用学（B.C.A.）を専攻し、2019年よりフリーランスとしてWebアプリ・AIシステム・組み込み開発に従事。NextUniTech Pvt. Ltd.ではCTOとして技術戦略・システム設計・開発マネジメントを牽引しました。',
      ctaPrimary: '開発実績を見る',
      ctaSecondary: 'お問い合わせ',
      location: 'インド・ケララ州 カンヌール',
      languages: '英語（ビジネス）・日本語（JLPT N4取得）・ヒンディー語・マラヤーラム語',
    },
    awards: [
      {
        title: 'ARAMBH Season I 優勝 (Winner)',
        org: 'スタートアップ・技術コンテスト',
        detail: 'プロダクトの技術力と実装完成度が評価され第1位を受賞。',
      },
      {
        title: 'T-Hub インキュベーション ファイナリスト',
        org: 'T-Hub',
        detail: '事業の技術的拡張性が評価されファイナリストに選出。',
      },
    ],
    experience: [
      {
        role: '最高技術責任者 (C.T.O)',
        company: 'NextUniTech Pvt. Ltd.',
        period: '2023年9月 – 2024年11月',
        type: '技術統括・アーキテクチャ設計',
        highlights: [
          '教育ITソリューションおよび受託開発における全社技術戦略の策定、システムアーキテクチャ再設計、開発チームマネジメントを主導。',
          '要件定義からCI/CD・開発標準化、AWSインフラ構築、主要機能の設計・実装まで一貫して推進。',
        ],
        stack: ['Java', 'Node.js', 'AWS', 'MySQL', 'Git'],
      },
      {
        role: 'フリーランス ソフトウェアエンジニア',
        company: '個人事業（国内外クライアント）',
        period: '2019年4月 – 現在',
        type: 'フルスタック・AIソリューション開発',
        highlights: [
          'スタートアップおよび個人顧客向けにWebアプリケーション開発、LLM活用ツール、OpenCV組み込みシステムの設計・実装・運用改善を担当。',
          'API設計、データモデル構築、Linux向けオープンソース開発ツールを公開。',
        ],
        stack: ['Python', 'React.js', 'Express.js', 'Flutter', 'Docker', 'OpenCV'],
      },
    ],
    education: [
      {
        degree: 'コンピュータ応用学士課程 (B.C.A.)',
        institution: 'Sri Balaji University, Pune',
        period: '2022年8月 – 2025年11月',
      },
      {
        degree: '高等二次教育課程 (第12学年修了)',
        institution: 'Kendriya Vidyalaya Army Area, Pune',
        period: '2021年4月 – 2022年7月',
      },
    ],
    projects: [
      {
        title: 'Madhav A.I',
        category: 'AI & Full-Stack',
        description:
          'インド古典の教えに基づき、若年層のストレス管理や集中力向上を支援する対話型AIメンタルケア・自己成長アシスタント。',
        highlights: 'LLM API連携、AWS/DynamoDBバックエンド設計、Reactフロントエンド実装。',
        stack: ['Python', 'React.js', 'AWS', 'DynamoDB', 'MySQL'],
        github: 'https://github.com/INFERNORAJ12',
        live: null,
      },
      {
        title: 'UWSM Hyprland with WPE',
        category: 'Linux & Systems',
        description:
          'CachyOS向けにUWSMセッション管理とWallpaper Engineを統合したLuaベースのHyprlandデスクトップ環境構築プロジェクト。',
        highlights: 'Luaによるコンポジタ設定自動化およびWayland環境最適化。',
        stack: ['Lua', 'Linux (CachyOS)', 'Hyprland', 'UWSM', 'Shell'],
        github: 'https://github.com/INFERNORAJ12/just_right_hyprland_config',
        live: null,
      },
      {
        title: 'EzPCPicker',
        category: 'AI & Full-Stack',
        description:
          '自作PC構成パーツの互換性を自動判定・診断し、最適構成を提案するGemini API搭載プロトタイプWebサービス。',
        highlights: 'REST API設計、互換性判定ロジック、Gemini API統合。',
        stack: ['Node.js', 'Express.js', 'Gemini API', 'JavaScript'],
        github: 'https://github.com/INFERNORAJ12',
        live: 'https://ezpcpicker.onrender.com',
      },
      {
        title: 'Raspberry Pi 動体検知防犯システム',
        category: 'IoT & Vision',
        description:
          'Raspberry Piとカメラ映像を用い、OpenCVによるリアルタイム画像解析で動体を検知し自動警報をトリガーする防犯システム。',
        highlights: 'OpenCV画像処理アルゴリズム実装およびハードウェア制御。',
        stack: ['Python', 'OpenCV', 'Raspberry Pi', 'Linux'],
        github: 'https://github.com/INFERNORAJ12',
        live: null,
      },
      {
        title: 'Joycon Linux Fix',
        category: 'Linux & Systems',
        description:
          'Fedora Linux (GNOME) 起動時にSwitch Joy-ConやPS4コントローラーが自動接続されない不具合を修復するOSSシェルスクリプト。',
        highlights: 'Bluetoothスタック自動制御およびHID接続修復スクリプトの設計・公開。',
        stack: ['Shell Script', 'Fedora Linux', 'BlueZ', 'udev'],
        github: 'https://github.com/INFERNORAJ12/Joycons-linux-fix',
        live: null,
      },
    ],
    skills: {
      languages: ['Python', 'Java', 'C / C++', 'C#', 'JavaScript', 'Lua', 'Shell', 'Dart (Flutter)'],
      frameworks: ['React.js', 'Node.js', 'Express.js', 'Flutter', 'Unity', 'Godot'],
      databasesCloud: ['MySQL', 'Oracle', 'MongoDB', 'DynamoDB', 'AWS', 'Docker'],
      toolsEmbedded: ['Linux (Arch / Fedora)', 'OpenCV', 'Raspberry Pi', 'n8n', 'Link ECU', 'Git'],
    },
    contact: {
      title: 'お問い合わせ',
      subtitle:
        '日本およびグローバル市場でのソフトウェア開発・フルスタックエンジニア職の機会を探しております。お気軽にご連絡ください。',
      email: 'infernoraj12@gmail.com',
      phone: '+91-7874011273',
      namePlaceholder: 'お名前 / 貴社名',
      emailPlaceholder: 'メールアドレス',
      messagePlaceholder: '採用・プロジェクトに関するメッセージをご記入ください...',
      sendButton: '送信する',
      sending: '送信中...',
      success: 'メッセージを送信しました。ご連絡ありがとうございます。',
    },
  },
};