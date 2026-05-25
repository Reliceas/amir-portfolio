export function Manifest() {
  return (
    <section className="px-5 md:px-10 py-20 md:py-40">
      <div className="editorial-grid">
        <div className="col-span-12 md:col-span-2 label pt-3" data-reveal="up">
          a working method
        </div>
        <div
          className="col-span-12 md:col-span-9 md:col-start-3 mt-6 md:mt-0"
          data-reveal="up"
          style={{ ["--d" as never]: "120ms" }}
        >
          <p className="font-display text-[clamp(1.75rem,3.6vw,3.75rem)] leading-[1.1] tracking-[-0.015em] text-bone">
            I build small, sharp things at the edges of{" "}
            <em className="italic text-sodium">faces</em>,{" "}
            <em className="italic">type</em> and{" "}
            <em className="italic">code</em>. A dental clinic in Astana that
            reads like a quiet magazine. A looksmaxxing app for the
            Russian-speaking internet that runs entirely in the browser. A
            Telegram mini-app that settles a dinner bill in three taps. The
            tools change. The obsession with{" "}
            <em className="italic">clarity at small sizes</em> does not.
          </p>

          <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6">
            <Datum k="based in" v="Astana, KZ" />
            <Datum k="currently" v="open to work" />
            <Datum k="stack of choice" v="Next · TS · Tailwind" />
            <Datum k="languages" v="RU · EN · KZ" />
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
