import type { Locale } from "./content";

export type Case = { problem: string; did: string; result: string };

type Extra = {
  nav: { id: string; label: string }[];
  navLabel: string;
  short: string;
  status: string;
  about: string[];
  facts: string[];
  lastRole: string;
  copy: { label: string; done: string };
  proof: { title: string; nums: { n: string; l: string }[]; cases: { href: string; title: string; line: string }[] };
  caseLabels: { problem: string; did: string; result: string };
  mobileCta: { email: string; cv: string; label: string };
  pay: { kicker: string; title: string; intro: string; outro: string; case: Case };
  team: { kicker: string; title: string; intro: string; outro: string; repo: string; case: Case };
  scale: { kicker: string; title: string; intro: string; points: string[]; case: Case };
  codeLabel: string;
  codeNote: string;
  palette: { open: string; placeholder: string; empty: string; copied: string; title: string };
  cmd: Record<"about" | "pay" | "work" | "scale" | "team" | "contact" | "email" | "cv" | "theme" | "lang" | "github" | "linkedin", string>;
  groups: { go: string; act: string; links: string };
};

const en: Extra = {
  navLabel: "Sections",
  nav: [
    { id: "about", label: "About" },
    { id: "payments", label: "Payments demo" },
    { id: "work", label: "Experience" },
    { id: "scale", label: "Millions of rows" },
    { id: "agents", label: "AI agent team" },
    { id: "contact", label: "Contact" },
  ],
  short: "I build payment flows, dashboards and large data platforms on Laravel, with React or Vue on the front.",
  status: "Open to full-stack and Laravel roles · remote or Yerevan",
  facts: ["6+ years commercial", "Yerevan · UTC+4", "Remote, or relocation", "English B2 · Russian fluent"],
  lastRole: "Last role: full-stack developer at Pusk, a fintech IT holding in Moscow, Oct 2025 – Oct 2026, remote.",
  copy: { label: "Copy email", done: "Email copied" },
  proof: {
    title: "In short",
    nums: [
      { n: "6+", l: "years building Laravel products" },
      { n: "2", l: "fintech and payments teams" },
      { n: "~2M", l: "lots in the iTender database" },
    ],
    cases: [
      { href: "#payments", title: "Payments that can't charge twice", line: "Bank gateways at Golden SB. Live demo + code." },
      { href: "#scale", title: "Fast lists on 2M lots", line: "itender.am at Global Solution. What kept it fast." },
      { href: "#agents", title: "An AI dev team I run", line: "Claude Code agents with a QA gate. Public repo." },
    ],
  },
  caseLabels: { problem: "Problem", did: "What I did", result: "Result" },
  mobileCta: { email: "Email me", cv: "CV (PDF)", label: "Contact" },
  about: [
    "For 6+ years I've built web products where a mistake costs money: payment systems and bank gateways at Golden SB, fintech products at Pusk, and a tender platform with close to 2 million lots at Global Solution.",
    "Most of it is Laravel on the backend with React or Vue on the front. The parts I like are the ones that break quietly: retries, race conditions, callbacks that arrive twice, and queries that have to stay fast on millions of rows.",
    "This page has two working demos and the code behind them. Click through them. They show how I think better than a list of skills does.",
  ],
  pay: {
    kicker: "Demo 01 · payments",
    title: "A payment that can't be charged twice",
    intro: "This is the flow I build for card payments, simplified. Pick a scenario and watch where it is caught: a double click, a bank that never answers, a callback that comes twice. The charge counter should never go above 1.",
    outro: "The money part never runs inside the web request. The request only saves the order and queues a job, so the customer gets an answer in milliseconds and a slow bank can't block anyone.",
    case: {
      problem: "At Golden SB, card payments went through custom bank gateways. A double click, a callback that comes twice or a bank that goes silent can charge a customer twice or leave an order stuck.",
      did: "Idempotency keys on the API. Each payment step is a queued job with retries and a Redis lock. Webhooks are signed and deduplicated. Before any retry the job asks the bank for the status. Operators get Vue 3 / Inertia dashboards.",
      result: "These payment and refund flows and the dashboards ran in production. The demo below replays the same failure cases.",
    },
  },
  team: {
    kicker: "Demo 02 · AI agents",
    title: "A dev team of Claude Code agents I run",
    intro: "On my own server I run a small team of AI agents: an orchestrator, a web agent, QA, research. They write and test code all day. They can't ship anything on their own. A deploy waits for a QA pass and for my tap in Telegram.",
    outro: "It's plain Bash and Python around Claude Code: task files, tmux windows, an approval queue with a whitelist of action types, and a script that reads the agents' logs and lists repeated mistakes.",
    repo: "Source: HikeGrig/ai-dev-team",
    case: {
      problem: "I wanted AI agents doing real dev work every day, but never able to ship something broken or send a message on their own.",
      did: "Bash and Python around Claude Code: task files, one tmux window per agent, a model per agent, a QA gate before any deploy, an approval queue I answer from Telegram, and a retro script over the logs.",
      result: "It runs daily on my server and laptop. The agents built and tested this site. The source is public.",
    },
  },
  scale: {
    kicker: "iTender · Global Solution",
    title: "Lists that stay fast on 2 million lots",
    intro: "itender.am collects public and private tenders in Armenia: about 179,000 tenders and close to 2 million lots. Every list, filter and export runs on that volume.",
    points: [
      "Indexes that follow the filters and the sort, in the same column order",
      "Cursor pagination instead of OFFSET for deep pages",
      "Only the columns the list shows, heavy text loaded on the detail page",
      "Document generation and imports in queue jobs, not in the request",
    ],
    case: {
      problem: "itender.am collects public and private tenders in Armenia. Lists, filters and exports had to stay fast on about 179,000 tenders and close to 2 million lots.",
      did: "Nuxt/Vue pages and Laravel APIs for search and filters, indexes that follow the filters, cursor pagination, and parsers, uploads and document generation moved into queue jobs.",
      result: "The platform is live at itender.am and works on that volume today.",
    },
  },
  codeLabel: "Code files",
  codeNote: "Simplified to show the pattern. Written for this page, not company code.",
  palette: { open: "Quick menu", placeholder: "Type a command or a section…", empty: "Nothing found", copied: "Email copied", title: "Command menu" },
  cmd: {
    about: "About", pay: "Payments demo", work: "Experience", scale: "Millions of rows", team: "AI agent team", contact: "Contact",
    email: "Copy email", cv: "Download CV (PDF)", theme: "Switch light / dark", lang: "Русская версия", github: "GitHub", linkedin: "LinkedIn",
  },
  groups: { go: "Go to", act: "Action", links: "Link" },
};

