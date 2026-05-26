export const LANGS = ["en", "ru"] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_COOKIE = "amir-lang";
export const DEFAULT_LANG: Lang = "en";

export function isLang(value: unknown): value is Lang {
  return value === "en" || value === "ru";
}

export const dict: Record<Lang, Dict> = {
  en: {
    nav: {
      back: "back to the index",
      next: "next entry",
      folio: "folio",
      scrollBrief: "scroll for the brief",
      scroll: "scroll",
      keyboardHint: "use ← → to flip pages",
    },
    hero: {
      tagline: {
        prefix: "Designer–developer",
        body:
          " working at the intersection of consumer AI, editorial typography and craft.",
      },
      cornerLocation: "Astana · KZ",
    },
    section: {
      work: {
        title: "Selected Work.",
        subtitle:
          "Four entries. Each a small, complete answer to a private question — from a clinical website that reads like a magazine, to a face-rating app that talks to the Russian-speaking internet.",
      },
      manifest: {
        title: "Manifest.",
        subtitle: "A short paragraph in lieu of a CV. The longer version is best read over coffee.",
      },
      contact: {
        title: "Contact.",
      },
    },
    manifest: {
      label: "a working method",
      body: {
        before: "I build small, sharp things at the edges of ",
        faces: "faces",
        comma1: ", ",
        type: "type",
        and: " and ",
        code: "code",
        period:
          ". A dental clinic in Astana that reads like a quiet magazine. A looksmaxxing app for the Russian-speaking internet that runs entirely in the browser. A Telegram mini-app that settles a dinner bill in three taps. The tools change. The obsession with ",
        clarity: "clarity at small sizes",
        end: " does not.",
      },
      data: {
        basedIn: { k: "based in", v: "Astana, KZ" },
        currently: { k: "currently", v: "open to work" },
        stack: { k: "stack of choice", v: "Next · TS · Tailwind" },
        languages: { k: "languages", v: "RU · EN · KZ" },
      },
    },
    contact: {
      label: "let us correspond",
      title: { a: "Write me", b: "a letter" },
      signOff: "Sincerely,",
      signature: "Amir.",
    },
    footer: {
      located: "located in",
      city: "Astana",
      country: "Kazakhstan.",
      colophon: "colophon",
      colophonBody: {
        a: "Type set in ",
        serif: "Instrument Serif",
        b: " and ",
        sans: "Manrope",
        c: "; monospaced credits in ",
        mono: "JetBrains Mono",
        d: ". Built with Next.js 16, animated by hand, deployed to Vercel. Grain by ",
        grain: "fractalNoise(0.9)",
        e: "; face mesh by ",
        mesh: "@mediapipe/tasks-vision",
        f: ".",
      },
      signature: {
        copyright: "© MMXXVI",
        name: "Amir Mauaia",
        end: "✦ end of the volume ✦",
      },
      version: "v. 0.1.0 — biometric atelier",
      handmade: "handmade · no templates",
      time: "local time",
      ticker: [
        "AVAILABLE FOR COMMISSIONS",
        "ASTANA · KZ",
        "MMXXVI",
        "OPEN TO COLLABORATIONS",
        "DESIGNING IN PUBLIC",
        "TYPE — FACE — CODE",
      ],
    },
    case: {
      brief: "the brief",
      problem: "the problem",
      approach: "approach",
      outcome: "outcome",
      client: "client",
      year: "year",
      role: "role",
      stack: "stack",
      status: "status",
      shipped: "shipped · live",
      inStudio: "in studio",
      placeholder: "no screenshots — by design",
      placeholderNote: "this folio reads, it doesn't perform",
      pullSource: "from the working notes",
      viewHint: "view entry",
    },
    notFound: {
      no: "§ 404",
      title: { a: "Folio", b: "missing." },
      body: "The page you were looking for has been recalled or never existed. Quiet apologies.",
      back: "← back to the index",
    },
    section01: { label: "selected work", number: "01" },
    section02: { label: "a working method", number: "02" },
    section03: { label: "contact", number: "03" },
    langToggle: {
      label: "language",
      en: "EN",
      ru: "RU",
    },
  },
  ru: {
    nav: {
      back: "← к индексу",
      next: "следующая",
      folio: "том",
      scrollBrief: "скролл к брифу",
      scroll: "скролл",
      keyboardHint: "← → листают страницы",
    },
    hero: {
      tagline: {
        prefix: "Дизайнер-разработчик",
        body:
          " на пересечении consumer AI, редакционной типографики и ремесла.",
      },
      cornerLocation: "Астана · KZ",
    },
    section: {
      work: {
        title: "Избранное.",
        subtitle:
          "Четыре записи. Каждая — небольшой и законченный ответ на личный вопрос — от сайта клиники, который читается как журнал, до приложения для рейтинга лица для русскоязычного интернета.",
      },
      manifest: {
        title: "Манифест.",
        subtitle: "Короткий абзац вместо резюме. Длинную версию лучше читать за кофе.",
      },
      contact: {
        title: "Контакты.",
      },
    },
    manifest: {
      label: "рабочий метод",
      body: {
        before: "Я делаю небольшие, острые вещи на стыке ",
        faces: "лиц",
        comma1: ", ",
        type: "типа",
        and: " и ",
        code: "кода",
        period:
          ". Сайт стоматологии в Астане, читающийся как тихий журнал. Looksmaxxing-приложение для русскоязычного интернета, работающее целиком в браузере. Telegram mini-app, закрывающий счёт за ужин в три тапа. Инструменты меняются. Одержимость ",
        clarity: "ясностью на малом кегле",
        end: " — нет.",
      },
      data: {
        basedIn: { k: "местонахождение", v: "Астана, KZ" },
        currently: { k: "сейчас", v: "открыт к работе" },
        stack: { k: "любимый стек", v: "Next · TS · Tailwind" },
        languages: { k: "языки", v: "RU · EN · KZ" },
      },
    },
    contact: {
      label: "пишите письма",
      title: { a: "Напиши мне", b: "письмо" },
      signOff: "Искренне ваш,",
      signature: "Амир.",
    },
    footer: {
      located: "местонахождение",
      city: "Астана",
      country: "Казахстан.",
      colophon: "колофон",
      colophonBody: {
        a: "Шрифты ",
        serif: "Instrument Serif",
        b: " и ",
        sans: "Manrope",
        c: "; моноширинные кредиты — ",
        mono: "JetBrains Mono",
        d: ". Собрано на Next.js 16, анимировано вручную, развёрнуто на Vercel. Зерно — ",
        grain: "fractalNoise(0.9)",
        e: "; меш лица — ",
        mesh: "@mediapipe/tasks-vision",
        f: ".",
      },
      signature: {
        copyright: "© MMXXVI",
        name: "Амир Мауая",
        end: "✦ конец тома ✦",
      },
      version: "v. 0.1.0 — biometric atelier",
      handmade: "ручная сборка · без шаблонов",
      time: "местное время",
      ticker: [
        "ПРИНИМАЮ ЗАКАЗЫ",
        "АСТАНА · KZ",
        "MMXXVI",
        "ОТКРЫТ К КОЛЛАБОРАЦИЯМ",
        "ДИЗАЙН В ОТКРЫТУЮ",
        "ТИП — ЛИЦО — КОД",
      ],
    },
    case: {
      brief: "бриф",
      problem: "задача",
      approach: "подход",
      outcome: "результат",
      client: "клиент",
      year: "год",
      role: "роль",
      stack: "стек",
      status: "статус",
      shipped: "запущено · в проде",
      inStudio: "в студии",
      placeholder: "без скриншотов — намеренно",
      placeholderNote: "это том, который читают, а не пролистывают",
      pullSource: "из рабочих заметок",
      viewHint: "открыть",
    },
    notFound: {
      no: "§ 404",
      title: { a: "Том", b: "пропал." },
      body: "Страница, которую вы искали, отозвана или никогда не существовала. Тихо извиняемся.",
      back: "← к индексу",
    },
    section01: { label: "избранное", number: "01" },
    section02: { label: "рабочий метод", number: "02" },
    section03: { label: "контакты", number: "03" },
    langToggle: {
      label: "язык",
      en: "EN",
      ru: "RU",
    },
  },
};

