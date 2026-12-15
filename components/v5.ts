import type { Locale } from "./content";

// Copy that only the v5 layout ("the quiet instrument") adds. Everything else comes from v4.ts, extra.ts and content.ts.
type V5 = {
  plate: Record<"top" | "work" | "payments" | "scale" | "frontend" | "agents" | "about", { img: string; cap: string }>;
  pay: {
    states: [string, string, string];
    order: string;
    item: string;
    amount: string;
    pay: string;
    paying: string;
    paid: string;
    key: string;
    requests: string;
    charges: string;
    hint: string;
    same: string;
    again: string;
    rowLabel: string;
  };
  scale: { reads: string; rows: { q: string; n: string }[]; note: string };
  letter: { title: string; body: string[]; role: string; portraitAlt: string };
  contact: { title: string; sentence: string; question: string; place: string; github: string; linkedin: string };
  footer: { what: string; legal: string };
};

const en: V5 = {
  plate: {
    top: { img: "/hayk-portrait.webp", cap: "Hayk Grigoryan, Yerevan" },
    work: { img: "/work/chessmasterpro.webp", cap: "chessmasterpro.ru, built at Global Solution" },
    payments: { img: "/work/pixel-studio.webp", cap: "pixel-studio: the same hold, charge and release ledger, in my own app" },
    scale: { img: "/work/itender.webp", cap: "itender.am: search over about 2 million lots" },
    frontend: { img: "/work/site.webp", cap: "The source of this page on GitHub" },
    agents: { img: "/work/ai-dev-team.webp", cap: "ai-dev-team: the scripts behind the agents" },
    about: { img: "/hayk-portrait.webp", cap: "Hayk Grigoryan, Yerevan" },
  },
  pay: {
    states: ["Arrives", "Clicked twice", "Charged once"],
    order: "Order #20417",
    item: "Coffee beans, 2 kg",
    amount: "AMD 12,500",
    pay: "Pay",
    paying: "Paying…",
    paid: "Paid",
    key: "Idempotency-Key",
    requests: "Requests",
    charges: "Charges",
    hint: "The middle one is live. Click Pay twice, fast.",
    same: "The second request carried the same key, so it got the first answer back. No new charge.",
    again: "Again",
    rowLabel: "Payment row",
  },
  scale: {
    reads: "rows read",
    rows: [
      { q: "OFFSET 1900000 LIMIT 20", n: "1,900,020" },
      { q: "WHERE id < :last LIMIT 20", n: "20" },
    ],
    note: "Page 95,000 of a list, two ways. The database reads every skipped row for OFFSET; the cursor starts right after the last row it saw.",
  },
  letter: {
    title: "About me",
    body: [
      "I've spent six years on web products where a mistake costs money: bank gateways at Golden SB, fintech at Pusk, and a tender platform with close to 2 million lots at Global Solution.",
      "Most of it is Laravel on the back and React or Vue on the front. I like the parts that break quietly: a retry, a race, a callback that comes twice, a query that is fast on page one and slow on page 95,000.",
      "I also run a small team of AI agents on my own server. They write and test code all day, and none of it ships until QA passes and I say yes.",
      "The three demos above are real code, not mockups. Click through them; they say more about how I work than a list of skills.",
    ],
    role: "Full-stack developer, Yerevan",
    portraitAlt: "Hayk Grigoryan",
  },
  contact: {
    title: "Contact",
    sentence: "I'm looking for a full-stack role, remote or in Yerevan. Email reaches me fastest.",
    question: "Hiring?",
    place: "Yerevan, UTC+4",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  footer: { what: "Full-stack developer, Yerevan", legal: "© 2026 · No cookies, no trackers" },
};

const ru: V5 = {
  plate: {
    top: { img: "/hayk-portrait.webp", cap: "Айк Григорян, Ереван" },
    work: { img: "/work/chessmasterpro.webp", cap: "chessmasterpro.ru, сделано в Global Solution" },
    payments: { img: "/work/pixel-studio.webp", cap: "pixel-studio: тот же журнал холд, списание и возврат, в моём приложении" },
    scale: { img: "/work/itender.webp", cap: "itender.am: поиск по почти 2 млн лотов" },
    frontend: { img: "/work/site.webp", cap: "Исходники этой страницы на GitHub" },
    agents: { img: "/work/ai-dev-team.webp", cap: "ai-dev-team: скрипты, на которых работают агенты" },
    about: { img: "/hayk-portrait.webp", cap: "Айк Григорян, Ереван" },
  },
  pay: {
    states: ["Пришёл", "Двойной клик", "Списано один раз"],
    order: "Заказ №20417",
    item: "Кофе в зёрнах, 2 кг",
    amount: "12 500 ֏",
    pay: "Оплатить",
    paying: "Оплата…",
    paid: "Оплачено",
    key: "Idempotency-Key",
    requests: "Запросов",
    charges: "Списаний",
    hint: "Средний живой. Нажмите «Оплатить» дважды, быстро.",
    same: "Второй запрос пришёл с тем же ключом и получил первый ответ. Нового списания нет.",
    again: "Ещё раз",
    rowLabel: "Строка платежа",
  },
  scale: {
    reads: "строк прочитано",
    rows: [
      { q: "OFFSET 1900000 LIMIT 20", n: "1 900 020" },
      { q: "WHERE id < :last LIMIT 20", n: "20" },
    ],
    note: "Страница 95 000 списка, двумя способами. С OFFSET база читает каждую пропущенную строку; курсор начинает сразу после последней увиденной.",
  },
  letter: {
    title: "Обо мне",
    body: [
      "Шесть лет я делаю веб-продукты, где ошибка стоит денег: банковские шлюзы в Golden SB, финтех в «Пуске» и тендерную платформу почти на 2 миллиона лотов в Global Solution.",
      "В основном это Laravel на бэкенде и React или Vue на фронтенде. Мне нравятся места, которые ломаются тихо: повтор, гонка, колбэк, пришедший дважды, запрос, быстрый на первой странице и медленный на 95-тысячной.",
      "Ещё у меня на сервере работает небольшая команда AI-агентов. Они весь день пишут и тестируют код, и ничего не выходит, пока QA не пройден и я не скажу «да».",
      "Три демо выше — настоящий код, не макеты. Покликайте: они расскажут о моей работе больше, чем список навыков.",
    ],
    role: "Full-stack разработчик, Ереван",
    portraitAlt: "Айк Григорян",
  },
  contact: {
    title: "Контакты",
    sentence: "Ищу работу full-stack разработчиком, удалённо или в Ереване. Быстрее всего ответ по почте.",
    question: "Нанимаете?",
    place: "Ереван, UTC+4",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  footer: { what: "Full-stack разработчик, Ереван", legal: "© 2026 · Без cookies и трекеров" },
};

export const V5: Record<Locale, V5> = { en, ru };
