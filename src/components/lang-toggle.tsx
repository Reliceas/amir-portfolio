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
      className="inline-flex items-center font-mono text-[10px] tracking-[0.24em] uppercase select-none border border-bone-mute/30 rounded-sm overflow-hidden"
      role="group"
      aria-label="Language"
    >
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={current === l}
          className={
            current === l
              ? "px-2 py-1 bg-bone text-ink"
              : "px-2 py-1 text-bone-mute hover:text-bone transition-colors cursor-pointer"
          }
        >
          {l}
        </button>
      ))}
    </div>
  );
}
