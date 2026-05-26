"use client";

import { useEffect, useState } from "react";
import { dict, type Lang } from "@/lib/i18n";

type Props = { lang: Lang };

export function Footer({ lang }: Props) {
  const t = dict[lang];
  return (
    <footer className="relative border-t border-bone-mute/30">
      {/* Marquee strip — calm, monochrome */}
      <div className="relative overflow-hidden border-b border-bone-mute/30 bg-[#0b0b0d]">
        <div className="flex whitespace-nowrap animate-marquee will-change-transform py-4 md:py-5 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          {Array.from({ length: 4 }).map((_, dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-10 pr-10">
              {t.footer.ticker.map((phrase, i) => (
                <span key={`${dup}-${i}`} className="flex items-center gap-10">
                  <span className="font-display italic tracking-tight text-bone-dim text-xl md:text-2xl">
                    {phrase}
                  </span>
                  <span className="text-sodium font-mono text-sm select-none">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Colophon grid */}
      <div className="px-5 md:px-10 pt-12 pb-10 md:pt-20 md:pb-14">
        <div className="editorial-grid items-start gap-y-12">
          {/* Location + live clock */}
          <div className="col-span-12 md:col-span-3 space-y-4">
            <div className="label">{t.footer.located}</div>
            <div>
              <div className="font-display text-4xl md:text-5xl leading-none">
                {t.footer.city}
                <span className="text-sodium">,</span>
              </div>
              <div className="font-display italic text-bone-dim text-2xl md:text-3xl mt-1">
                {t.footer.country}
              </div>
            </div>
            <LocalClock label={t.footer.time} />
          </div>

          {/* Colophon */}
          <div className="col-span-12 md:col-span-5 md:col-start-5 space-y-4">
            <div className="label">{t.footer.colophon}</div>
            <p className="text-bone-dim text-sm md:text-base leading-relaxed max-w-md">
              {t.footer.colophonBody.a}
              <span className="font-display italic text-bone">
                {t.footer.colophonBody.serif}
              </span>
              {t.footer.colophonBody.b}
              <span className="text-bone">{t.footer.colophonBody.sans}</span>
              {t.footer.colophonBody.c}
              <span className="text-bone">{t.footer.colophonBody.mono}</span>
              {t.footer.colophonBody.d}
              <span className="font-mono text-bone">
                {t.footer.colophonBody.grain}
              </span>
              {t.footer.colophonBody.e}
              <span className="font-mono text-bone">
                {t.footer.colophonBody.mesh}
              </span>
              {t.footer.colophonBody.f}
            </p>
          </div>

          {/* Signature */}
          <div className="col-span-12 md:col-span-3 md:col-start-10 md:text-right space-y-4">
            <div className="label">{t.footer.signature.copyright}</div>
            <div className="font-display text-2xl md:text-3xl leading-tight">
              {t.footer.signature.name}
            </div>
            <div className="label text-bone-mute pt-6">
              {t.footer.signature.end}
            </div>
          </div>
        </div>
      </div>

      {/* Edge meta */}
      <div className="px-5 md:px-10 pb-6 flex flex-wrap items-end justify-between gap-3 label text-bone-mute">
        <span>{t.footer.version}</span>
        <span>{t.footer.handmade}</span>
      </div>
    </footer>
  );
}

const ASTANA_TIME_FMT = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Almaty",
});

function LocalClock({ label }: { label: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(ASTANA_TIME_FMT.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="label flex items-center gap-2 pt-4">
      <span className="block h-1.5 w-1.5 rounded-full bg-sodium glow-sodium pulse-sodium" />
      <span suppressHydrationWarning>
        {label} · {time ?? "––:––"} GMT+5
      </span>
    </div>
  );
}
