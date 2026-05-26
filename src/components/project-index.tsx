import Link from "next/link";
import { getProjects, type Project } from "@/lib/projects";
import { dict, type Lang } from "@/lib/i18n";

type Props = { lang: Lang };

export function ProjectIndex({ lang }: Props) {
  const [P1, P2, P3, P4] = getProjects(lang);
  const t = dict[lang];
  return (
    <section className="relative">
      <EntryChampion project={P1} t={t} />
      <EntryDuet project={P2} t={t} />
      <EntryIntermezzo project={P3} t={t} />
      <EntryFinale project={P4} t={t} />
    </section>
  );
}

type EntryProps = { project: Project; t: (typeof dict)["en"] };

/* ── Entry 01 — Champion / full editorial spread ───────────────────────── */
function EntryChampion({ project, t }: EntryProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-reveal="up"
      className="group relative block px-5 md:px-10 pt-16 md:pt-36 pb-14 md:pb-24 border-b border-bone-mute/30"
    >
      <ViewBadge label={t.case.viewHint} />

      <div className="editorial-grid items-end gap-y-8">
        <div className="col-span-12 md:col-span-2 label">
          № {project.no}
        </div>

        <div className="col-span-12 md:col-span-7 md:col-start-3">
          <h3
            className="font-display leading-[0.86] tracking-[-0.035em] transition-colors duration-500 group-hover:text-sodium"
            style={{ fontSize: "clamp(3rem, 11vw, 11rem)" }}
          >
            <span className="block">Atlantis</span>
            <span className="block italic">Dent.</span>
          </h3>
          <p className="mt-6 md:mt-10 font-display italic text-bone-dim text-xl md:text-2xl max-w-2xl">
            {project.subtitle}.
          </p>
        </div>

        <div className="col-span-12 md:col-span-3 md:col-start-10 grid grid-cols-2 md:grid-cols-1 gap-y-5 gap-x-4 md:text-right">
          <Stat k={t.case.year} v={project.year} />
          <Stat k={t.case.role} v={project.role} />
          <Stat k={t.case.stack} v={project.stack} />
        </div>
      </div>

      <ProgressRule />
    </Link>
  );
}

/* ── Entry 02 — Duet / asymmetric two-column with swatch ───────────────── */
function EntryDuet({ project, t }: EntryProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-reveal="up"
      className="group relative block px-5 md:px-10 pt-16 md:pt-32 pb-14 md:pb-24 border-b border-bone-mute/30"
    >
      <ViewBadge label={t.case.viewHint} />
      <div className="editorial-grid items-stretch gap-y-8">
        <div className="col-span-12 md:col-span-5 relative">
          <div
            className={`relative aspect-[5/6] w-full overflow-hidden ${project.swatch} transition-transform duration-[1100ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.02]`}
            style={{ borderRadius: "2px" }}
          >
            <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between">
              <span
                className={`label ${project.swatchInk ?? "text-bone"} opacity-80`}
              >
                № {project.no}
              </span>
              <div
                className={`font-display ${project.swatchInk ?? "text-bone"} text-[clamp(3rem,7vw,6rem)] leading-[0.85] tracking-tight`}
              >
                {project.no}
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-6 md:col-start-7 flex flex-col justify-between gap-10">
          <div className="label">№ {project.no}</div>

          <h3
            className="font-display leading-[0.88] tracking-[-0.03em] transition-colors duration-500 group-hover:text-sodium"
            style={{ fontSize: "clamp(2.75rem, 8vw, 8rem)" }}
          >
            <span className="block">Fix Your</span>
            <span className="block italic">Face.</span>
          </h3>

          <div className="space-y-5">
            <p className="font-display italic text-bone-dim text-lg md:text-xl max-w-lg">
              {project.subtitle}.
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-bone-mute/40">
              <Stat k={t.case.year} v={project.year} />
              <Stat k={t.case.role} v={project.role} />
              <Stat k={t.case.stack} v={project.stack} />
              <Stat k={t.case.status} v={t.case.shipped} />
            </div>
          </div>
        </div>
      </div>

      <ProgressRule />
    </Link>
  );
}

