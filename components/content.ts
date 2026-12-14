export type Locale = "en" | "ru";

export const SITE = "https://hikegrig.github.io";
export const EMAIL = "hike.grigoryan@gmail.com";
export const PHONE = "+374 96 336628";
export const PHONE_HREF = "tel:+37496336628";
export const LINKEDIN = "https://www.linkedin.com/in/hayk-grigoryan-5b64aa3a5";
export const GITHUB = "https://github.com/HikeGrig";

// Months since Jan 2019 for the timeline scale (0 = Jan 2019)
const m = (y: number, mo: number) => (y - 2019) * 12 + (mo - 1);

export const JOBS = [
  { key: "pusk", start: m(2025, 10), end: m(2026, 10) },
  { key: "golden", start: m(2024, 2), end: m(2025, 9) },
  { key: "global", start: m(2021, 1), end: m(2024, 1) },
  { key: "profit", start: m(2019, 12), end: m(2021, 12) },
] as const;
export const SCALE = { from: m(2019, 6), to: m(2027, 1) };

type Job = { company: string; note: string; role: string; dates: string; text: string; stack: string; proof: string; links?: { href: string; label: string }[] };
type Case = { tag: string; title: string; text: string; did: string; stack: string[]; fact?: { n: string; l: string }[]; link?: { href: string; label: string } };

type Dict = {
  title: string;
  description: string;
  skip: string;
  nav: { work: string; cases: string; stack: string; contact: string };
  theme: string;
  role: string;
  lead: string;
  meta: string[];
  ctaEmail: string;
  ctaCv: string;
  expTitle: string;
  expIntro: string;
  jobs: Record<(typeof JOBS)[number]["key"], Job>;
  studio: string;
  casesTitle: string;
  cases: Case[];
  stackTitle: string;
  stack: { group: string; items: string }[];
  ghTitle: string;
  ghText: string;
  repos: { name: string; href: string; text: string }[];
  eduTitle: string;
  edu: { place: string; what: string; years: string }[];
  langs: string;
  contactTitle: string;
  contactText: string;
  phone: string;
  footer: string;
};

const aiCaseEn: Case = {
  tag: "Own project · AI",
  title: "A multi-agent dev team on Claude Code",
  text:
    "I built and run a small team of AI agents on my own Linux server and laptop. An orchestrator agent writes each task to a file and hands it to a project agent (dev, QA, sales research, content) in its own tmux window. Anything that leaves the system, like a deploy or a message, waits in an approval queue that I answer from Telegram.",
  did: "Bash and Python glue: dispatch, per-agent model choice, a laptop worker over Tailscale that syncs work back, a QA agent that has to pass a build before deploy, and a retro script that reads session logs and lists repeated mistakes.",
  stack: ["Claude Code", "Bash", "Python", "tmux", "Telegram Bot API", "Linux"],
  link: { href: "https://github.com/HikeGrig/ai-dev-team", label: "Source on GitHub" },
};

