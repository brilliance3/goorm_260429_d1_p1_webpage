const themeToggle = document.getElementById("themeToggle");
const langButtons = [...document.querySelectorAll(".lang-segment .segment")];
const typeButtons = document.querySelectorAll(".type-btn");
const projectTypeInput = document.getElementById("projectType");
const steps = [...document.querySelectorAll(".form-step")];
const prevBtn = document.getElementById("prevStep");
const nextBtn = document.getElementById("nextStep");
const submitBtn = document.getElementById("submitBtn");
const contactForm = document.getElementById("contactForm");
const faqItems = document.querySelectorAll(".faq-item");

const translations = {
  ko: {
    nav: ["가치", "작업방식", "서비스", "결과물", "FAQ"],
    consult: "무료 상담",
    heroTitle: "AI 에이전트로<br />아이디어를 실제 앱으로 만듭니다.",
    heroLead:
      "nextai studio는 랜딩페이지, MVP 웹앱, 업무 자동화 도구, AI 챗봇을 빠르게 설계하고 구현하는 AI 앱 개발 에이전시입니다.",
    heroSub: "개발 지식이 많지 않아도 아이디어를 검증 가능한 결과물로 전환할 수 있도록 함께합니다.",
    heroCta1: "무료 상담 시작",
    heroCta2: "작업 방식 보기",
    heroBadges: ["MVP 제작", "AI 자동화", "랜딩페이지", "챗봇/지식검색"],
    heroMiniList: ["랜딩페이지", "MVP 웹앱", "업무 자동화", "AI 챗봇", "운영 대시보드"],
    previewTitles: ["AI 챗봇", "자동 보고서 생성", "문의 대시보드", "랜딩페이지 제작"],
    previewDescs: [
      "내부 문서 기반 맞춤형 답변",
      "운영 데이터 정리와 주간 보고 자동화",
      "고객 문의 상태를 한 화면에서 관리",
      "방문자 이해와 상담 전환 최적화",
    ],
    sectionTitles: [
      "AI 에이전트를 이용한 현대적인 애플리케이션 빌드",
      "개발이 어려운 이유를 실행 가능한 구조로 바꿉니다.",
      "기획부터 출시까지 4단계로 투명하게 진행합니다.",
      "nextai studio가 만드는 결과물",
      "빠르고 명확하게 협업하는 방식",
      "의뢰 전에 가장 많이 묻는 질문",
      "아이디어를 실행 가능한 앱으로 전환할 시간입니다.",
    ],
    valueTitles: ["빠른 MVP 제작", "업무 자동화", "입문자 친화 개발", "확장 가능한 구조"],
    valueDescs: [
      "아이디어를 몇 주 안에 검증 가능한 첫 제품으로 전환합니다.",
      "반복되는 문서 작성, 응대, 보고 흐름을 AI 에이전트로 자동화합니다.",
      "목표, 기능, 화면, 배포 과정을 쉬운 언어로 설명하고 함께 결정합니다.",
      "작게 시작하고, 이후 기능 추가와 데이터 연동이 가능하도록 설계합니다.",
    ],
    whyProblems: [
      "문제: 무엇부터 만들어야 할지 모르는 시작 장벽",
      "문제: 비용과 일정이 흐릿한 의사결정 지연",
      "문제: 반복 업무 증가로 팀 집중력 저하",
    ],
    whySolutions: [
      "해결: 고객, 기능, 화면, 데이터 흐름으로 목표를 분해",
      "해결: 짧은 검증 루프로 만들고 확인하며 개선",
      "해결: 문서, 응답, 보고를 자동화 중심 흐름으로 전환",
    ],
    whyResults: [
      "결과: 바로 개발 가능한 작업 목록을 확보",
      "결과: 완성 전에도 중간 결과물로 방향 조정",
      "결과: 중요한 판단과 고객 경험 개선에 집중",
    ],
    workflowStepTitles: ["목표 정의", "에이전트 설계", "구현 및 반복 개선", "검수 및 출시"],
    workflowStepDescs: [
      "서비스 목적, 고객, 핵심 기능을 정리합니다.",
      "AI가 처리할 작업과 사람이 검토할 작업을 분리합니다.",
      "짧은 주기로 화면과 기능을 만들고 피드백을 반영합니다.",
      "완료 기준을 확인하고 배포 가능한 상태로 전달합니다.",
    ],
    workflowTags: ["스코프 문서", "우선순위표", "와이어프레임", "자동화 구조", "프로토타입", "테스트 버전", "배포 링크", "운영 가이드"],
    serviceTitles: [
      "브랜드/랜딩 웹페이지",
      "MVP 웹앱",
      "업무 자동화 도구",
      "운영용 대시보드",
      "AI 챗봇/지식검색",
      "콘텐츠 자동화 파이프라인",
    ],
    serviceDescs: [
      "핵심 가치를 전달하고 상담 신청으로 연결되는 싱글페이지 제작",
      "아이디어 검증에 필요한 핵심 기능 중심 경량 앱 개발",
      "문서 작성, 분류, 고객 응대, 보고서 생성을 자동화",
      "문의, 고객, 콘텐츠, 작업 상태를 한 화면에서 관리",
      "내부 자료 기반 답변이 가능한 맞춤형 챗봇 구축",
      "블로그, 뉴스레터, SNS 제작과 다국어 전환 자동화",
    ],
    serviceMetas: [
      "예시: 신규 서비스 소개 · 프로모션 페이지",
      "추천 대상: 초기 스타트업 · 1인 팀",
      "예시: 예약 · 신청 · 내부 운영 툴",
      "추천 대상: 빠른 검증이 필요한 팀",
      "예시: CS 자동 응답 · 리포트 파이프라인",
      "추천 대상: 반복 업무 비중이 큰 조직",
      "예시: 운영 현황 보드 · 승인/관리 화면",
      "추천 대상: 운영 가시성이 필요한 서비스",
      "예시: FAQ · 상담 응대 · 규정 검색",
      "추천 대상: 교육기관 · 전문서비스업",
      "예시: 주간 콘텐츠 발행 파이프라인",
      "추천 대상: 마케팅팀 · 미디어팀",
    ],
    trustItems: [
      "✓ 작업 범위 문서화 및 우선순위 정리",
      "✓ 중간 결과물 공유와 주간 진행 업데이트",
      "✓ 피드백 반영과 개선 이력 관리",
      "✓ 배포 상태 확인 후 완료 기준 기반 납품",
      "✓ 개발 입문자 친화 설명과 운영 가이드 제공",
    ],
    trustFlow: "상담 → 스코프 → 디자인 → 개발 → 배포 → 개선",
    contactLead: "만들고 싶은 서비스나 자동화하고 싶은 업무를 남겨주세요. 현재 아이디어 수준이어도 괜찮습니다.",
    contactSub: "문의 접수 후 24시간 내 1차 회신 드립니다. 예산과 일정이 정해지지 않았더라도 상담 가능합니다.",
    steps: ["Step 1. 어떤 서비스를 만들고 싶나요?", "Step 2. 현재 단계와 조건을 알려주세요.", "Step 3. 연락처를 남겨주세요."],
    formLabels: ["만들고 싶은 서비스 설명", "현재 단계", "희망 일정", "예산 범위", "이름", "이메일", "회사명 또는 팀명"],
    formSelects: ["선택해 주세요", "아이디어만 있음", "기획 중", "디자인 일부 완료", "개발 진행 중"],
    budgetOptions: ["선택해 주세요", "100만 원 이하", "100만~300만 원", "300만~500만 원", "500만 원 이상", "아직 미정"],
    timelinePlaceholder: "예: 6월 말 1차 오픈 희망",
    descriptionPlaceholder: "해결하고 싶은 문제와 원하는 결과를 적어주세요.",
    projectTypes: ["랜딩페이지", "MVP 웹앱", "업무 자동화", "AI 챗봇", "운영 대시보드", "아직 정하지 못함"],
    faqCats: ["시작", "시작", "일정", "비용", "유지보수", "AI 기능"],
    faqQ: [
      "개발 지식이 없어도 의뢰할 수 있나요?",
      "아이디어만 있어도 상담 가능한가요?",
      "프로젝트는 보통 얼마나 걸리나요?",
      "비용은 어떻게 정해지나요?",
      "출시 이후 지원도 가능한가요?",
      "AI 챗봇/자동화도 만들 수 있나요?",
    ],
    faqA: [
      "가능합니다. 만들고 싶은 결과와 해결하고 싶은 문제만 알려주시면 기능 정리와 화면 설계를 함께 진행합니다.",
      "가능합니다. 아이디어를 고객, 기능, 화면, 데이터 흐름으로 나누어 실행 가능한 제작 범위로 정리해드립니다.",
      "랜딩페이지나 간단한 MVP는 보통 1~4주 내 초기 결과물을 확인할 수 있으며, 복잡한 프로젝트는 단계별로 나누어 진행합니다.",
      "화면 수, 기능 범위, AI 연동 여부, 데이터 구조, 배포 방식에 따라 달라집니다. 먼저 작은 범위로 시작하는 방식을 권장합니다.",
      "가능합니다. 문구 수정, 기능 개선, 오류 수정, 자동화 확장까지 운영 상황에 맞춰 단계적으로 지원합니다.",
      "가능합니다. 문서 기반 챗봇, 문의 응대, 보고서 생성, 콘텐츠 자동화, 데이터 분류 등 목적에 맞춘 AI 흐름을 설계할 수 있습니다.",
    ],
    formNav: ["이전", "다음", "제작 방향 상담받기"],
    alert: "문의가 접수되었습니다. 24시간 내 1차 회신드리겠습니다.",
  },
  en: {
    nav: ["Value", "Workflow", "Services", "Deliverables", "FAQ"],
    consult: "Free Consultation",
    heroTitle: "Turn your idea<br />into a real app with AI agents.",
    heroLead: "nextai studio is an AI app agency that rapidly designs and builds landing pages, MVP web apps, automation tools, and AI chatbots.",
    heroSub: "Even with limited development knowledge, we help you convert ideas into testable deliverables.",
    heroCta1: "Start Free Consultation",
    heroCta2: "See Our Process",
    heroBadges: ["MVP Build", "AI Automation", "Landing Page", "Chatbot/Knowledge Search"],
    heroMiniList: ["Landing Page", "MVP Web App", "Workflow Automation", "AI Chatbot", "Operations Dashboard"],
    previewTitles: ["AI Chatbot", "Auto Report Generator", "Inquiry Dashboard", "Landing Page Build"],
    previewDescs: [
      "Custom answers grounded on internal docs",
      "Automate weekly reports from operation data",
      "Manage customer inquiries in one place",
      "Optimize visitor clarity and conversion",
    ],
    sectionTitles: [
      "Modern Application Building with AI Agents",
      "We turn development challenges into an executable structure.",
      "From planning to launch in 4 transparent steps",
      "What nextai studio builds",
      "How we collaborate quickly and clearly",
      "Most asked questions before starting",
      "It is time to turn your idea into a launch-ready app.",
    ],
    valueTitles: ["Fast MVP Build", "Workflow Automation", "Beginner-Friendly Delivery", "Scalable Architecture"],
    valueDescs: [
      "Turn ideas into a testable first product within weeks.",
      "Automate repetitive documentation, response, and reporting flows with AI agents.",
      "Explain goals, features, screens, and launch steps in simple language.",
      "Start lean and design for future feature and data expansion.",
    ],
    whyProblems: [
      "Problem: Unclear starting point blocks execution",
      "Problem: Vague schedule and cost delay decisions",
      "Problem: Repetitive tasks reduce team focus",
    ],
    whySolutions: [
      "Solution: Break goals into users, features, screens, and data flow",
      "Solution: Build, validate, and improve in short loops",
      "Solution: Convert docs, response, and reporting into automation-first flows",
    ],
    whyResults: [
      "Result: A development-ready task list",
      "Result: Direction can be adjusted with intermediate deliverables",
      "Result: Teams focus on high-value decisions and customer experience",
    ],
    workflowStepTitles: ["Define Goals", "Design Agent Workflow", "Build and Iterate", "Review and Launch"],
    workflowStepDescs: [
      "Clarify service goals, target users, and core features.",
      "Separate AI-executed tasks from human review tasks.",
      "Implement in short cycles and reflect feedback quickly.",
      "Validate completion criteria and hand off in launch-ready state.",
    ],
    workflowTags: ["Scope Doc", "Priority Matrix", "Wireframe", "Automation Design", "Prototype", "Test Build", "Deploy Link", "Operation Guide"],
    serviceTitles: [
      "Brand/Landing Page",
      "MVP Web App",
      "Workflow Automation Tool",
      "Operations Dashboard",
      "AI Chatbot/Knowledge Search",
      "Content Automation Pipeline",
    ],
    serviceDescs: [
      "Single-page website designed to communicate value and drive consultations.",
      "Lightweight web app focused on core features for validation.",
      "Automate writing, classification, customer response, and reporting.",
      "Manage inquiries, customers, content, and status in one screen.",
      "Custom chatbot grounded on internal materials and knowledge.",
      "Automate blog, newsletter, social content and multilingual conversion.",
    ],
    serviceMetas: [
      "Use case: New service intro · promotion page",
      "Best for: Early startups · solo teams",
      "Use case: Reservation · request · internal tool",
      "Best for: Teams needing fast validation",
      "Use case: CS auto reply · report pipeline",
      "Best for: Organizations with repetitive operations",
      "Use case: Operations board · approval/management view",
      "Best for: Services requiring high operational visibility",
      "Use case: FAQ · support response · policy search",
      "Best for: Education · professional services",
      "Use case: Weekly content publishing pipeline",
      "Best for: Marketing and media teams",
    ],
    trustItems: [
      "✓ Documented scope and priorities",
      "✓ Weekly updates with intermediate deliverables",
      "✓ Fast feedback reflection and revision tracking",
      "✓ Delivery based on agreed completion criteria",
      "✓ Beginner-friendly guidance and operation handoff",
    ],
    trustFlow: "Consultation → Scope → Design → Build → Deploy → Improve",
    contactLead: "Tell us what service you want to build or what workflow you want to automate. Idea-stage projects are welcome.",
    contactSub: "We send an initial response within 24 hours. Consultation is available even without a fixed budget or schedule.",
    steps: ["Step 1. What do you want to build?", "Step 2. Tell us your stage and constraints.", "Step 3. Share your contact info."],
    formLabels: ["Describe what you want to build", "Current stage", "Desired timeline", "Budget range", "Name", "Email", "Company or Team"],
    formSelects: ["Please select", "Idea only", "Planning", "Partially designed", "In development"],
    budgetOptions: ["Please select", "Under KRW 1M", "KRW 1M - 3M", "KRW 3M - 5M", "Over KRW 5M", "Not decided yet"],
    timelinePlaceholder: "e.g. First launch by end of June",
    descriptionPlaceholder: "Describe the problem and outcome you want.",
    projectTypes: ["Landing Page", "MVP Web App", "Workflow Automation", "AI Chatbot", "Operations Dashboard", "Not sure yet"],
    faqCats: ["Getting Started", "Getting Started", "Timeline", "Pricing", "Maintenance", "AI Features"],
    faqQ: [
      "Can I request this without development knowledge?",
      "Can I consult with only an idea?",
      "How long does a project usually take?",
      "How is pricing determined?",
      "Do you support post-launch maintenance?",
      "Can you build AI chatbot or automation features?",
    ],
    faqA: [
      "Yes. You only need to explain your goal and problem. We help with feature scope and screen planning.",
      "Yes. We break your idea into users, features, screens, and data flow to define an executable scope.",
      "For landing pages or simple MVPs, initial deliverables are often ready within 1-4 weeks. Complex projects are split into phases.",
      "Pricing depends on screen count, feature scope, AI integration, data architecture, and deployment method. We recommend starting small.",
      "Yes. We provide phased support for copy updates, feature improvements, bug fixes, and automation expansion.",
      "Yes. We can design purpose-fit AI flows like document chatbots, inquiry response, report generation, content automation, and data classification.",
    ],
    formNav: ["Back", "Next", "Get Build Direction"],
    alert: "Inquiry submitted. We will respond within 24 hours.",
  },
  ja: {
    nav: ["価値", "進め方", "サービス", "成果物", "FAQ"],
    consult: "無料相談",
    heroTitle: "AIエージェントで<br />アイデアを実際のアプリに。",
    heroLead: "nextai studioは、ランディングページ、MVP Webアプリ、業務自動化ツール、AIチャットボットを迅速に設計・実装するAI開発エージェンシーです。",
    heroSub: "開発知識が少なくても、アイデアを検証可能な成果物へ転換できるよう伴走します。",
    heroCta1: "無料相談を始める",
    heroCta2: "進め方を見る",
    heroBadges: ["MVP制作", "AI自動化", "ランディングページ", "チャットボット/知識検索"],
    heroMiniList: ["ランディングページ", "MVP Webアプリ", "業務自動化", "AIチャットボット", "運用ダッシュボード"],
    previewTitles: ["AIチャットボット", "自動レポート生成", "問い合わせダッシュボード", "ランディングページ制作"],
    previewDescs: [
      "社内ドキュメントに基づく回答",
      "運用データから週次レポートを自動化",
      "問い合わせ状況を1画面で管理",
      "訪問者理解と相談転換を最適化",
    ],
    sectionTitles: [
      "AIエージェントによるモダンアプリ構築",
      "開発の難しさを実行可能な構造に変えます。",
      "企画から公開まで、透明な4ステップ",
      "nextai studioの提供成果物",
      "迅速かつ明確な協業スタイル",
      "ご依頼前によくある質問",
      "アイデアを実行可能なアプリへ転換するタイミングです。",
    ],
    valueTitles: ["高速MVP制作", "業務自動化", "初心者にやさしい進行", "拡張可能な構造"],
    valueDescs: [
      "アイデアを数週間で検証可能な最初のプロダクトにします。",
      "文書作成・応対・レポートなど反復業務をAIエージェントで自動化します。",
      "目標・機能・画面・公開までを分かりやすい言葉で説明します。",
      "小さく始めて、後から機能追加やデータ連携できる設計にします。",
    ],
    whyProblems: [
      "課題: 何から始めるべきか分からない",
      "課題: 期間と費用が曖昧で意思決定が遅れる",
      "課題: 反復業務でチームの集中力が下がる",
    ],
    whySolutions: [
      "解決: 目標を顧客・機能・画面・データフローに分解",
      "解決: 短い検証ループで作って確認し改善",
      "解決: 文書・応答・報告を自動化中心フローへ転換",
    ],
    whyResults: [
      "結果: すぐ開発に入れるタスクリストを作成",
      "結果: 中間成果物を見ながら方向修正可能",
      "結果: 重要な判断と顧客体験改善に集中",
    ],
    workflowStepTitles: ["目標定義", "エージェント設計", "実装と反復改善", "検収と公開"],
    workflowStepDescs: [
      "サービス目的、対象顧客、主要機能を整理します。",
      "AIが処理する作業と人が確認する作業を分離します。",
      "短いサイクルで実装し、フィードバックを反映します。",
      "完了基準を確認し、公開可能な状態で引き渡します。",
    ],
    workflowTags: ["スコープ文書", "優先順位表", "ワイヤーフレーム", "自動化設計", "プロトタイプ", "テスト版", "デプロイリンク", "運用ガイド"],
    serviceTitles: [
      "ブランド/ランディングページ",
      "MVP Webアプリ",
      "業務自動化ツール",
      "運用ダッシュボード",
      "AIチャットボット/知識検索",
      "コンテンツ自動化パイプライン",
    ],
    serviceDescs: [
      "価値を伝え、相談につなげるシングルページを制作します。",
      "検証に必要な中核機能に絞った軽量Webアプリを作ります。",
      "文書作成・分類・顧客応対・レポート生成を自動化します。",
      "問い合わせ、顧客、コンテンツ、進行状態を一画面で管理します。",
      "社内資料に基づいて回答するカスタムチャットボットを構築します。",
      "ブログ、ニュースレター、SNSと多言語変換を自動化します。",
    ],
    serviceMetas: [
      "例: 新サービス紹介・プロモーションページ",
      "対象: 初期スタートアップ・少人数チーム",
      "例: 予約・申請・内部運用ツール",
      "対象: 迅速な検証が必要なチーム",
      "例: CS自動応答・レポートパイプライン",
      "対象: 反復業務の多い組織",
      "例: 運用状況ボード・承認管理画面",
      "対象: 運用可視化が重要なサービス",
      "例: FAQ・相談応対・規程検索",
      "対象: 教育機関・専門サービス業",
      "例: 週次コンテンツ配信パイプライン",
      "対象: マーケ/メディアチーム",
    ],
    trustItems: [
      "✓ 作業範囲と優先順位を文書化",
      "✓ 中間成果物と週次進捗を共有",
      "✓ フィードバック反映と改善履歴管理",
      "✓ 完了基準に基づく納品と公開確認",
      "✓ 初心者向け説明と運用ガイド提供",
    ],
    trustFlow: "相談 → スコープ → デザイン → 開発 → 配布 → 改善",
    contactLead: "作りたいサービスや自動化したい業務をお知らせください。アイデア段階でも問題ありません。",
    contactSub: "お問い合わせ後24時間以内に一次返信します。予算やスケジュール未定でもご相談可能です。",
    steps: ["Step 1. 何を作りたいですか？", "Step 2. 現在の状況と条件を教えてください。", "Step 3. 連絡先をご入力ください。"],
    formLabels: ["作りたい内容の説明", "現在の段階", "希望スケジュール", "予算範囲", "お名前", "メール", "会社名またはチーム名"],
    formSelects: ["選択してください", "アイデアのみ", "企画中", "デザイン一部完了", "開発中"],
    budgetOptions: ["選択してください", "100万ウォン以下", "100万〜300万ウォン", "300万〜500万ウォン", "500万ウォン以上", "未定"],
    timelinePlaceholder: "例: 6月末に1次オープン希望",
    descriptionPlaceholder: "解決したい課題と望む結果を書いてください。",
    projectTypes: ["ランディングページ", "MVP Webアプリ", "業務自動化", "AIチャットボット", "運用ダッシュボード", "まだ未定"],
    faqCats: ["開始", "開始", "日程", "費用", "保守", "AI機能"],
    faqQ: [
      "開発知識がなくても依頼できますか？",
      "アイデアだけでも相談できますか？",
      "通常どのくらい期間がかかりますか？",
      "費用はどのように決まりますか？",
      "公開後の保守対応も可能ですか？",
      "AIチャットボットや自動化機能も作れますか？",
    ],
    faqA: [
      "可能です。作りたい結果と解決したい課題を共有いただければ、機能整理と画面設計を一緒に進めます。",
      "可能です。アイデアを顧客・機能・画面・データフローに分け、実行可能な制作範囲へ整理します。",
      "ランディングページや簡易MVPは、通常1〜4週間で初期成果物を確認できます。複雑な案件は段階的に進めます。",
      "画面数、機能範囲、AI連携、データ構造、配布方式によって変わります。まずは小さく始める方法を推奨します。",
      "可能です。文言修正、機能改善、バグ修正、自動化拡張まで段階的に支援します。",
      "可能です。文書ベースのチャットボット、問い合わせ対応、レポート生成、コンテンツ自動化、データ分類など目的に合わせて設計します。",
    ],
    formNav: ["戻る", "次へ", "制作方針を相談する"],
    alert: "お問い合わせを受け付けました。24時間以内にご返信します。",
  },
};

