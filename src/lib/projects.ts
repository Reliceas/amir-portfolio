import type { Lang } from "./i18n";

export type Localized = { en: string; ru: string };
export type LocalizedList = { en: string[]; ru: string[] };
export type LocalizedOutcome = {
  label: Localized;
  value: Localized;
}[];

export type ProjectMeta = {
  no: string;
  title: string;
  year: string;
  slug: string;
  url?: string;
  /** Tailwind classes for placeholder preview when image is missing */
  swatch: string;
  swatchInk?: string;
};

export type ProjectRaw = ProjectMeta & {
  subtitle: Localized;
  role: Localized;
  stack: Localized;
  accent: Localized;
  client: Localized;
  scope: Localized;
  brief: Localized;
  pull: Localized;
  problem: Localized;
  approach: LocalizedList;
  outcome: LocalizedOutcome;
  references?: { label: Localized; href: string }[];
};

export type Project = ProjectMeta & {
  subtitle: string;
  role: string;
  stack: string;
  accent: string;
  client: string;
  scope: string;
  brief: string;
  pull: string;
  problem: string;
  approach: string[];
  outcome: { label: string; value: string }[];
  references?: { label: string; href: string }[];
};

export const projects: ProjectRaw[] = [
  {
    no: "01",
    title: "Atlantis Dent",
    year: "MMXXVI",
    slug: "atlantis-dent",
    url: "https://atlantis-dent.vercel.app",
    swatch:
      "bg-[linear-gradient(135deg,#FBFAF6_0%,#FBFAF6_60%,#C44536_100%)]",
    swatchInk: "text-[#1A1A18]",
    subtitle: {
      en: "Editorial site for a dental clinic in Astana",
      ru: "Редакционный сайт для стоматологии в Астане",
    },
    role: {
      en: "Design + Engineering",
      ru: "Дизайн + Разработка",
    },
    stack: {
      en: "Next.js · Framer Motion · Fraunces",
      ru: "Next.js · Framer Motion · Fraunces",
    },
    accent: {
      en: "Editorial minimalism · vermillion accent",
      ru: "Редакционный минимализм · акцент киновари",
    },
    client: {
      en: "Atlantis Dent · Astana, KZ",
      ru: "Atlantis Dent · Астана, KZ",
    },
    scope: {
      en: "Brand site · single page · booking",
      ru: "Бренд-сайт · одна страница · запись",
    },
    brief: {
      en: "A family-run implantology practice asked for a website that did not look like every other clinic in the city. The brief: read like a serious magazine, not a sales page.",
      ru: "Семейная имплантологическая клиника попросила сайт, не похожий на остальные клиники города. Бриф: читаться как серьёзный журнал, а не как лендинг продаж.",
    },
    pull: {
      en: "Authority through restraint, not loudness.",
      ru: "Авторитет рождается из сдержанности, а не громкости.",
    },
    problem: {
      en: "Dental sites in Kazakhstan are dense, blue and loud. The clinic needed authority and quiet confidence — without paying for a Webflow template that everyone else already had.",
      ru: "Стоматологические сайты в Казахстане плотные, синие и крикливые. Клинике нужны были авторитетность и спокойная уверенность — без покупки Webflow-шаблона, который у всех остальных уже есть.",
    },
    approach: {
      en: [
        "Editorial system in Fraunces & Inter, numbered sections 00–06, italic accents, Roman numerals for the year",
        "A single restrained accent (vermillion #C44536) to mark every clickable thing",
        "Custom booking form with native validation, ready to wire to a Telegram bot",
        "Built on Next.js 14 (App Router) and deployed to Vercel in under a week",
      ],
      ru: [
        "Редакционная система в Fraunces и Inter, нумерованные секции 00–06, курсивные акценты, римские цифры для года",
        "Один сдержанный акцент (киноварь #C44536) — им помечается каждый кликабельный элемент",
        "Своя форма записи с нативной валидацией, готовая к подключению Telegram-бота",
        "Собрано на Next.js 14 (App Router) и развёрнуто на Vercel меньше чем за неделю",
      ],
    },
    outcome: [
      {
        label: { en: "framework", ru: "фреймворк" },
        value: { en: "Next.js 14", ru: "Next.js 14" },
      },
      {
        label: { en: "type system", ru: "типографика" },
        value: { en: "Fraunces · Inter", ru: "Fraunces · Inter" },
      },
      {
        label: { en: "deploy", ru: "деплой" },
        value: { en: "Vercel", ru: "Vercel" },
      },
      {
        label: { en: "language", ru: "язык" },
        value: { en: "RU", ru: "RU" },
      },
    ],
    references: [
      {
        label: { en: "live site", ru: "посмотреть" },
        href: "https://atlantis-dent.vercel.app",
      },
    ],
  },
  {
    no: "02",
    title: "FixYourFace",
    year: "MMXXVI",
    slug: "fixyourface",
    url: "https://fixyourface.vercel.app",
    swatch:
      "bg-[radial-gradient(80%_100%_at_20%_20%,#E879F9_0%,transparent_55%),radial-gradient(80%_100%_at_85%_80%,#22D3EE_0%,transparent_55%),linear-gradient(180deg,#050505,#0A0A0A)]",
    swatchInk: "text-bone",
    subtitle: {
      en: "Looksmaxxing AI face rating, tailored for the CIS market",
      ru: "Looksmaxxing-приложение для рейтинга лица, рассчитанное на СНГ",
    },
    role: {
      en: "Product + Engineering",
      ru: "Продукт + Разработка",
    },
    stack: {
      en: "Next.js 16 · MediaPipe · Supabase",
      ru: "Next.js 16 · MediaPipe · Supabase",
    },
    accent: {
      en: "Aurora gradients · on-device face AI",
      ru: "Авроровые градиенты · on-device face AI",
    },
    client: {
      en: "Self-published",
      ru: "Свой проект",
    },
    scope: {
      en: "Product · web app · payments",
      ru: "Продукт · веб-приложение · оплата",
    },
    brief: {
      en: "Every looksmaxxing app on the App Store is in English and locked to iOS. The Russian-speaking internet has none. So I built one — for the web, runnable on any phone, in Russian.",
      ru: "Все looksmaxxing-приложения в App Store на английском и заперты в iOS. Для русскоязычного интернета такого нет. Поэтому я сделал своё — на вебе, с любого телефона, на русском.",
    },
    pull: {
      en: "Cheaper than the App Store, faster than a server.",
      ru: "Дешевле App Store, быстрее любого сервера.",
    },
    problem: {
      en: "Competitors charge $4–10 per scan and lock everything behind a paywall. Building a face-rating model from scratch is expensive. I needed an analyzer that runs without a server.",
      ru: "Конкуренты берут $4–10 за один скан и закрывают всё за пейволом. Обучать модель оценки лица с нуля — дорого. Нужен был анализатор, работающий без сервера.",
    },
    approach: {
      en: [
        "MediaPipe FaceLandmarker (478 points) for free users — entirely on-device, free to run, instant",
        "Eight scoring formulas: symmetry, canthal tilt, jaw angle, FWHR, chin, lips, skin, harmony — derived from landmark geometry",
        "Freemium paywall around the breakdown and personalised plan, priced 990 ₸ — 4–5× cheaper than competitors",
        "Viral hooks: dynamic OG image per score for Telegram and Twitter previews; invite-3-friends card in Umax style",
      ],
      ru: [
        "MediaPipe FaceLandmarker (478 точек) для бесплатного слоя — полностью на устройстве, бесплатно, мгновенно",
        "Восемь формул оценки: симметрия, кантальный наклон, угол челюсти, FWHR, подбородок, губы, кожа, гармония — выводятся из геометрии лендмарков",
        "Freemium-пейвол вокруг разбора и персонального плана, цена 990 ₸ — в 4–5 раз дешевле конкурентов",
        "Виральные крючки: динамическая OG-картинка по баллу для превью в Telegram и X; карточка «приведи 3 друзей» в стиле Umax",
      ],
    },
    outcome: [
      {
        label: { en: "model", ru: "модель" },
        value: { en: "on-device · MediaPipe", ru: "on-device · MediaPipe" },
      },
      {
        label: { en: "pricing", ru: "цена" },
        value: { en: "freemium · 990 ₸/mo", ru: "freemium · 990 ₸/мес" },
      },
      {
        label: { en: "market", ru: "рынок" },
        value: { en: "CIS · RU", ru: "СНГ · RU" },
      },
      {
        label: { en: "stage", ru: "стадия" },
        value: { en: "shipped", ru: "запущено" },
      },
    ],
    references: [
      {
        label: { en: "live site", ru: "посмотреть" },
        href: "https://fixyourface.vercel.app",
      },
    ],
  },
  {
    no: "03",
    title: "SplitMate",
    year: "MMXXVI",
    slug: "splitmate",
    swatch:
      "bg-[radial-gradient(120%_120%_at_50%_0%,#27272A_0%,#09090B_70%)]",
    swatchInk: "text-bone",
    subtitle: {
      en: "Telegram Mini App for splitting expenses with friends",
      ru: "Telegram Mini App для дележа расходов с друзьями",
    },
    role: {
      en: "Design + Engineering",
      ru: "Дизайн + Разработка",
    },
    stack: {
      en: "Next.js · Telegram WebApp · Telegraf",
      ru: "Next.js · Telegram WebApp · Telegraf",
    },
    accent: {
      en: "Mobile-first glass · minimum-transfers algorithm",
      ru: "Mobile-first glass · алгоритм минимальных переводов",
    },
    client: {
      en: "Self-published",
      ru: "Свой проект",
    },
    scope: {
      en: "Mini-app · bot · settlement engine",
      ru: "Mini-app · бот · движок взаиморасчётов",
    },
    brief: {
      en: "Splitwise is heavy, Telegram is where the trip group-chat actually lives. SplitMate is a one-screen, three-tap settlement app that lives inside the conversation.",
      ru: "Splitwise тяжёлый, а групповой чат поездки на самом деле живёт в Telegram. SplitMate — приложение в один экран и три тапа, которое живёт прямо внутри разговора.",
    },
    pull: {
      en: "A graph problem, solved in three taps and a copy-to-chat.",
      ru: "Графовая задача, решаемая в три тапа и одно копирование в чат.",
    },
    problem: {
      en: "When five friends share a holiday, calculating who owes whom is a graph problem nobody wants to solve manually. And nobody wants to leave Telegram to do it.",
      ru: "Когда пятеро друзей делят отпуск, расчёт «кто кому должен» — это графовая задача, которую никто не хочет решать вручную. И никто не хочет ради этого выходить из Telegram.",
    },
    approach: {
      en: [
        "Telegram WebApp UI in glassmorphism — designed thumb-first for mobile",
        "Minimum-transfers algorithm: instead of N² IOUs, settle the group in the fewest possible payments",
        "Telegraf-based bot backend that mounts the mini-app from a single /split command",
        "Copy-to-chat summary as the closing action — the result is the Telegram message",
      ],
      ru: [
        "Интерфейс Telegram WebApp в глассморфизме — спроектирован под большой палец на телефоне",
        "Алгоритм минимальных переводов: вместо N² расписок группа закрывается минимально возможным числом платежей",
        "Бэкенд на Telegraf, монтирующий мини-приложение по одной команде /split",
        "Финальное действие — копирование сводки в чат: результат становится сообщением Telegram",
      ],
    },
    outcome: [
      {
        label: { en: "platform", ru: "платформа" },
        value: { en: "Telegram WebApp", ru: "Telegram WebApp" },
      },
      {
        label: { en: "core algorithm", ru: "ядро алгоритма" },
        value: { en: "simplifyTransfers", ru: "simplifyTransfers" },
      },
      {
        label: { en: "screens", ru: "экранов" },
        value: { en: "one screen", ru: "один экран" },
      },
      {
        label: { en: "stage", ru: "стадия" },
        value: { en: "MVP", ru: "MVP" },
      },
    ],
  },
  {
    no: "04",
    title: "AmirFaceLab",
    year: "MMXXVI",
    slug: "amirfacelab",
    swatch:
      "bg-[radial-gradient(circle_at_30%_30%,#F0C843_0%,transparent_50%),linear-gradient(135deg,#1A1714,#0E0E10)]",
    swatchInk: "text-bone",
    subtitle: {
      en: "Personal face analyzer running entirely on-device",
      ru: "Личный анализатор лица, работающий полностью на устройстве",
    },
    role: {
      en: "Engineering",
      ru: "Разработка",
    },
    stack: {
      en: "HTML · MediaPipe · Pinokio",
      ru: "HTML · MediaPipe · Pinokio",
    },
    accent: {
      en: "Zero-server experiment · 9-metric breakdown",
      ru: "Эксперимент без сервера · разбор по 9 метрикам",
    },
    client: {
      en: "Personal · open",
      ru: "Личное · открыто",
    },
    scope: {
      en: "Pinokio app · single index.html",
      ru: "Pinokio-приложение · один index.html",
    },
    brief: {
      en: "A pure-browser face analyzer with no Python, no server, no install. Drop a photo, get nine geometric measurements plus blendshapes. Lives as a Pinokio app on your own machine.",
      ru: "Браузерный анализатор лица без Python, сервера и установки. Кидаешь фото — получаешь девять геометрических метрик плюс блендшейпы. Живёт как Pinokio-приложение на твоей машине.",
    },
    pull: {
      en: "Zero servers, zero installs, nine honest metrics.",
      ru: "Ноль серверов, ноль установок, девять честных метрик.",
    },
    problem: {
      en: "I started with Python, Gradio and DeepFace — the install took an hour and InsightFace needed MSVC. The pivot: a single HTML file with MediaPipe over CDN. Install became instant.",
      ru: "Начинал с Python, Gradio и DeepFace — установка занимала час, а InsightFace требовал MSVC. Pivot: один HTML-файл с MediaPipe через CDN. Установка стала мгновенной.",
    },
    approach: {
      en: [
        "FaceLandmarker @0.10.16 streamed from JSDelivr, no bundling, no build step",
        "Nine derived metrics: symmetry, canthal tilt (R/L), FWHR, jaw angle, golden ratio, lip ratio, eye spacing, chin projection, thirds — plus live blendshapes",
        "Photo / webcam / Unsplash demo as input modes, switchable in a single click",
        "Packaged as a Pinokio app — one-click launch from a local node, no virtualenv, no terminal",
      ],
      ru: [
        "FaceLandmarker @0.10.16 стримится с JSDelivr — без бандлинга и без build-шага",
        "Девять выводимых метрик: симметрия, кантальный наклон (R/L), FWHR, угол челюсти, золотое сечение, соотношение губ, расстояние между глазами, проекция подбородка, трети — плюс живые блендшейпы",
        "Режимы ввода: фото / вебкамера / Unsplash-демо, переключаются одним кликом",
        "Упаковано в Pinokio-приложение — запуск в один клик с локальной ноды, без virtualenv и без терминала",
      ],
    },
    outcome: [
      {
        label: { en: "dependencies", ru: "зависимости" },
        value: { en: "zero npm", ru: "ноль npm" },
      },
      {
        label: { en: "metrics", ru: "метрик" },
        value: { en: "nine", ru: "девять" },
      },
      {
        label: { en: "install", ru: "установка" },
        value: { en: "instant", ru: "мгновенная" },
      },
      {
        label: { en: "runtime", ru: "рантайм" },
        value: { en: "browser", ru: "браузер" },
      },
    ],
  },
];