export type Dict = {
  nav: {
    back: string;
    next: string;
    folio: string;
    scrollBrief: string;
    scroll: string;
    keyboardHint: string;
  };
  hero: {
    tagline: { prefix: string; body: string };
    cornerLocation: string;
  };
  section: {
    work: { title: string; subtitle: string };
    manifest: { title: string; subtitle: string };
    contact: { title: string };
  };
  manifest: {
    label: string;
    body: {
      before: string;
      faces: string;
      comma1: string;
      type: string;
      and: string;
      code: string;
      period: string;
      clarity: string;
      end: string;
    };
    data: {
      basedIn: { k: string; v: string };
      currently: { k: string; v: string };
      stack: { k: string; v: string };
      languages: { k: string; v: string };
    };
  };
  contact: {
    label: string;
    title: { a: string; b: string };
    signOff: string;
    signature: string;
  };
  footer: {
    located: string;
    city: string;
    country: string;
    colophon: string;
    colophonBody: {
      a: string;
      serif: string;
      b: string;
      sans: string;
      c: string;
      mono: string;
      d: string;
      grain: string;
      e: string;
      mesh: string;
      f: string;
    };
    signature: { copyright: string; name: string; end: string };
    version: string;
    handmade: string;
    time: string;
    ticker: string[];
  };
  case: {
    brief: string;
    problem: string;
    approach: string;
    outcome: string;
    client: string;
    year: string;
    role: string;
    stack: string;
    status: string;
    shipped: string;
    inStudio: string;
    placeholder: string;
    placeholderNote: string;
    pullSource: string;
    viewHint: string;
  };
  notFound: {
    no: string;
    title: { a: string; b: string };
    body: string;
    back: string;
  };
  section01: { label: string; number: string };
  section02: { label: string; number: string };
  section03: { label: string; number: string };
  langToggle: { label: string; en: string; ru: string };
};
