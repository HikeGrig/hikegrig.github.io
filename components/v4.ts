import type { Locale } from "./content";

// Copy that only the v4 layout uses. Older copy stays in content.ts / extra.ts.
type V4 = {
  name: [string, string];
  stack: string;
  sentence: string;
  links: { work: string; demos: string; contact: string };
  exp: { title: string; cols: [string, string, string, string]; studio: string };
  pay: { title: string; a: { glyph: string; cap: string }; b: { glyph: string; cap: string }; resultLabel: string };
  scale: { title: string; a: { glyph: string; cap: string }; b: { glyph: string; cap: string } };
  front: { title: string; examples: string[]; tryLabel: string };
  team: { title: string; statement: string };
  ledger: { title: string; items: { name: string; href: string; what: string; when: string; img: string; alt: string }[] };
  rows: { title: string; langTitle: string; langs: { k: string; v: string }[]; eduTitle: string };
  contact: { title: string; text: string; field: string; placeholder: string; send: string; subject: string; portraitAlt: string; phone: string };
  footer: { legal: string; top: string; cols: { title: string; links: { href: string; label: string }[] }[] };
};

const en: V4 = {
  name: ["Hayk Grigoryan", "Full-stack developer"],
  stack: "PHP/Laravel · React/Next.js · Vue/Nuxt · TypeScript",
  sentence:
    "Based in Yerevan, six years in. Backends on Laravel with React or Vue on top, mostly payments and large data. Open to remote roles.",
  links: { work: "Work", demos: "Demos", contact: "Contact" },
  exp: {
    title: "Six years, four teams",
    cols: ["When", "Where", "What I did", "Proof"],
    studio: "Since November 2026 I also take small freelance web projects through my own studio, pusk.live.",
  },
  pay: {
    title: "Charged once. Always.",
    a: { glyph: "×2", cap: "A double click without an idempotency key: two orders, two charges." },
    b: { glyph: "×1", cap: "The same double click with the key: the second request gets the first answer." },
    resultLabel: "Result",
  },
  scale: {
    title: "Fast on 2 million lots",
    a: { glyph: "OFFSET", cap: "A deep page makes the database read every row before it, then throw them away." },
    b: { glyph: "CURSOR", cap: "A deep page starts right after the last row it saw, through the index. As cheap as page one." },
  },
  front: {
    title: "Search 100,000 lots",
    examples: ["laptops yerevan", "school roofs gyumri", "diesel"],
    tryLabel: "Try",
  },
  team: {
    title: "Agents that can't ship alone",
    statement:
      "My Claude Code agents write and test code on my own server all day. Nothing goes live until QA passes and I tap yes in Telegram.",
  },
  ledger: {
    title: "Things you can open",
    items: [
      { name: "itender.am", href: "https://itender.am/", what: "Tender platform, ~2M lots. Nuxt, Laravel, PostgreSQL.", when: "Global Solution", img: "/work/itender.webp", alt: "itender.am tender search page" },
      { name: "chessmasterpro.ru", href: "https://chessmasterpro.ru/", what: "Chess school platform. React and Laravel features.", when: "Global Solution", img: "/work/chessmasterpro.webp", alt: "chessmasterpro.ru home page" },
      { name: "ai-dev-team", href: "https://github.com/HikeGrig/ai-dev-team", what: "The agent team scripts from the demo above. Bash, Python.", when: "Own project", img: "/work/ai-dev-team.webp", alt: "ai-dev-team repository on GitHub" },
      { name: "pixel-studio", href: "https://github.com/HikeGrig/pixel-studio", what: "Image generation app. Laravel, Vue, Inertia.", when: "Take-home task", img: "/work/pixel-studio.webp", alt: "pixel-studio app screen" },
      { name: "This site", href: "https://github.com/HikeGrig/hikegrig.github.io", what: "Next.js static export, three live demos, EN and RU.", when: "Own project", img: "/work/site.webp", alt: "This portfolio's code on GitHub" },
    ],
  },
  rows: {
    title: "What I work with",
    langTitle: "Languages",
    langs: [{ k: "Armenian", v: "native" }, { k: "Russian", v: "fluent" }, { k: "English", v: "B2" }],
    eduTitle: "Education",
  },
  contact: {
    title: "Hiring a full-stack developer?",
    text: "Tell me the company and the role. Your mail app opens with them in the subject line.",
    field: "Company and role",
    placeholder: "Acme, senior full-stack developer",
    send: "Write to me",
    subject: "Role",
    portraitAlt: "Hayk Grigoryan",
    phone: "Phone",
  },
  footer: {
    legal: "© 2026 Hayk Grigoryan. No cookies, no trackers.",
    top: "Back to top",
    cols: [
      { title: "Elsewhere", links: [{ href: "https://github.com/HikeGrig", label: "GitHub" }, { href: "https://www.linkedin.com/in/hayk-grigoryan-5b64aa3a5", label: "LinkedIn" }] },
      { title: "On this page", links: [{ href: "#work", label: "Experience" }, { href: "#payments", label: "Payments" }, { href: "#frontend", label: "Frontend" }, { href: "#agents", label: "AI agents" }] },
      { title: "Files", links: [{ href: "/Hayk-Grigoryan-CV.pdf", label: "CV (PDF)" }, { href: "/ru/", label: "Русская версия" }] },
    ],
  },
};