/** Resolve all localized fields of a project into the chosen language. */
export function localizeProject(p: ProjectRaw, lang: Lang): Project {
  return {
    no: p.no,
    title: p.title,
    year: p.year,
    slug: p.slug,
    url: p.url,
    swatch: p.swatch,
    swatchInk: p.swatchInk,
    subtitle: p.subtitle[lang],
    role: p.role[lang],
    stack: p.stack[lang],
    accent: p.accent[lang],
    client: p.client[lang],
    scope: p.scope[lang],
    brief: p.brief[lang],
    pull: p.pull[lang],
    problem: p.problem[lang],
    approach: p.approach[lang],
    outcome: p.outcome.map((o) => ({
      label: o.label[lang],
      value: o.value[lang],
    })),
    references: p.references?.map((r) => ({
      label: r.label[lang],
      href: r.href,
    })),
  };
}

export function getProjects(lang: Lang): Project[] {
  return projects.map((p) => localizeProject(p, lang));
}

export function getProject(slug: string, lang: Lang): Project | undefined {
  const raw = projects.find((p) => p.slug === slug);
  return raw ? localizeProject(raw, lang) : undefined;
}

export function getNextProject(slug: string, lang: Lang): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  const next = projects[(i + 1) % projects.length];
  return localizeProject(next, lang);
}

export function getPrevProject(slug: string, lang: Lang): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  return localizeProject(prev, lang);
}