let currentLang = localStorage.getItem("nextai-lang") || "ko";
let currentStep = 1;

function setListText(selector, values) {
  const elements = document.querySelectorAll(selector);
  elements.forEach((el, idx) => {
    if (values[idx] !== undefined) {
      el.textContent = values[idx];
    }
  });
}

function setLabelPrefix(label, text) {
  if (!label) return;
  const textNode = [...label.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
  if (textNode) {
    textNode.textContent = `${text}\n              `;
  } else {
    label.insertBefore(document.createTextNode(`${text}\n              `), label.firstChild);
  }
}

function applyLanguage(lang) {
  const t = translations[lang] || translations.ko;
  currentLang = lang;
  localStorage.setItem("nextai-lang", lang);
  document.documentElement.lang = lang;

  langButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === lang));

  setListText(".nav-links a", t.nav);

  const headerConsult = document.querySelector(".header-actions .btn.btn-primary");
  const mobileConsult = document.querySelector(".mobile-sticky-cta");
  if (headerConsult) headerConsult.textContent = t.consult;
  if (mobileConsult) mobileConsult.textContent = t.consult;

  const heroTitle = document.querySelector(".hero-left h1");
  const heroLead = document.querySelector(".hero-left .lead");
  const heroSub = document.querySelector(".hero-left .sub-lead");
  const heroCta = document.querySelectorAll(".hero-cta a");
  if (heroTitle) heroTitle.innerHTML = t.heroTitle;
  if (heroLead) heroLead.textContent = t.heroLead;
  if (heroSub) heroSub.textContent = t.heroSub;
  if (heroCta[0]) heroCta[0].textContent = t.heroCta1;
  if (heroCta[1]) heroCta[1].textContent = t.heroCta2;

  setListText(".badge-row .chip", t.heroBadges);
  setListText(".mini-list li", t.heroMiniList);
  setListText(".hero-right .preview-card h3", t.previewTitles);
  setListText(".hero-right .preview-card p", t.previewDescs);
  setListText("#value .card h3", t.valueTitles);
  setListText("#value .card > p", t.valueDescs);
  setListText("#why .problem-block .problem", t.whyProblems);
  setListText("#why .problem-block .solution", t.whySolutions);
  setListText("#why .problem-block .result", t.whyResults);
  setListText("#workflow .step h3", t.workflowStepTitles);
  setListText("#workflow .step > p", t.workflowStepDescs);
  setListText("#workflow .step .tag", t.workflowTags);
  setListText("#capabilities .service h3", t.serviceTitles);
  setListText("#capabilities .service > p:not(.meta)", t.serviceDescs);
  setListText("#capabilities .service .meta", t.serviceMetas);
  setListText("#deliverables .trust-box li", t.trustItems);
  const trustFlow = document.querySelector("#deliverables .workflow-mini");
  if (trustFlow) trustFlow.textContent = t.trustFlow;

  const sectionTitles = document.querySelectorAll("section h2");
  t.sectionTitles.forEach((title, idx) => {
    if (sectionTitles[idx]) sectionTitles[idx].textContent = title;
  });

  const contactLead = document.querySelector("#contact .lead");
  const contactSub = document.querySelector("#contact .sub-lead");
  if (contactLead) contactLead.textContent = t.contactLead;
  if (contactSub) contactSub.textContent = t.contactSub;

  const stepTitles = document.querySelectorAll(".form-step h3");
  stepTitles.forEach((el, idx) => {
    if (t.steps[idx]) el.textContent = t.steps[idx];
  });

  const descLabel = document.querySelector('.form-step[data-step="1"] label');
  const stageLabel = document.querySelector('.form-step[data-step="2"] label:nth-of-type(1)');
  const timelineLabel = document.querySelector('.form-step[data-step="2"] label:nth-of-type(2)');
  const budgetLabel = document.querySelector('.form-step[data-step="2"] label:nth-of-type(3)');
  const nameLabel = document.querySelector('.form-step[data-step="3"] label:nth-of-type(1)');
  const emailLabel = document.querySelector('.form-step[data-step="3"] label:nth-of-type(2)');
  const companyLabel = document.querySelector('.form-step[data-step="3"] label:nth-of-type(3)');
  setLabelPrefix(descLabel, t.formLabels[0]);
  setLabelPrefix(stageLabel, t.formLabels[1]);
  setLabelPrefix(timelineLabel, t.formLabels[2]);
  setLabelPrefix(budgetLabel, t.formLabels[3]);
  setLabelPrefix(nameLabel, t.formLabels[4]);
  setLabelPrefix(emailLabel, t.formLabels[5]);
  setLabelPrefix(companyLabel, t.formLabels[6]);

  const stageSelect = document.querySelector('select[name="stage"]');
  if (stageSelect) {
    [...stageSelect.options].forEach((option, idx) => {
      if (t.formSelects[idx] !== undefined) option.textContent = t.formSelects[idx];
    });
  }
  const budgetSelect = document.querySelector('select[name="budget"]');
  if (budgetSelect) {
    [...budgetSelect.options].forEach((option, idx) => {
      if (t.budgetOptions[idx] !== undefined) option.textContent = t.budgetOptions[idx];
    });
  }

  const timelineInput = document.querySelector('input[name="timeline"]');
  const descTextarea = document.querySelector('textarea[name="projectDescription"]');
  if (timelineInput) timelineInput.placeholder = t.timelinePlaceholder;
  if (descTextarea) descTextarea.placeholder = t.descriptionPlaceholder;

  setListText(".type-btn", t.projectTypes);
  setListText(".faq-q .cat", t.faqCats);
  faqItems.forEach((item, idx) => {
    const cat = item.querySelector(".cat");
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    if (cat && t.faqCats[idx] !== undefined) cat.textContent = t.faqCats[idx];
    if (q && t.faqQ[idx] !== undefined) {
      let questionTextNode = [...q.childNodes].find(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0,
      );
      if (!questionTextNode) {
        questionTextNode = document.createTextNode(` ${t.faqQ[idx]}`);
        q.appendChild(questionTextNode);
      } else {
        questionTextNode.textContent = ` ${t.faqQ[idx]}`;
      }
    }
    if (a && t.faqA[idx] !== undefined) a.textContent = t.faqA[idx];
  });

  if (prevBtn) prevBtn.textContent = t.formNav[0];
  if (nextBtn) nextBtn.textContent = t.formNav[1];
  if (submitBtn) submitBtn.textContent = t.formNav[2];
}