const en: Dict = {
  title: "Full-stack developer Laravel, React · Yerevan | Hayk Grigoryan",
  description:
    "Full-stack developer in Yerevan, 6+ years. Laravel/PHP backends, React/Next.js and Vue/Nuxt frontends, payments, bank gateways, queues and Redis. Open to remote.",
  skip: "Skip to content",
  nav: { work: "Experience", cases: "Projects", stack: "Stack", contact: "Contact" },
  theme: "Switch light or dark theme",
  role: "Full-stack developer",
  lead: "I build payment flows, dashboards and large data platforms on Laravel, with React or Vue on the front.",
  meta: ["6+ years commercial", "Yerevan, Armenia", "Open to remote"],
  ctaEmail: "Email me",
  ctaCv: "Download CV (PDF)",
  expTitle: "Experience",
  expIntro: "Seven years of product work, most of it on money and data.",
  jobs: {
    pusk: {
      company: "Pusk",
      note: "pusk.ru, fintech IT holding, Moscow",
      role: "Full-stack developer · remote",
      dates: "Oct 2025 – Oct 2026",
      text: "Fintech products with a Laravel/PHP backend and Vue 3 and React frontends. Payment and transaction logic on queues and Redis. Claude Code agents in daily development and testing.",
      stack: "Laravel · PHP · Vue 3 · React · Redis · MySQL",
      proof: "A year on a fintech product team, fully remote from Yerevan.",
      links: [{ href: "https://pusk.ru/", label: "pusk.ru" }],
    },
    golden: {
      company: "Golden SB Tech Group",
      note: "payments",
      role: "Full-stack developer",
      dates: "Feb 2024 – Sep 2025",
      text: "Payment systems and custom bank gateways in Laravel and plain PHP. Admin dashboards and transaction logic in Vue 3 with Inertia, backed by queues and Redis.",
      stack: "Laravel · Vue 3 · Inertia · PHP · Redis · MySQL",
      proof: "Built the bank gateways and the dashboards operators used every day.",
    },
    global: {
      company: "Global Solution LLC",
      note: "iTender tender platform",
      role: "Full-stack developer",
      dates: "Jan 2021 – Jan 2024",
      text: "Frontend and backend for itender.am: document generation, forms, uploads, parsing of tender sources, search filters. Also React + Laravel features for a chess education platform.",
      stack: "Nuxt · Vue · React · Laravel · PostgreSQL",
      proof: "itender.am is live with about 179,000 tenders and ~2M lots.",
      links: [{ href: "https://itender.am/", label: "itender.am" }, { href: "https://chessmasterpro.com/", label: "chessmasterpro.com" }],
    },
    profit: {
      company: "Profit Development",
      note: "Upwork clients",
      role: "Web developer",
      dates: "Dec 2019 – Dec 2021",
      text: "Small and mid-sized apps for clients abroad, mostly Laravel + Vue. A new codebase every few weeks, which taught me to read other people's code fast.",
      stack: "Laravel · Vue · React · MySQL",
      proof: "Two years of short client projects, each in a codebase I hadn't seen before.",
    },
  },
  studio: "Since Nov 2026 I also take small freelance web projects through my own studio, pusk.live.",
  casesTitle: "Selected work",
  cases: [
    {
      tag: "Global Solution · iTender",
      title: "A tender platform with millions of lots",
      text: "itender.am collects public and private tenders in Armenia. The database holds about 179,000 tenders and close to 2 million lots, so every list, filter and export had to stay fast on real volume.",
      did: "Nuxt/Vue pages and Laravel APIs for search and filters, document generation, file uploads, and parsers that pull tenders in from outside sources.",
      stack: ["Nuxt", "Vue", "Laravel", "PostgreSQL", "REST API"],
      fact: [
        { n: "179k", l: "tenders" },
        { n: "~2M", l: "lots" },
      ],
    },
    {
      tag: "Golden SB Tech Group",
      title: "Payments and bank gateways",
      text: "Custom integrations with banks and payment providers, where a lost callback or a double charge costs real money.",
      did: "Payment and refund flows, signed callbacks and webhooks, idempotency keys, reconciliation against bank reports, and the Vue 3 / Inertia dashboards the operators use every day.",
      stack: ["Laravel", "PHP 8", "Vue 3", "Inertia", "MySQL"],
    },
    {
      tag: "Pusk · Golden SB",
      title: "Transaction logic on queues and Redis",
      text: "Payment steps run as queued jobs, not inside the web request. The user gets an answer right away and a slow bank does not block anyone.",
      did: "Laravel queue jobs per step with retries, Redis locks so one payment is never processed twice, and status updates the frontend can poll or receive.",
      stack: ["Laravel queues", "Redis", "MySQL", "Vue 3", "React"],
    },
    aiCaseEn,
    {
      tag: "This site",
      title: "Portfolio on Next.js",
      text: "One static page in English and Russian, with two interactive demos, build-time syntax highlighting, a ⌘K menu, with light and dark themes and no trackers.",
      did: "Next.js static export, TypeScript and Tailwind CSS, hosted on GitHub Pages. Fonts are self-hosted and the CSS is inlined, so the page needs no third-party requests.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "GitHub Pages"],
      link: { href: "https://github.com/HikeGrig/hikegrig.github.io", label: "Source on GitHub" },
    },
  ],
  stackTitle: "Stack",
  stack: [
    { group: "Backend", items: "PHP 8, Laravel, REST APIs, queues, WebSockets, OAuth, JWT, Guzzle, Node.js" },
    { group: "Frontend", items: "React, Next.js, Vue 3, Nuxt, Inertia, TypeScript, Tailwind CSS" },
    { group: "Data", items: "MySQL, PostgreSQL, Redis" },
    { group: "Infra", items: "Linux, NGINX, Apache, Docker, AWS (EC2, S3), Cloudflare, Git" },
    { group: "Quality", items: "PHPUnit, Playwright, code review with Claude Code" },
  ],
  ghTitle: "On GitHub",
  ghText: "Most of my work is in private company repositories. These are the ones I can show.",
  repos: [
    { name: "ai-dev-team", href: "https://github.com/HikeGrig/ai-dev-team", text: "Scripts that run a team of Claude Code agents: dispatch, approvals, Telegram reports." },
    { name: "hikegrig.github.io", href: "https://github.com/HikeGrig/hikegrig.github.io", text: "This site. Next.js, TypeScript, Tailwind." },
    { name: "pixel-studio", href: "https://github.com/HikeGrig/pixel-studio", text: "Image generation app on Laravel, Vue and Inertia (take-home task)." },
  ],
  eduTitle: "Education",
  edu: [
    { place: "National Polytechnic University of Armenia", what: "Bachelor's, information technology and automation", years: "2020 – 2024" },
    { place: "National Polytechnic College of Armenia", what: "Software technician, diploma with honours", years: "2016 – 2020" },
  ],
  langs: "Armenian (native), Russian (fluent), English (B2)",
  contactTitle: "Let's talk",
  contactText: "Looking for a full-stack or Laravel role, remote or in Yerevan. Email is the fastest way to reach me.",
  phone: "Phone",
  footer: "Built with Next.js and Tailwind. No cookies, no trackers.",
};