/* ── Entry 03 — Intermezzo / quiet italic footnote ─────────────────────── */
function EntryIntermezzo({ project, t }: EntryProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-reveal="up"
      className="group relative block px-5 md:px-10 py-16 md:py-32 border-b border-bone-mute/30 bg-[#13131a]"
    >
      <ViewBadge label={t.case.viewHint} />
      <div className="editorial-grid items-baseline gap-y-6">
        <div className="col-span-12 md:col-span-3 label">
          № {project.no}
        </div>

        <div className="col-span-12 md:col-span-6 md:col-start-4">
          <h3
            className="font-display italic leading-[0.92] tracking-[-0.02em] transition-colors duration-500 group-hover:text-sodium"
            style={{ fontSize: "clamp(2.25rem, 5.4vw, 5rem)" }}
          >
            Split<span className="not-italic">M</span>ate
            <span className="not-italic text-sodium">.</span>
          </h3>
          <p className="mt-4 md:mt-6 text-bone-dim text-base md:text-lg max-w-prose">
            {project.subtitle}.
          </p>
        </div>

        <div className="col-span-12 md:col-span-3 grid grid-cols-2 md:grid-cols-1 gap-y-4 md:text-right pt-4 md:pt-0 border-t md:border-0 border-bone-mute/40">
          <Stat k={t.case.role} v={project.role} />
          <Stat k={t.case.stack} v="Telegram WebApp" />
        </div>
      </div>

      <ProgressRule />
    </Link>
  );
}

/* ── Entry 04 — Finale / outlined finale with sodium aura ──────────────── */
function EntryFinale({ project, t }: EntryProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-reveal="up"
      className="group relative block px-5 md:px-10 pt-20 md:pt-40 pb-20 md:pb-40 overflow-hidden"
    >
      <ViewBadge label={t.case.viewHint} />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-50 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(60% 80% at 70% 60%, rgba(240,200,67,0.14), transparent 65%)",
        }}
      />
      <div className="relative editorial-grid items-end gap-y-8">
        <div className="col-span-12 md:col-span-3 space-y-6">
          <div className="label">№ {project.no}</div>
          <p className="font-display italic text-bone-dim text-lg md:text-xl max-w-xs leading-snug">
            {project.subtitle}.
          </p>
          <div className="grid grid-cols-2 gap-y-4 gap-x-4">
            <Stat k={t.case.year} v={project.year} />
            <Stat k={t.case.role} v={project.role} />
            <Stat k={t.case.stack} v={project.stack} />
          </div>
        </div>

        <div className="col-span-12 md:col-span-9">
          <h3
            className="font-display leading-[0.84] tracking-[-0.035em] text-right transition-[color] duration-500"
            style={{ fontSize: "clamp(4rem, 16vw, 16rem)" }}
          >
            <span className="block text-outline transition-[color] duration-500">
              Amir
            </span>
            <span className="block italic group-hover:text-sodium transition-colors duration-500">
              Face<span className="not-italic text-sodium">Lab.</span>
            </span>
          </h3>
        </div>
      </div>

      <ProgressRule />
    </Link>
  );
}

/* ── shared pieces ─────────────────────────────────────────────────────── */

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="label">{k}</div>
      <div className="mt-1.5 font-display italic text-bone text-base md:text-lg leading-tight">
        {v}
      </div>
    </div>
  );
}

function ProgressRule() {
  return (
    <div className="relative mt-10 md:mt-14 h-px overflow-hidden">
      <span className="absolute inset-y-0 left-0 right-0 bg-bone-mute/30" />
      <span className="absolute inset-y-0 left-0 w-0 bg-sodium transition-[width] duration-[900ms] ease-[var(--ease-out-soft)] group-hover:w-full" />
    </div>
  );
}

/**
 * Small "view" badge in the top-right corner of a project entry —
 * fades and slides in on hover. Quiet on idle, decisive on hover.
 */
function ViewBadge({ label }: { label: string }) {
  return (
    <span
      aria-hidden
      className="absolute top-5 right-5 md:top-8 md:right-10 z-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-bone-mute opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-[var(--ease-out-soft)] group-hover:text-sodium"
    >
      {label}
      <span aria-hidden>↗</span>
    </span>
  );
}
