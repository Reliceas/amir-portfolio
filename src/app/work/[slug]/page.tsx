import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  projects,
  getProject,
  getNextProject,
  getPrevProject,
} from "@/lib/projects";
import { CurtainReveal } from "@/components/curtain-reveal";
import { KeyboardNav } from "@/components/keyboard-nav";
import { LangToggle } from "@/components/lang-toggle";
import { dict } from "@/lib/i18n";
import { getServerLang } from "@/lib/i18n-server";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getServerLang();
  const project = getProject(slug, lang);
  if (!project) return {};
  return {
    title: project.title,
    description: project.subtitle,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lang = await getServerLang();
  const project = getProject(slug, lang);
  if (!project) notFound();
  const next = getNextProject(slug, lang);
  const prev = getPrevProject(slug, lang);
  const t = dict[lang];

  /* Split title for typographic cover — handles multi-word names well */
  const parts = project.title.split(" ");
  const head = parts.length > 1 ? parts.slice(0, -1).join(" ") : parts[0];
  const tail = parts.length > 1 ? parts[parts.length - 1] : "";

  return (
    <article className="flex-1">
      <CurtainReveal />
      <KeyboardNav
        prevHref={`/work/${prev.slug}`}
        nextHref={`/work/${next.slug}`}
      />

      {/* Editorial margin running header — book-spine label */}
      <div
        aria-hidden
        className="hidden md:block fixed left-3 top-1/2 z-30 pointer-events-none origin-left select-none"
        style={{
          transform: "rotate(-90deg) translate(-50%, 0)",
          transformOrigin: "left center",
        }}
      >
        <div className="font-mono uppercase tracking-[0.3em] text-[10px] text-bone-mute whitespace-nowrap">
          Amir Mauaia &nbsp;·&nbsp; № {project.no} &nbsp;·&nbsp;{" "}
          {project.title}
        </div>
      </div>

      {/* ── COVER — typographic spread ─────────────────────────────── */}
      <section className="relative min-h-svh flex flex-col px-5 md:px-10 pt-8 md:pt-12 pb-12 md:pb-16 overflow-hidden">
        {/* Top meta */}
        <div className="flex items-start justify-between gap-4 fade-in">
          <Link
            href="/"
            className="label inline-flex items-center gap-2 hover:text-sodium transition-colors group"
          >
            <span className="font-mono">←</span>{" "}
            <span className="link-underline">{t.nav.back}</span>
          </Link>
          <div className="flex items-start gap-5">
            <LangToggle current={lang} />
            <div className="text-right label">
              № {project.no} · {t.nav.folio}
              <br />
              <span className="text-bone-mute">{project.year}</span>
            </div>
          </div>
        </div>

        {/* Title block — fills the rest */}
        <div className="flex-1 relative flex flex-col justify-end">
          {/* Sodium aura behind */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(50% 60% at 50% 60%, rgba(240,200,67,0.10), transparent 70%)",
            }}
          />

          <div className="relative">
            <div
              className="label mb-6 md:mb-10 fade-in"
              style={{ animationDelay: "120ms" }}
            >
              {project.scope}
            </div>
            <h1
              className="font-display leading-[0.84] tracking-[-0.035em] rise"
              style={{
                fontSize: "clamp(4rem, 18vw, 22rem)",
                animationDelay: "240ms",
              }}
            >
              <span className="block">
                {head}
                {tail && <span className="text-sodium">,</span>}
              </span>
              {tail && (
                <span className="block italic text-right pr-2 -mt-[0.06em]">
                  {tail}
                  <span className="not-italic text-sodium">.</span>
                </span>
              )}
            </h1>

            <p
              className="mt-10 md:mt-14 font-display italic text-bone-dim text-xl md:text-3xl max-w-3xl leading-snug fade-in"
              style={{ animationDelay: "520ms" }}
            >
              {project.subtitle}.
            </p>
          </div>
        </div>

        {/* Bottom marginalia */}
        <div
          className="flex items-end justify-between gap-4 mt-8 md:mt-12 fade-in"
          style={{ animationDelay: "720ms" }}
        >
          <div className="label flex items-center gap-3">
            <span className="block h-1.5 w-1.5 rounded-full bg-sodium glow-sodium" />
            {t.nav.scrollBrief}
          </div>
          <div className="label text-right">{project.role}</div>
        </div>
      </section>

      {/* ── META STRIP ─────────────────────────────────────────────── */}
      <section className="px-5 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-8 gap-x-6 md:gap-x-10 border-t border-b border-bone-mute/30 py-8 md:py-12">
          <Meta k={t.case.client} v={project.client} />
          <Meta k={t.case.year} v={project.year} />
          <Meta k={t.case.role} v={project.role} />
          <Meta k={t.case.stack} v={project.stack} />
          <Meta
            k={t.case.status}
            v={project.url ? t.case.shipped : t.case.inStudio}
          />
        </div>
      </section>

      {/* ── PLATE — elegant placeholder visual ──────────────────────── */}
      <section className="px-5 md:px-10 pt-16 md:pt-28 pb-8 md:pb-12">
        <ProjectPlate
          swatch={project.swatch}
          swatchInk={project.swatchInk}
          no={project.no}
          title={project.title}
          subtitle={project.subtitle}
          plateLabel={t.case.placeholder}
          plateNote={t.case.placeholderNote}
        />
      </section>

      {/* ── BRIEF — drop cap, magazine-feel ─────────────────────────── */}
      <section className="px-5 md:px-10 py-24 md:py-44">
        <div className="editorial-grid">
          <div className="col-span-12 md:col-span-2 label pt-3" data-reveal="up">
            01 · {t.case.brief}
          </div>
          <div
            className="col-span-12 md:col-span-9 md:col-start-3 mt-6 md:mt-0"
            data-reveal="up"
            style={{ ["--d" as never]: "120ms" }}
          >
            <p className="font-display text-[clamp(1.6rem,3vw,3.25rem)] leading-[1.12] tracking-[-0.015em] drop-cap">
              {project.brief}
            </p>
          </div>
        </div>
      </section>

      <RuleDivider align="right" />

      {/* ── PROBLEM — tighter, body text ────────────────────────────── */}
      <section className="px-5 md:px-10 py-16 md:py-28 bg-[#11111a]">
        <div className="editorial-grid">
          <div className="col-span-12 md:col-span-2 label pt-3" data-reveal="up">
            02 · {t.case.problem}
          </div>
          <div
            className="col-span-12 md:col-span-8 md:col-start-4 mt-4 md:mt-0"
            data-reveal="up"
            style={{ ["--d" as never]: "120ms" }}
          >
            <p className="text-bone text-lg md:text-2xl leading-[1.45] max-w-2xl">
              {project.problem}
            </p>
          </div>
        </div>
      </section>

      {/* ── PULL QUOTE — editorial breath between sections ──────────── */}
      <section className="relative px-5 md:px-10 py-24 md:py-40 overflow-hidden">
        <div
          aria-hidden
          className="absolute pointer-events-none inset-0"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 50%, rgba(240,200,67,0.07), transparent 70%)",
          }}
        />
        <div className="relative editorial-grid">
          <div
            className="col-span-12 md:col-span-10 md:col-start-2"
            data-reveal="up"
          >
            <div className="flex items-start gap-4 md:gap-8">
              <span
                aria-hidden
                className="font-display text-sodium leading-none select-none"
                style={{ fontSize: "clamp(4rem, 9vw, 9rem)" }}
              >
                “
              </span>
              <blockquote
                className="font-display italic text-bone leading-[1.05] tracking-[-0.015em] flex-1 pt-2 md:pt-4"
                style={{ fontSize: "clamp(2rem, 5.4vw, 5.5rem)" }}
              >
                {project.pull}
              </blockquote>
            </div>
            <div className="mt-8 md:mt-12 flex items-center gap-3 label text-bone-mute pl-1">
              <span className="block h-px w-12 bg-bone-mute" />
              {t.case.pullSource}
            </div>
          </div>
        </div>
      </section>

      <RuleDivider align="left" />

      {/* ── APPROACH — numbered, generous ───────────────────────────── */}
      <section className="px-5 md:px-10 py-24 md:py-40">
        <div className="editorial-grid">
          <div className="col-span-12 md:col-span-2 label pt-3" data-reveal="up">
            03 · {t.case.approach}
          </div>
          <ol className="col-span-12 md:col-span-9 md:col-start-3 mt-6 md:mt-0 space-y-10 md:space-y-14">
            {project.approach.map((step, i) => (
              <li
                key={i}
                className="grid grid-cols-12 gap-x-6 md:gap-x-10 items-start"
                data-reveal="up"
                style={{ ["--d" as never]: `${i * 120}ms` }}
              >
                <span className="col-span-2 md:col-span-1 font-mono text-bone-mute text-sm pt-2">
                  0{i + 1}
                </span>
                <p className="col-span-10 md:col-span-11 text-bone text-xl md:text-3xl font-display leading-[1.15] tracking-[-0.01em]">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <RuleDivider align="full" />

      {/* ── OUTCOME — large numerics ────────────────────────────────── */}
      <section className="px-5 md:px-10 py-24 md:py-40">
        <div className="editorial-grid">
          <div className="col-span-12 md:col-span-2 label pt-3" data-reveal="up">
            04 · {t.case.outcome}
          </div>
          <div className="col-span-12 md:col-span-9 md:col-start-3 mt-6 md:mt-0">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
              {project.outcome.map((o, i) => (
                <div
                  key={o.label}
                  className="border-t border-bone-mute/40 pt-4"
                  data-reveal="up"
                  style={{ ["--d" as never]: `${i * 110}ms` }}
                >
                  <div className="label">{o.label}</div>
                  <div className="font-display text-3xl md:text-5xl mt-3 leading-[0.95] tracking-[-0.02em]">
                    {o.value}
                  </div>
                </div>
              ))}
            </div>

            {project.references && project.references.length > 0 && (
              <div className="mt-16 md:mt-24 flex flex-wrap gap-x-10 gap-y-4">
                {project.references.map((r) => (
                  <a
                    key={r.href}
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-baseline gap-3"
                  >
                    <span className="label group-hover:text-sodium transition-colors">
                      {r.label}
                    </span>
                    <span className="font-display italic text-2xl md:text-3xl group-hover:text-sodium transition-colors underline decoration-bone-mute/40 underline-offset-[0.18em] group-hover:decoration-sodium">
                      {r.href.replace(/^https?:\/\//, "")}
                    </span>
                    <span className="font-mono text-bone-mute group-hover:text-sodium transition-colors">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── NEXT — full-bleed marquee link ──────────────────────────── */}
      <section className="px-5 md:px-10 py-24 md:py-40 border-t border-bone-mute/30 relative overflow-hidden">
        <Link href={`/work/${next.slug}`} className="group block relative">
          <div className="editorial-grid items-end gap-y-6">
            <div className="col-span-12 md:col-span-3 label">
              {t.nav.next} · № {next.no}
            </div>
            <h2
              className="col-span-12 md:col-span-9 font-display leading-[0.85] tracking-[-0.035em] transition-[color,letter-spacing] duration-500 group-hover:text-sodium"
              style={{ fontSize: "clamp(3rem, 14vw, 14rem)" }}
            >
              {next.title}{" "}
              <span className="inline-block transition-transform duration-500 group-hover:translate-x-3">
                →
              </span>
            </h2>
          </div>
          <div className="mt-6 relative h-px overflow-hidden">
            <span className="absolute inset-y-0 left-0 right-0 bg-bone-mute/30" />
            <span className="absolute inset-y-0 left-0 w-0 bg-sodium transition-[width] duration-[900ms] ease-[var(--ease-out-soft)] group-hover:w-full" />
          </div>
        </Link>

        {/* Keyboard hint */}
        <div className="mt-12 flex items-center gap-3 label text-bone-mute">
          <KeyHint>←</KeyHint>
          <KeyHint>→</KeyHint>
          <span>{t.nav.keyboardHint}</span>
        </div>
      </section>
    </article>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="label">{k}</div>
      <div className="mt-2 font-display italic text-lg md:text-2xl text-bone leading-tight">
        {v}
      </div>
    </div>
  );
}

function RuleDivider({ align }: { align: "left" | "right" | "full" }) {
  const widths: Record<typeof align, string> = {
    left: "w-1/3 md:w-1/4",
    right: "w-1/3 md:w-1/4 ml-auto",
    full: "w-full",
  };
  return (
    <div className="relative px-5 md:px-10">
      <div
        className={`relative h-px ${widths[align]} bg-bone-mute/40`}
        data-reveal="scaleX"
      >
        <span
          aria-hidden
          className="absolute -top-[2px] left-1/2 -translate-x-1/2 block h-[5px] w-[5px] rounded-full bg-sodium/80"
        />
      </div>
    </div>
  );
}

function KeyHint({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] inline-flex items-center justify-center min-w-[1.75rem] h-7 px-2 border border-bone-mute/40 rounded-sm text-bone">
      {children}
    </span>
  );
}

function ProjectPlate({
  swatch,
  swatchInk,
  no,
  title,
  subtitle,
  plateLabel,
  plateNote,
}: {
  swatch: string;
  swatchInk?: string;
  no: string;
  title: string;
  subtitle: string;
  plateLabel: string;
  plateNote: string;
}) {
  const ink = swatchInk ?? "text-bone";
  return (
    <div
      className={`relative w-full overflow-hidden ${swatch} aspect-[16/9] md:aspect-[21/9]`}
      style={{ borderRadius: "2px" }}
      data-reveal="up"
    >
      {/* corner markers */}
      <span className="absolute top-4 left-4 w-3 h-3 border-t border-l border-current opacity-40" />
      <span className="absolute top-4 right-4 w-3 h-3 border-t border-r border-current opacity-40" />
      <span className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-current opacity-40" />
      <span className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-current opacity-40" />

      <div
        className={`absolute inset-0 p-8 md:p-14 flex flex-col justify-between ${ink}`}
      >
        <div className="flex items-start justify-between">
          <span className="font-mono uppercase tracking-[0.18em] text-[11px] opacity-80">
            plate № {no}
          </span>
          <span className="font-mono uppercase tracking-[0.18em] text-[11px] opacity-80 text-right max-w-[18ch]">
            {plateLabel}
          </span>
        </div>

        <div className="flex items-end justify-between gap-8">
          <div
            className="font-display italic leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "clamp(2rem, 7vw, 6rem)" }}
          >
            {title}
            <span className="not-italic">.</span>
          </div>
          <div className="hidden md:block max-w-xs font-display italic text-base leading-snug opacity-80 text-right">
            “{subtitle}.”
            <div className="mt-3 font-mono uppercase tracking-[0.18em] text-[10px] not-italic opacity-70">
              — {plateNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