const ru: V4 = {
  name: ["Айк Григорян", "Full-stack разработчик"],
  stack: "PHP/Laravel · React/Next.js · Vue/Nuxt · TypeScript",
  sentence:
    "Живу в Ереване, в разработке шесть лет. Бэкенды на Laravel с React или Vue, в основном платежи и большие данные. Открыт к удалённой работе.",
  links: { work: "Опыт", demos: "Демо", contact: "Контакты" },
  exp: {
    title: "Шесть лет, четыре команды",
    cols: ["Когда", "Где", "Что делал", "Пруф"],
    studio: "С ноября 2026 также беру небольшие веб-проекты через свою студию pusk.live.",
  },
  pay: {
    title: "Списано один раз. Всегда.",
    a: { glyph: "×2", cap: "Двойной клик без ключа идемпотентности: два заказа, два списания." },
    b: { glyph: "×1", cap: "Тот же двойной клик с ключом: второй запрос получает первый ответ." },
    resultLabel: "Результат",
  },
  scale: {
    title: "Быстро на 2 млн лотов",
    a: { glyph: "OFFSET", cap: "Дальняя страница заставляет базу прочитать все строки до неё и выбросить их." },
    b: { glyph: "CURSOR", cap: "Дальняя страница начинается сразу после последней строки, по индексу. Так же дёшево, как первая." },
  },
  front: {
    title: "Поиск по 100 000 лотов",
    examples: ["ноутбуков ереван", "кровли школ гюмри", "дизельного"],
    tryLabel: "Попробуйте",
  },
  team: {
    title: "Агенты без права на деплой",
    statement:
      "Мои агенты Claude Code весь день пишут и тестируют код на моём сервере. В прод ничего не выходит, пока не пройдёт QA и я не нажму «да» в Telegram.",
  },
  ledger: {
    title: "Что можно открыть",
    items: [
      { name: "itender.am", href: "https://itender.am/", what: "Тендерная платформа, ~2 млн лотов. Nuxt, Laravel, PostgreSQL.", when: "Global Solution", img: "/work/itender.webp", alt: "Поиск тендеров на itender.am" },
      { name: "chessmasterpro.ru", href: "https://chessmasterpro.ru/", what: "Платформа шахматной школы. Фичи на React и Laravel.", when: "Global Solution", img: "/work/chessmasterpro.webp", alt: "Главная chessmasterpro.ru" },
      { name: "ai-dev-team", href: "https://github.com/HikeGrig/ai-dev-team", what: "Скрипты команды агентов из демо выше. Bash, Python.", when: "Свой проект", img: "/work/ai-dev-team.webp", alt: "Репозиторий ai-dev-team на GitHub" },
      { name: "pixel-studio", href: "https://github.com/HikeGrig/pixel-studio", what: "Генерация изображений. Laravel, Vue, Inertia.", when: "Тестовое задание", img: "/work/pixel-studio.webp", alt: "Экран приложения pixel-studio" },
      { name: "Этот сайт", href: "https://github.com/HikeGrig/hikegrig.github.io", what: "Статический Next.js, три живых демо, EN и RU.", when: "Свой проект", img: "/work/site.webp", alt: "Код этого сайта на GitHub" },
    ],
  },
  rows: {
    title: "С чем работаю",
    langTitle: "Языки",
    langs: [{ k: "Армянский", v: "родной" }, { k: "Русский", v: "свободно" }, { k: "Английский", v: "B2" }],
    eduTitle: "Образование",
  },
  contact: {
    title: "Ищете full-stack разработчика?",
    text: "Напишите компанию и роль. Откроется почта с ними в теме письма.",
    field: "Компания и роль",
    placeholder: "Acme, senior full-stack разработчик",
    send: "Написать",
    subject: "Вакансия",
    portraitAlt: "Айк Григорян",
    phone: "Телефон",
  },
  footer: {
    legal: "© 2026 Айк Григорян. Без cookies и трекеров.",
    top: "Наверх",
    cols: [
      { title: "Профили", links: [{ href: "https://github.com/HikeGrig", label: "GitHub" }, { href: "https://www.linkedin.com/in/hayk-grigoryan-5b64aa3a5", label: "LinkedIn" }] },
      { title: "На странице", links: [{ href: "#work", label: "Опыт" }, { href: "#payments", label: "Платежи" }, { href: "#frontend", label: "Фронтенд" }, { href: "#agents", label: "AI-агенты" }] },
      { title: "Файлы", links: [{ href: "/Hayk-Grigoryan-CV.pdf", label: "Резюме (PDF)" }, { href: "/", label: "English version" }] },
    ],
  },
};

export const V4: Record<Locale, V4> = { en, ru };