const ru: Dict = {
  title: "Full-stack разработчик Laravel, React · Ереван | Айк Григорян",
  description:
    "Full-stack разработчик из Еревана, 6+ лет. Laravel/PHP бэкенд, React/Next.js и Vue/Nuxt фронтенд, платежи, банковские шлюзы, очереди и Redis. Открыт к удалёнке.",
  skip: "К содержимому",
  nav: { work: "Опыт", cases: "Проекты", stack: "Стек", contact: "Контакты" },
  theme: "Сменить светлую или тёмную тему",
  role: "Full-stack разработчик",
  lead: "Делаю платёжные сценарии, админки и большие платформы с данными на Laravel, фронтенд на React или Vue.",
  meta: ["6+ лет коммерческой разработки", "Ереван, Армения", "Открыт к удалёнке"],
  ctaEmail: "Написать на почту",
  ctaCv: "Скачать резюме (PDF)",
  expTitle: "Опыт",
  expIntro: "Семь лет продуктовой разработки, в основном про деньги и данные.",
  jobs: {
    pusk: {
      company: "Пуск",
      note: "pusk.ru, IT-холдинг, финтех, Москва",
      role: "Full-stack разработчик · удалённо",
      dates: "окт 2025 – окт 2026",
      text: "Финтех-продукты: бэкенд на Laravel/PHP, фронтенд на Vue 3 и React. Логика платежей и транзакций на очередях и Redis. Агенты Claude Code в ежедневной разработке и тестировании.",
      stack: "Laravel · PHP · Vue 3 · React · Redis · MySQL",
      proof: "Год в продуктовой финтех-команде, полностью удалённо из Еревана.",
      links: [{ href: "https://pusk.ru/", label: "pusk.ru" }],
    },
    golden: {
      company: "Golden SB Tech Group",
      note: "платежи",
      role: "Full-stack разработчик",
      dates: "фев 2024 – сен 2025",
      text: "Платёжные системы и собственные банковские шлюзы на Laravel и чистом PHP. Админки и логика транзакций на Vue 3 с Inertia, очереди и Redis.",
      stack: "Laravel · Vue 3 · Inertia · PHP · Redis · MySQL",
      proof: "Сделал банковские шлюзы и админки, в которых операторы работали каждый день.",
    },
    global: {
      company: "Global Solution LLC",
      note: "тендерная платформа iTender",
      role: "Full-stack разработчик",
      dates: "янв 2021 – янв 2024",
      text: "Фронтенд и бэкенд itender.am: генерация документов, формы, загрузка файлов, парсинг источников тендеров, фильтры поиска. Плюс фичи на React + Laravel для платформы обучения шахматам.",
      stack: "Nuxt · Vue · React · Laravel · PostgreSQL",
      proof: "itender.am работает: около 179 000 тендеров и ~2 млн лотов.",
      links: [{ href: "https://itender.am/", label: "itender.am" }, { href: "https://chessmasterpro.com/", label: "chessmasterpro.com" }],
    },
    profit: {
      company: "Profit Development",
      note: "клиенты с Upwork",
      role: "Веб-разработчик",
      dates: "дек 2019 – дек 2021",
      text: "Небольшие и средние приложения для зарубежных клиентов, в основном Laravel + Vue. Новый проект каждые несколько недель, поэтому быстро научился разбираться в чужом коде.",
      stack: "Laravel · Vue · React · MySQL",
      proof: "Два года коротких проектов, каждый раз в незнакомом коде.",
    },
  },
  studio: "С ноября 2026 также беру небольшие веб-проекты через свою студию pusk.live.",
  casesTitle: "Проекты",
  cases: [
    {
      tag: "Global Solution · iTender",
      title: "Тендерная платформа с миллионами лотов",
      text: "itender.am собирает государственные и частные тендеры Армении. В базе около 179 000 тендеров и почти 2 миллиона лотов, поэтому списки, фильтры и выгрузки должны были работать быстро на реальном объёме.",
      did: "Страницы на Nuxt/Vue и API на Laravel для поиска и фильтров, генерация документов, загрузка файлов и парсеры, которые забирают тендеры из внешних источников.",
      stack: ["Nuxt", "Vue", "Laravel", "PostgreSQL", "REST API"],
      fact: [
        { n: "179k", l: "тендеров" },
        { n: "~2M", l: "лотов" },
      ],
    },
    {
      tag: "Golden SB Tech Group",
      title: "Платежи и банковские шлюзы",
      text: "Интеграции с банками и платёжными провайдерами, где потерянный колбэк или двойное списание стоят реальных денег.",
      did: "Сценарии оплаты и возврата, подписанные колбэки и вебхуки, ключи идемпотентности, сверка с банковскими отчётами и админки на Vue 3 / Inertia, с которыми операторы работают каждый день.",
      stack: ["Laravel", "PHP 8", "Vue 3", "Inertia", "MySQL"],
    },
    {
      tag: "Пуск · Golden SB",
      title: "Транзакции на очередях и Redis",
      text: "Шаги платежа выполняются в фоновых задачах, а не внутри веб-запроса. Пользователь сразу получает ответ, а медленный банк никого не блокирует.",
      did: "Задачи очереди Laravel на каждый шаг с повторами, блокировки в Redis, чтобы один платёж не обработался дважды, и статусы, которые фронтенд опрашивает или получает.",
      stack: ["Laravel queues", "Redis", "MySQL", "Vue 3", "React"],
    },
    {
      ...aiCaseEn,
      tag: "Свой проект · AI",
      title: "Команда AI-агентов на Claude Code",
      text: "Я собрал и веду небольшую команду AI-агентов на своём Linux-сервере и ноутбуке. Агент-оркестратор записывает каждую задачу в файл и передаёт её агенту проекта (разработка, QA, поиск клиентов, контент) в отдельном окне tmux. Всё, что выходит наружу, например деплой или сообщение, ждёт в очереди одобрений, на которую я отвечаю из Telegram.",
      did: "Связка на Bash и Python: раздача задач, выбор модели для каждого агента, воркер на ноутбуке через Tailscale с синхронизацией результатов, QA-агент, без проверки которого нет деплоя, и скрипт ретро, который читает логи сессий и находит повторяющиеся ошибки.",
      link: { href: "https://github.com/HikeGrig/ai-dev-team", label: "Код на GitHub" },
    },
    {
      tag: "Этот сайт",
      title: "Портфолио на Next.js",
      text: "Одна статическая страница на английском и русском, два интерактивных демо, подсветка кода при сборке, меню ⌘K, светлая и тёмная тема, без трекеров.",
      did: "Статический экспорт Next.js, TypeScript и Tailwind CSS, хостинг на GitHub Pages. Шрифты лежат на самом сайте, CSS встроен в страницу, поэтому сторонних запросов нет.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "GitHub Pages"],
      link: { href: "https://github.com/HikeGrig/hikegrig.github.io", label: "Код на GitHub" },
    },
  ],
  stackTitle: "Стек",
  stack: [
    { group: "Бэкенд", items: "PHP 8, Laravel, REST API, очереди, WebSockets, OAuth, JWT, Guzzle, Node.js" },
    { group: "Фронтенд", items: "React, Next.js, Vue 3, Nuxt, Inertia, TypeScript, Tailwind CSS" },
    { group: "Данные", items: "MySQL, PostgreSQL, Redis" },
    { group: "Инфраструктура", items: "Linux, NGINX, Apache, Docker, AWS (EC2, S3), Cloudflare, Git" },
    { group: "Качество", items: "PHPUnit, Playwright, код-ревью с Claude Code" },
  ],
  ghTitle: "На GitHub",
  ghText: "Большая часть моего кода лежит в закрытых репозиториях компаний. Вот что можно показать.",
  repos: [
    { name: "ai-dev-team", href: "https://github.com/HikeGrig/ai-dev-team", text: "Скрипты, которые управляют командой агентов Claude Code: задачи, одобрения, отчёты в Telegram." },
    { name: "hikegrig.github.io", href: "https://github.com/HikeGrig/hikegrig.github.io", text: "Этот сайт. Next.js, TypeScript, Tailwind." },
    { name: "pixel-studio", href: "https://github.com/HikeGrig/pixel-studio", text: "Приложение для генерации изображений на Laravel, Vue и Inertia (тестовое задание)." },
  ],
  eduTitle: "Образование",
  edu: [
    { place: "Национальный политехнический университет Армении", what: "Бакалавр, информационные технологии и автоматизация", years: "2020 – 2024" },
    { place: "Национальный политехнический колледж Армении", what: "Техник-программист, диплом с отличием", years: "2016 – 2020" },
  ],
  langs: "Армянский (родной), русский (свободно), английский (B2)",
  contactTitle: "Связаться",
  contactText: "Ищу работу full-stack или Laravel разработчиком, удалённо или в Ереване. Быстрее всего ответ по почте.",
  phone: "Телефон",
  footer: "Сделано на Next.js и Tailwind. Без cookies и трекеров.",
};

export const DICT: Record<Locale, Dict> = { en, ru };
