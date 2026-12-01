"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

/**
 * A technical term or reference shown bold + underlined. Clicking it opens a
 * small card with a short explanation. Uses the native Popover API, so the
 * card lives in the top layer (never clipped by cards or transforms) and
 * closes on outside click or Esc. Position is computed next to the term and
 * clamped to the viewport.
 */
export function Term({ children, title, body, href, labels }: { children: ReactNode; title: string; body: string; href?: string; labels: { close: string; more: string } }) {
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const p = pop.current;
    const b = btn.current;
    if (!p || !b) return;

    const place = () => {
      const r = b.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const w = p.offsetWidth;
      const h = p.offsetHeight;
      const left = Math.min(Math.max(r.left + r.width / 2 - w / 2, 12), vw - w - 12);
      let top = r.bottom + 8;
      if (top + h > vh - 12 && r.top - h - 8 > 12) top = r.top - h - 8;
      p.style.left = `${left}px`;
      p.style.top = `${top}px`;
      p.style.opacity = "1";
    };

    const onToggle = (e: Event) => {
      const open = (e as ToggleEvent).newState === "open";
      b.setAttribute("aria-expanded", String(open));
      if (open) {
        place();
        window.addEventListener("scroll", place, { passive: true });
        window.addEventListener("resize", place);
      } else {
        p.style.opacity = "0";
        window.removeEventListener("scroll", place);
        window.removeEventListener("resize", place);
      }
    };

    p.addEventListener("toggle", onToggle);
    return () => {
      p.removeEventListener("toggle", onToggle);
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <>
      <button
        ref={btn}
        type="button"
        popoverTarget={id}
        aria-expanded="false"
        className="relative z-10 inline cursor-help font-semibold underline decoration-[1.5px] underline-offset-[3px] [text-decoration-color:color-mix(in_oklab,currentColor_45%,transparent)] transition-[text-decoration-color] hover:[text-decoration-color:currentColor] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
      >
        {children}
      </button>
      <span
        ref={pop}
        id={id}
        popover="auto"
        role="dialog"
        aria-label={title}
        style={{ opacity: 0 }}
        className="fixed inset-auto m-0 w-[min(340px,calc(100vw-24px))] rounded-2xl border border-ink-600 bg-white p-4 text-left font-sans text-[14px] font-normal normal-case leading-relaxed tracking-normal text-fog-300 shadow-[0_24px_60px_-20px_rgba(5,10,60,0.45)] transition-opacity duration-150"
      >
        <span className="flex items-start justify-between gap-3">
          <span className="block text-[15px] font-semibold tracking-tight text-fog-50">{title}</span>
          <button
            type="button"
            popoverTarget={id}
            popoverTargetAction="hide"
            aria-label={labels.close}
            className="-mr-1 -mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full text-fog-400 hover:bg-ink-850 hover:text-fog-50"
          >
            ×
          </button>
        </span>
        <span className="mt-1.5 block">{body}</span>
        {href && (
          <a href={href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-mono text-[11.5px] text-signal hover:underline">
            {labels.more} ↗
          </a>
        )}
      </span>
    </>
  );
}
