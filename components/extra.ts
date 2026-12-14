import type { Locale } from "./content";

type Extra = {
  nav: { id: string; label: string }[];
  navLabel: string;
  short: string;
  status: string;
  about: string[];
  pay: { kicker: string; title: string; intro: string; outro: string };
  team: { kicker: string; title: string; intro: string; outro: string; repo: string };
  scale: { kicker: string; title: string; intro: string; points: string[] };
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
  },
  team: {
    kicker: "Demo 02 · AI agents",
    title: "A dev team of Claude Code agents I run",
    intro: "On my own server I run a small team of AI agents: an orchestrator, a web agent, QA, research. They write and test code all day. They can't ship anything on their own. A deploy waits for a QA pass and for my tap in Telegram.",
    outro: "It's plain Bash and Python around Claude Code: task files, tmux windows, an approval queue with a whitelist of action types, and a script that reads the agents' logs and lists repeated mistakes.",
    repo: "Source: HikeGrig/ai-dev-team",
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
  },
  team: {
    kicker: "Демо 02 · AI-агенты",
    title: "Команда разработки из агентов Claude Code",
    intro: "На своём сервере я веду небольшую команду AI-агентов: оркестратор, web-агент, QA, ресёрч. Они пишут и тестируют код весь день, но ничего не выпускают сами. Деплой ждёт прохождения QA и моего нажатия в Telegram.",
    outro: "Это обычный Bash и Python вокруг Claude Code: файлы задач, окна tmux, очередь одобрений с белым списком действий и скрипт, который читает логи агентов и находит повторяющиеся ошибки.",
    repo: "Код: HikeGrig/ai-dev-team",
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
