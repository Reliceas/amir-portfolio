import Link from "next/link";
import { dict } from "@/lib/i18n";
import { getServerLang } from "@/lib/i18n-server";

export default async function NotFound() {
  const lang = await getServerLang();
  const t = dict[lang];
  return (
    <main className="flex-1 flex items-center justify-center px-5 md:px-10 py-20 md:py-32 relative overflow-hidden">
      {/* Sodium aura */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 50%, rgba(240,200,67,0.08), transparent 70%)",
        }}
      />

      <div className="relative editorial-grid w-full max-w-6xl">
        <div className="col-span-12 md:col-span-2 label pt-3" data-reveal="up">
          {t.notFound.no}
        </div>
        <div
          className="col-span-12 md:col-span-9 md:col-start-3 mt-6 md:mt-0"
          data-reveal="up"
          style={{ ["--d" as never]: "120ms" }}
        >
          <h1
            className="font-display leading-[0.86] tracking-[-0.035em]"
            style={{ fontSize: "clamp(3.5rem, 13vw, 13rem)" }}
          >
            <span className="block">
              {t.notFound.title.a}
              <span className="text-sodium">,</span>
            </span>
            <span className="block italic">
              {t.notFound.title.b}
              <span className="not-italic text-sodium">.</span>
            </span>
          </h1>

          <p className="mt-10 md:mt-14 font-display italic text-bone-dim text-xl md:text-3xl max-w-2xl leading-snug">
            {t.notFound.body}
          </p>

          <Link
            href="/"
            className="group inline-flex items-center gap-3 mt-12 md:mt-16 font-mono text-sm uppercase tracking-[0.18em] text-bone hover:text-sodium transition-colors"
          >
            <span className="block h-px w-10 bg-bone-mute group-hover:bg-sodium transition-colors" />
            {t.notFound.back}
          </Link>
        </div>
      </div>
    </main>
  );
}
