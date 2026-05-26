/**
 * SectionPunctuation — a tiny editorial pause between major sections.
 * Three dots + thin lines, like book punctuation. Subtle, no animation.
 */
export function SectionPunctuation() {
  return (
    <div
      aria-hidden
      className="flex items-center justify-center gap-2.5 py-12 md:py-16 select-none"
    >
      <span className="block h-px w-10 md:w-14 bg-bone-mute/40" />
      <span className="block h-1 w-1 rounded-full bg-bone-mute/60" />
      <span className="block h-1.5 w-1.5 rounded-full bg-sodium/70" />
      <span className="block h-1 w-1 rounded-full bg-bone-mute/60" />
      <span className="block h-px w-10 md:w-14 bg-bone-mute/40" />
    </div>
  );
}
