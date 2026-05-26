"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LANG_COOKIE, LANGS, type Lang } from "@/lib/i18n";

type Props = { current: Lang };

export function LangToggle({ current }: Props) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  const setLang = (next: Lang) => {
    if (next === current) return;
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    startTransition(() => router.refresh());
  };

  return (
    <div
      className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase select-none"
      role="group"
      aria-label="Language"
    >
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="text-bone-mute mx-1.5">·</span>}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={current === l}
            className={
              current === l
                ? "text-sodium"
                : "text-bone-mute hover:text-bone transition-colors cursor-pointer"
            }
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
