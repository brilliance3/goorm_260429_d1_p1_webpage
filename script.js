(() => {
  const revealElements = document.querySelectorAll(".reveal");
  const faqButtons = document.querySelectorAll(".faq-question");
  const yearNode = document.querySelector("#year");
  const themeToggle = document.querySelector("#theme-toggle");
  const langSelect = document.querySelector("#lang-select");
  const root = document.documentElement;
  const i18nNodes = document.querySelectorAll("[data-i18n]");

  const translations = {
    ko: {
      navValue: "가치",
      navProcess: "프로세스",
      navService: "서비스",
      navFaq: "FAQ",
      languageLabel: "언어",
      langKo: "한국어",
      langEn: "English",
      langJa: "日本語",
      headerConsult: "무료 상담",
      heroEyebrow: "AI AGENT AGENCY FOR VIBE CODING BEGINNERS",
      heroTitle: "Build modern apps with AI agents.",
      heroCopy:
        "nextai studio는 아이디어를 빠르게 검증 가능한 제품으로 전환합니다. 복잡한 개발 과정을 단순화해 입문자도 결과를 만들 수 있게 돕습니다.",
      heroPrimaryCta: "무료 상담 시작",
      heroSecondaryCta: "작업 방식 보기",
      heroValueTitle: "핵심 제안가치",
      heroValueCopy: "AI 에이전트를 이용한 현대적인 애플리케이션 빌드",
      heroPoint1: "빠른 MVP 제작",
      heroPoint2: "반복 자동화 중심 개선",
      heroPoint3: "입문자 친화 커뮤니케이션",
      whyEyebrow: "WHY NEXTAI",
      whyTitle: "개발이 어려운 이유를, 실행 가능한 구조로 바꿉니다",
      whyCard1Title: "문제 1: 시작 장벽",
      whyCard1Body: "무엇부터 해야 할지 모르면 개발 자체가 지연됩니다.",
      whyCard2Title: "해결 1: 목표 분해",
      whyCard2Body: "작업 단위를 쪼개 AI 에이전트가 바로 실행 가능한 형태로 정리합니다.",
      whyCard3Title: "문제 2: 일정 불확실성",
      whyCard3Body: "비용과 일정이 흐릿하면 의사결정이 멈춥니다.",
      whyCard4Title: "해결 2: 짧은 검증 루프",
      whyCard4Body: "빠른 프로토타입으로 방향을 먼저 검증해 리스크를 줄입니다.",
      whyCard5Title: "문제 3: 반복 작업",
      whyCard5Body: "반복 구현이 많아질수록 속도와 집중력이 떨어집니다.",
      whyCard6Title: "해결 3: 자동화 중심 개발",
      whyCard6Body: "AI 에이전트 활용으로 반복을 줄이고 본질적인 기능에 집중합니다.",
      howEyebrow: "HOW IT WORKS",
      howTitle: "기획부터 출시까지 4단계로 투명하게 진행합니다",
      step1Title: "목표 정의",
      step1Body: "비즈니스 목표와 사용자 문제를 한 페이지 스코프로 정리합니다.",
      step2Title: "에이전트 설계",
      step2Body: "작업별 AI 에이전트 역할을 정의하고 구현 전략을 구성합니다.",
      step3Title: "구현 및 반복 개선",
      step3Body: "짧은 주기로 결과물을 공유하고 피드백을 빠르게 반영합니다.",
      step4Title: "검수 및 출시",
      step4Body: "완료 기준(DoD) 검증 후 배포 가능한 상태로 전달합니다.",
      capEyebrow: "CAPABILITIES",
      capTitle: "nextai studio가 만드는 결과물",
      cap1Title: "브랜드/랜딩 웹페이지",
      cap1Body: "메시지 전달과 전환을 고려한 싱글페이지 설계 및 구현",
      cap2Title: "MVP 웹앱",
      cap2Body: "가설 검증에 필요한 핵심 기능 중심의 경량 애플리케이션",
      cap3Title: "자동화 도구",
      cap3Body: "반복 업무를 줄여 팀 생산성을 높이는 맞춤형 유틸리티",
      cap4Title: "운영용 대시보드",
      cap4Body: "실무 흐름을 단순화하는 내부 관리/운영 화면 구성",
      trustEyebrow: "PROOF & TRUST",
      trustTitle: "빠르고 명확하게 협업하는 방식",
      trust1Title: "주간 진행 공유",
      trust1Body: "지금 무엇이 진행 중인지 명확히 보여드립니다.",
      trust2Title: "빠른 피드백 반영",
      trust2Body: "입문자도 이해하기 쉬운 언어로 수정 요청을 반영합니다.",
      trust3Title: "완료 기준 기반 납품",
      trust3Body: "합의된 DoD를 기준으로 결과물을 전달합니다.",
      faqEyebrow: "FAQ",
      faqTitle: "입문자가 가장 많이 묻는 질문",
      faqQ1: "개발 지식이 거의 없어도 의뢰할 수 있나요?",
      faqA1: "가능합니다. 목표와 원하는 결과를 함께 정리하고 필요한 결정을 단계별로 안내합니다.",
      faqQ2: "프로젝트는 보통 얼마나 걸리나요?",
      faqA2: "범위에 따라 다르지만, 보통 1~4주 내 초기 결과물을 확인할 수 있습니다.",
      faqQ3: "출시 이후 유지보수도 가능한가요?",
      faqA3: "가능합니다. 운영 과정에서 발견되는 개선 포인트를 우선순위 기반으로 반영합니다.",
      finalEyebrow: "START NOW",
      finalTitle: "아이디어를 실행 가능한 앱으로 전환할 시간입니다",
      finalCopy: "문의 접수 후 24시간 내 1차 회신 드립니다.",
      formNameLabel: "이름",
      formEmailLabel: "이메일",
      formMessageLabel: "문의사항",
      formSubmit: "상담 신청하기",
    },
    en: {
      navValue: "Value",
      navProcess: "Process",
      navService: "Services",
      navFaq: "FAQ",
      languageLabel: "Language",
      langKo: "Korean",
      langEn: "English",
      langJa: "Japanese",
      headerConsult: "Consult",
      heroEyebrow: "AI AGENT AGENCY FOR VIBE CODING BEGINNERS",
      heroTitle: "Build modern apps with AI agents.",
      heroCopy:
        "nextai studio turns ideas into fast, testable products. We simplify development so beginners can ship meaningful results.",
      heroPrimaryCta: "Start Free Consultation",
      heroSecondaryCta: "See How We Work",
      heroValueTitle: "Core Value",
      heroValueCopy: "Modern application builds powered by AI agents",
      heroPoint1: "Fast MVP delivery",
      heroPoint2: "Automation-first iteration",
      heroPoint3: "Beginner-friendly communication",
      whyEyebrow: "WHY NEXTAI",
      whyTitle: "We turn development complexity into an executable flow",
      whyCard1Title: "Problem 1: High starting barrier",
      whyCard1Body: "Without a clear first step, development gets delayed.",
      whyCard2Title: "Solution 1: Goal decomposition",
      whyCard2Body: "We split work into executable units for AI agents.",
      whyCard3Title: "Problem 2: Schedule uncertainty",
      whyCard3Body: "Blurred timelines and costs block decisions.",
      whyCard4Title: "Solution 2: Short validation loops",
      whyCard4Body: "Rapid prototypes reduce risk by validating direction early.",
      whyCard5Title: "Problem 3: Repetitive work",
      whyCard5Body: "Too much repetition slows teams down.",
      whyCard6Title: "Solution 3: Automation-first development",
      whyCard6Body: "AI agents cut repetitive tasks so teams focus on core value.",
      howEyebrow: "HOW IT WORKS",
      howTitle: "From planning to launch in 4 transparent steps",
      step1Title: "Define goals",
      step1Body: "We scope business goals and user problems on a single page.",
      step2Title: "Design agents",
      step2Body: "We define agent roles and implementation strategy by task.",
      step3Title: "Build and iterate",
      step3Body: "We share outputs in short cycles and reflect feedback quickly.",
      step4Title: "QA and launch",
      step4Body: "We deliver after validating against agreed DoD criteria.",
      capEyebrow: "CAPABILITIES",
      capTitle: "What nextai studio builds",
      cap1Title: "Brand/Landing websites",
      cap1Body: "Single-page builds optimized for message clarity and conversion.",
      cap2Title: "MVP web apps",
      cap2Body: "Lightweight apps focused on hypothesis validation.",
      cap3Title: "Automation tools",
      cap3Body: "Custom utilities that reduce repetitive operations.",
      cap4Title: "Operational dashboards",
      cap4Body: "Internal views that simplify day-to-day workflows.",
      trustEyebrow: "PROOF & TRUST",
      trustTitle: "A fast and clear collaboration model",
      trust1Title: "Weekly progress updates",
      trust1Body: "You always know what is in progress.",
      trust2Title: "Fast feedback turnaround",
      trust2Body: "We reflect revisions in beginner-friendly language.",
      trust3Title: "DoD-based delivery",
      trust3Body: "Deliverables are shipped against agreed completion criteria.",
      faqEyebrow: "FAQ",
      faqTitle: "Frequently asked by beginners",
      faqQ1: "Can I request a project with little coding knowledge?",
      faqA1: "Yes. We guide decisions step by step and define goals together.",
      faqQ2: "How long does a project usually take?",
      faqA2: "Depending on scope, initial outcomes are usually visible in 1-4 weeks.",
      faqQ3: "Do you support maintenance after launch?",
      faqA3: "Yes. We prioritize and apply improvements found during operations.",
      finalEyebrow: "START NOW",
      finalTitle: "It is time to turn your idea into a working app",
      finalCopy: "We send the first response within 24 hours.",
      formNameLabel: "Name",
      formEmailLabel: "Email",
      formMessageLabel: "Message",
      formSubmit: "Send Inquiry",
    },
    ja: {
      navValue: "価値",
      navProcess: "プロセス",
      navService: "サービス",
      navFaq: "FAQ",
      languageLabel: "言語",
      langKo: "韓国語",
      langEn: "英語",
      langJa: "日本語",
      headerConsult: "無料相談",
      heroEyebrow: "AI AGENT AGENCY FOR VIBE CODING BEGINNERS",
      heroTitle: "Build modern apps with AI agents.",
      heroCopy:
        "nextai studioはアイデアを素早く検証可能なプロダクトへ変えます。開発をシンプルにし、初心者でも成果を出せるよう支援します。",
      heroPrimaryCta: "無料相談を始める",
      heroSecondaryCta: "進め方を見る",
      heroValueTitle: "コアバリュー",
      heroValueCopy: "AIエージェントによるモダンアプリケーション開発",
      heroPoint1: "高速MVP開発",
      heroPoint2: "自動化中心の改善",
      heroPoint3: "初心者にやさしいコミュニケーション",
      whyEyebrow: "WHY NEXTAI",
      whyTitle: "開発の難しさを実行可能な流れに変えます",
      whyCard1Title: "課題1: 開始ハードル",
      whyCard1Body: "最初の一歩が曖昧だと、開発全体が遅れます。",
      whyCard2Title: "解決1: 目標分解",
      whyCard2Body: "作業を実行単位に分解し、AIエージェントがすぐ動ける形にします。",
      whyCard3Title: "課題2: スケジュール不確実性",
      whyCard3Body: "期間とコストが曖昧だと意思決定が止まります。",
      whyCard4Title: "解決2: 短い検証ループ",
      whyCard4Body: "高速プロトタイプで方向性を先に検証し、リスクを下げます。",
      whyCard5Title: "課題3: 反復作業",
      whyCard5Body: "反復実装が増えるほど速度と集中力が落ちます。",
      whyCard6Title: "解決3: 自動化中心開発",
      whyCard6Body: "AIエージェントで反復を減らし、本質機能に集中します。",
      howEyebrow: "HOW IT WORKS",
      howTitle: "企画から公開まで、4ステップで透明に進行",
      step1Title: "目標定義",
      step1Body: "ビジネス目標とユーザー課題を1ページで整理します。",
      step2Title: "エージェント設計",
      step2Body: "作業ごとにエージェント役割と実装戦略を定義します。",
      step3Title: "実装と改善反復",
      step3Body: "短い周期で成果物を共有し、フィードバックを迅速反映します。",
      step4Title: "検収と公開",
      step4Body: "合意したDoD基準で確認後、公開可能状態で納品します。",
      capEyebrow: "CAPABILITIES",
      capTitle: "nextai studioの提供領域",
      cap1Title: "ブランド/ランディングページ",
      cap1Body: "訴求とコンバージョンを意識したシングルページ設計・実装。",
      cap2Title: "MVP Webアプリ",
      cap2Body: "仮説検証に必要な中核機能へ集中した軽量アプリ。",
      cap3Title: "自動化ツール",
      cap3Body: "反復業務を減らすカスタムユーティリティ。",
      cap4Title: "運用ダッシュボード",
      cap4Body: "日常運用をシンプルにする内部管理画面。",
      trustEyebrow: "PROOF & TRUST",
      trustTitle: "速く、明確に進むコラボレーション",
      trust1Title: "週次進捗共有",
      trust1Body: "何が進行中かを明確に共有します。",
      trust2Title: "迅速なフィードバック反映",
      trust2Body: "初心者にも分かりやすい言葉で修正を反映します。",
      trust3Title: "DoD基準で納品",
      trust3Body: "合意した完了基準に沿って成果物を提供します。",
      faqEyebrow: "FAQ",
      faqTitle: "初心者からよくある質問",
      faqQ1: "開発知識がほとんどなくても依頼できますか？",
      faqA1: "可能です。目標と成果を一緒に整理し、判断を段階的に案内します。",
      faqQ2: "プロジェクト期間はどれくらいですか？",
      faqA2: "範囲によりますが、通常1〜4週間で初期成果を確認できます。",
      faqQ3: "公開後の保守も対応できますか？",
      faqA3: "可能です。運用中に見つかる改善点を優先順位で反映します。",
      finalEyebrow: "START NOW",
      finalTitle: "アイデアを実行可能なアプリに変える時です",
      finalCopy: "お問い合わせ後、24時間以内に一次返信します。",
      formNameLabel: "お名前",
      formEmailLabel: "メール",
      formMessageLabel: "お問い合わせ内容",
      formSubmit: "問い合わせ送信",
    },
  };

  const applyLanguage = (lang) => {
    const selected = translations[lang] ? lang : "ko";
    const dictionary = translations[selected];
    root.lang = selected;

    i18nNodes.forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (!key || !dictionary[key]) return;
      node.textContent = dictionary[key];
    });
  };

  const applyTheme = (theme) => {
    const selected = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", selected);
    localStorage.setItem("theme", selected);
    if (themeToggle) {
      themeToggle.textContent = selected === "dark" ? "☀️ Light" : "🌙 Dark";
    }
  };

  if (yearNode) {
    yearNode.textContent = String(new Date().getFullYear());
  }

  const savedTheme = localStorage.getItem("theme");
  const initialTheme =
    savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  if (langSelect) {
    langSelect.addEventListener("change", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLSelectElement)) return;
      applyLanguage(target.value);
      localStorage.setItem("lang", target.value);
    });
  }

  const savedLang = localStorage.getItem("lang") || "ko";
  if (langSelect) langSelect.value = savedLang;
  applyLanguage(savedLang);

  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      if (!item) return;

      const isOpen = item.classList.contains("is-open");
      item.classList.toggle("is-open", !isOpen);
      button.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  // Analytics hook placeholder for CTA clicks.
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const trackNode = target.closest("[data-track]");
    if (!trackNode) return;

    const eventName = trackNode.getAttribute("data-track");
    if (!eventName) return;

    // eslint-disable-next-line no-console
    console.info("[cta-click]", eventName);
  });
})();
