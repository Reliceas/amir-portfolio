import { dict, type Lang } from "@/lib/i18n";

const channels = [
  {
    label: "email",
    value: "amirmauaia@gmail.com",
    href: "mailto:amirmauaia@gmail.com",
  },
  {
    label: "telegram",
    value: "@baldkikchmochi",
    href: "https://t.me/baldkikchmochi",
  },
  {
    label: "github",
    value: "github.com/reliceas",
    href: "https://github.com/reliceas",
  },
];

type Props = { lang: Lang };

export function Contact({ lang }: Props) {
  const t = dict[lang];
  return (
    <section className="px-5 md:px-10 py-20 md:py-40 relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(50% 60% at 70% 50%, rgba(240,200,67,0.06), transparent 70%)",
        }}
      />
      <div className="relative editorial-grid">
        <div
          className="col-span-12 md:col-span-3 label pt-3"
          data-reveal="up"
        >
          {t.contact.label}
        </div>
        <div
          className="col-span-12 md:col-span-8 md:col-start-4 mt-6 md:mt-0"
          data-reveal="up"
          style={{ ["--d" as never]: "120ms" }}
        >
          <h3 className="font-display text-[clamp(3rem,11vw,11rem)] leading-[0.86] tracking-[-0.03em]">
            <span className="block">{t.contact.title.a}</span>
            <span className="block italic">
              {t.contact.title.b}
              <span className="not-italic text-sodium">.</span>
            </span>
          </h3>

          <ul className="mt-14 md:mt-20 divide-y divide-bone-mute/30 border-t border-bone-mute/30">
            {channels.map((c, i) => (
              <li
                key={c.label}
                data-reveal="up"
                style={{ ["--d" as never]: `${i * 90}ms` }}
              >
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    c.href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="group relative flex items-baseline justify-between gap-6 py-5 md:py-8 overflow-hidden"
                >
                  {/* sliding fill */}
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 right-0 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[700ms] ease-[var(--ease-out-soft)] bg-sodium/[0.04]"
                  />
                  <span className="relative label group-hover:text-sodium transition-colors">
                    {c.label}
                  </span>
                  <span className="relative font-display italic text-xl md:text-3xl tracking-tight group-hover:text-sodium transition-colors">
                    {c.value}
                  </span>
                  <span className="relative font-mono text-xs text-bone-mute group-hover:text-sodium transition-colors translate-x-0 group-hover:translate-x-1 transition-transform duration-500">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* Hand-signed sign-off — closes the letter */}
          <div
            className="mt-14 md:mt-24 flex flex-col items-end gap-2 md:gap-3 pr-2 md:pr-6"
            data-reveal="up"
            style={{ ["--d" as never]: "360ms" }}
          >
            <span className="font-display italic text-bone-dim text-base md:text-lg leading-none">
              {t.contact.signOff}
            </span>
            <span
              className="font-display italic text-bone leading-none"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
                textShadow: "0 0 24px rgba(240,200,67,0.08)",
              }}
            >
              {t.contact.signature.slice(0, -1)}
              <span className="text-sodium not-italic">
                {t.contact.signature.slice(-1)}
              </span>
            </span>
            <span className="block h-px w-40 bg-bone-mute mt-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
