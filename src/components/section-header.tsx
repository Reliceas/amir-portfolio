type Props = {
  no: string;
  title: string;
  subtitle?: string;
};

export function SectionHeader({ no, title, subtitle }: Props) {
  return (
    <header className="editorial-grid pt-24 pb-12 md:pt-40 md:pb-20 px-5 md:px-10">
      <div
        className="col-span-12 md:col-span-2 label flex items-start gap-2 pt-2"
        data-reveal="up"
      >
        <span className="block h-1.5 w-1.5 rounded-full bg-sodium glow-sodium translate-y-[3px]" />
        <span>§ {no}</span>
      </div>
      <div
        className="col-span-12 md:col-span-9 md:col-start-3 mt-4 md:mt-0"
        data-reveal="up"
        style={{ ["--d" as never]: "120ms" }}
      >
        <h2 className="font-display text-[clamp(2.25rem,6.5vw,6rem)] leading-[0.92] tracking-[-0.02em]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-5 md:mt-7 text-bone-dim text-base md:text-lg max-w-prose">
            {subtitle}
          </p>
        )}
      </div>
    </header>
  );
}