const prefersLight = localStorage.getItem("nextai-theme") === "light";
if (prefersLight) {
  document.body.classList.add("light");
  themeToggle.textContent = "☀️";
}

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  localStorage.setItem("nextai-theme", isLight ? "light" : "dark");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
});

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang || "ko");
  });
});

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-q");
  question?.addEventListener("click", () => {
    item.classList.toggle("open");
  });
});

typeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    typeButtons.forEach((other) => other.classList.remove("selected"));
    button.classList.add("selected");
    projectTypeInput.value = button.textContent.trim();
  });
});

function updateStepUI() {
  steps.forEach((step) => {
    const isCurrent = Number(step.dataset.step) === currentStep;
    step.classList.toggle("active", isCurrent);
  });
  prevBtn.style.display = currentStep === 1 ? "none" : "inline-flex";
  nextBtn.style.display = currentStep === steps.length ? "none" : "inline-flex";
  submitBtn.style.display = currentStep === steps.length ? "inline-flex" : "none";
}

function validateCurrentStep() {
  const step = steps[currentStep - 1];
  if (!step) return false;
  const requiredFields = step.querySelectorAll("[required]");
  for (const field of requiredFields) {
    if (!field.value.trim()) {
      field.focus();
      field.reportValidity();
      return false;
    }
  }
  return true;
}

nextBtn?.addEventListener("click", () => {
  if (!validateCurrentStep()) return;
  currentStep = Math.min(currentStep + 1, steps.length);
  updateStepUI();
});

prevBtn?.addEventListener("click", () => {
  currentStep = Math.max(currentStep - 1, 1);
  updateStepUI();
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateCurrentStep()) return;
  alert(translations[currentLang].alert);
  contactForm.reset();
  typeButtons.forEach((btn) => btn.classList.remove("selected"));
  projectTypeInput.value = "";
  currentStep = 1;
  updateStepUI();
});

applyLanguage(currentLang);
updateStepUI();
