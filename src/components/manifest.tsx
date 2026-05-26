import { dict, type Lang } from "@/lib/i18n";

type Props = { lang: Lang };

export function Manifest({ lang }: Props) {
  const t = dict[lang];
  return (
    <section className="relative px-5 md:px-10 py-16 md:py-40 overflow-hidden">
      {/* Editorial watermark — gigantic outlined ampersand */}
      <div
        aria-hidden
        className="pointer-events-none absolute select-none font-display italic text-outline whitespace-nowrap leading-none"
        style={{
          right: "-4vw",
          top: "8%",
          fontSize: "clamp(20rem, 42vw, 60rem)",
          letterSpacing: "-0.06em",
          opacity: 0.55,
          mixBlendMode: "screen",
        }}
      >
        &amp;
      </div>

      {/* Faint sodium glow grounding the glyph */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          right: "-8vw",
          top: "20%",
          width: "70vw",
          height: "70vw",
          background:
            "radial-gradient(closest-side, rgba(240,200,67,0.10), transparent 70%)",
        }}
      />

      <div className="relative editorial-grid">
        <div className="col-span-12 md:col-span-2 label pt-3" data-reveal="up">
          {t.manifest.label}
        </div>
        <div
          className="col-span-12 md:col-span-9 md:col-start-3 mt-6 md:mt-0"
          data-reveal="up"
          style={{ ["--d" as never]: "120ms" }}
        >
          <p className="font-display text-[clamp(1.75rem,3.6vw,3.75rem)] leading-[1.1] tracking-[-0.015em] text-bone">
            {t.manifest.body.before}
            <em className="italic text-sodium">{t.manifest.body.faces}</em>
            {t.manifest.body.comma1}
            <em className="italic">{t.manifest.body.type}</em>
            {t.manifest.body.and}
            <em className="italic">{t.manifest.body.code}</em>
            {t.manifest.body.period}
            <em className="italic">{t.manifest.body.clarity}</em>
            {t.manifest.body.end}
          </p>

          <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6">
            <Datum k={t.manifest.data.basedIn.k} v={t.manifest.data.basedIn.v} />
            <Datum k={t.manifest.data.currently.k} v={t.manifest.data.currently.v} />
            <Datum k={t.manifest.data.stack.k} v={t.manifest.data.stack.v} />
            <Datum k={t.manifest.data.languages.k} v={t.manifest.data.languages.v} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Datum({ k, v }: { k: string; v: string }) {
  return (
    <div
      className="flex flex-col gap-2 border-t border-bone-mute/40 pt-4"
      data-reveal="up"
    >
      <span className="label">{k}</span>
      <span className="font-display italic text-bone text-lg md:text-2xl leading-tight">
        {v}
      </span>
    </div>
  );
}