const ru: Extra = {
  navLabel: "Разделы",
  nav: [
    { id: "about", label: "Обо мне" },
    { id: "payments", label: "Демо: платежи" },
    { id: "work", label: "Опыт" },
    { id: "scale", label: "Миллионы строк" },
    { id: "agents", label: "Команда AI-агентов" },
    { id: "contact", label: "Контакты" },
  ],
  short: "Делаю платёжные сценарии, админки и большие платформы с данными на Laravel, фронтенд на React или Vue.",
  status: "Открыт к full-stack и Laravel вакансиям · удалённо или Ереван",
  facts: ["6+ лет коммерческой разработки", "Ереван · UTC+4", "Удалённо или переезд", "Английский B2 · русский свободно"],
  lastRole: "Последнее место: full-stack разработчик в «Пуске», финтех IT-холдинг, Москва, окт 2025 – окт 2026, удалённо.",
  copy: { label: "Скопировать почту", done: "Почта скопирована" },
  proof: {
    title: "Коротко",
    nums: [
      { n: "6+", l: "лет делаю продукты на Laravel" },
      { n: "2", l: "финтех- и платёжные команды" },
      { n: "~2M", l: "лотов в базе iTender" },
    ],
    cases: [
      { href: "#payments", title: "Платёж без двойного списания", line: "Банковские шлюзы в Golden SB. Демо и код." },
      { href: "#scale", title: "Быстрые списки на 2 млн лотов", line: "itender.am в Global Solution. Что держало скорость." },
      { href: "#agents", title: "Моя команда AI-агентов", line: "Агенты Claude Code с проверкой QA. Код открыт." },
    ],
  },
  caseLabels: { problem: "Задача", did: "Что я сделал", result: "Результат" },
  mobileCta: { email: "Написать", cv: "Резюме (PDF)", label: "Контакты" },
  about: [
    "Больше 6 лет делаю веб-продукты, где ошибка стоит денег: платёжные системы и банковские шлюзы в Golden SB, финтех-продукты в «Пуске» и тендерную платформу почти на 2 миллиона лотов в Global Solution.",
    "В основном это Laravel на бэкенде и React или Vue на фронтенде. Мне нравятся места, которые ломаются тихо: повторы, гонки, колбэки, которые приходят дважды, и запросы, которые должны быть быстрыми на миллионах строк.",
    "На этой странице два рабочих демо и код за ними. Покликайте: они показывают, как я думаю, лучше любого списка навыков.",
  ],
  pay: {
    kicker: "Демо 01 · платежи",
    title: "Платёж, который нельзя списать дважды",
    intro: "Так я строю оплату картой, в упрощённом виде. Выберите сценарий и посмотрите, где он ловится: двойной клик, банк, который не ответил, колбэк, пришедший дважды. Счётчик списаний не должен подняться выше 1.",
    outro: "Деньги никогда не списываются внутри веб-запроса. Запрос только сохраняет заказ и ставит задачу в очередь, поэтому клиент получает ответ за миллисекунды, а медленный банк никого не блокирует.",
    case: {
      problem: "В Golden SB оплата картой шла через собственные банковские шлюзы. Двойной клик, повторный колбэк или банк, который замолчал, могут списать деньги дважды или повесить заказ.",
      did: "Ключи идемпотентности в API. Каждый шаг платежа — задача в очереди с повторами и блокировкой в Redis. Вебхуки подписаны и не обрабатываются дважды. Перед повтором задача спрашивает у банка статус. Операторам — админки на Vue 3 / Inertia.",
      result: "Эти сценарии оплаты и возврата и админки работали в продакшене. Демо ниже повторяет те же сбои.",
    },
  },
  team: {
    kicker: "Демо 02 · AI-агенты",
    title: "Команда разработки из агентов Claude Code",
    intro: "На своём сервере я веду небольшую команду AI-агентов: оркестратор, web-агент, QA, ресёрч. Они пишут и тестируют код весь день, но ничего не выпускают сами. Деплой ждёт прохождения QA и моего нажатия в Telegram.",
    outro: "Это обычный Bash и Python вокруг Claude Code: файлы задач, окна tmux, очередь одобрений с белым списком действий и скрипт, который читает логи агентов и находит повторяющиеся ошибки.",
    repo: "Код: HikeGrig/ai-dev-team",
    case: {
      problem: "Хотел, чтобы AI-агенты каждый день делали настоящую работу, но не могли сами выпустить сломанное или отправить сообщение.",
      did: "Bash и Python вокруг Claude Code: файлы задач, окно tmux на агента, своя модель для каждого, проверка QA перед любым деплоем, очередь одобрений в Telegram и скрипт ретро по логам.",
      result: "Работает каждый день на сервере и ноутбуке. Этот сайт агенты сделали и проверили. Код открыт.",
    },
  },
  scale: {
    kicker: "iTender · Global Solution",
    title: "Списки, которые быстры на 2 миллионах лотов",
    intro: "itender.am собирает государственные и частные тендеры Армении: около 179 000 тендеров и почти 2 миллиона лотов. Каждый список, фильтр и выгрузка работают на этом объёме.",
    points: [
      "Индексы повторяют фильтры и сортировку, в том же порядке колонок",
      "Курсорная пагинация вместо OFFSET для дальних страниц",
      "В списке только нужные колонки, тяжёлый текст на странице лота",
      "Генерация документов и импорт в задачах очереди, а не в запросе",
    ],
    case: {
      problem: "itender.am собирает государственные и частные тендеры Армении. Списки, фильтры и выгрузки должны были быстро работать на ~179 000 тендеров и почти 2 млн лотов.",
      did: "Страницы на Nuxt/Vue и API на Laravel для поиска и фильтров, индексы под фильтры, курсорная пагинация, а парсеры, загрузки и генерация документов — в задачах очереди.",
      result: "Платформа работает на itender.am и сегодня держит этот объём.",
    },
  },
  codeLabel: "Файлы с кодом",
  codeNote: "Упрощено, чтобы показать подход. Написано для этой страницы, это не код компаний.",
  palette: { open: "Быстрое меню", placeholder: "Команда или раздел…", empty: "Ничего не найдено", copied: "Почта скопирована", title: "Меню команд" },
  cmd: {
    about: "Обо мне", pay: "Демо: платежи", work: "Опыт", scale: "Миллионы строк", team: "Команда AI-агентов", contact: "Контакты",
    email: "Скопировать почту", cv: "Скачать резюме (PDF)", theme: "Светлая / тёмная тема", lang: "English version", github: "GitHub", linkedin: "LinkedIn",
  },
  groups: { go: "Раздел", act: "Действие", links: "Ссылка" },
};

export const EXTRA: Record<Locale, Extra> = { en, ru };
