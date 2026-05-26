import { FaceMesh } from "./face-mesh";
import { LangToggle } from "./lang-toggle";
import { dict, type Lang } from "@/lib/i18n";

type Props = { lang: Lang };

export function Hero({ lang }: Props) {
  const t = dict[lang];
  return (
    <section className="relative min-h-svh w-full overflow-hidden">
      {/* Soft bottom vignette — fades hero into the rest of the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 md:h-48 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, var(--color-ink) 100%)",
        }}
      />

      {/* Corner meta — minimal */}
      <div className="absolute top-5 left-5 md:top-8 md:left-10 z-30 label flex items-center gap-2 fade-in">
        <span className="h-1.5 w-1.5 rounded-full bg-sodium glow-sodium pulse-sodium" />
        {t.hero.cornerLocation}
      </div>
      <div
        className="absolute top-5 right-5 md:top-8 md:right-10 z-30 fade-in flex items-center gap-5"
        style={{ animationDelay: "120ms" }}
      >
        <LangToggle current={lang} />
        <span className="label">MMXXVI</span>
      </div>

      {/* Composition: name — face — name */}
      <div className="relative flex flex-col items-stretch justify-center min-h-svh pt-28 pb-24 md:pt-32 md:pb-28 px-5 md:px-10">
        <h1
          className="relative z-20 font-display leading-[0.82] tracking-[-0.04em] rise"
          style={{
            fontSize: "clamp(5rem, 19vw, 22rem)",
            animationDelay: "200ms",
          }}
        >
          <span className="block">
            Amir<span className="text-sodium">,</span>
          </span>
        </h1>

        <div
          className="relative -my-[6vh] md:-my-[8vh] z-10 flex justify-center fade-in"
          style={{ animationDelay: "450ms" }}
        >
          <div className="w-[min(62vw,58vh)]">
            <FaceMesh />
          </div>
        </div>

        <h1
          className="relative z-20 font-display italic leading-[0.82] tracking-[-0.02em] text-right rise"
          style={{
            fontSize: "clamp(5rem, 19vw, 22rem)",
            animationDelay: "320ms",
          }}
        >
          Mauaia<span className="not-italic text-sodium">.</span>
        </h1>
      </div>

      {/* Bottom — single tagline, centered weight */}
      <div
        className="absolute bottom-6 left-5 right-5 md:bottom-10 md:left-10 md:right-10 z-30 flex items-end justify-between gap-6 fade-in"
        style={{ animationDelay: "700ms" }}
      >
        <p className="text-[13px] md:text-sm leading-snug text-bone-dim max-w-[20rem] md:max-w-sm">
          <span className="font-display italic text-bone">
            {t.hero.tagline.prefix}
          </span>
          {t.hero.tagline.body}
        </p>

        {/* Scroll indicator — vertical hairline with travelling dot */}
        <div className="flex flex-col items-center gap-2 select-none">
          <span className="label text-bone-mute">{t.nav.scroll}</span>
          <span
            aria-hidden
            className="relative block w-px h-10 bg-bone-mute/40 overflow-hidden"
          >
            <span className="absolute top-0 left-1/2 -translate-x-1/2 block w-[3px] h-[3px] rounded-full bg-sodium scroll-dot" />
          </span>
        </div>
      </div>
    </section>
  );
}
