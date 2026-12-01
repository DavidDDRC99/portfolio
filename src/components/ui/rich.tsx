import type { ReactNode } from "react";
import { Term } from "@/components/ui/Term";
import { glossary, glossaryLabels, type GlossaryEntry } from "@/content/glossary";
import type { Locale } from "@/lib/i18n";

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

/**
 * Returns `rich(text)`, which wraps glossary terms in `text` with a <Term>
 * popover. Create one per page render: each term is highlighted only the
 * first time it appears on the page, so repeated mentions stay plain.
 * Don't use it on text that sits inside a link (a button can't go in an <a>).
 */
export function createRich(locale: Locale) {
  const lookup = new Map<string, GlossaryEntry>();
  for (const e of glossary[locale]) for (const m of e.match) lookup.set(m, e);
  const alternatives = [...lookup.keys()].sort((a, b) => b.length - a.length).map(escape).join("|");
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(${alternatives})(?![\\p{L}\\p{N}])`, "gu");
  const labels = glossaryLabels[locale];
  const used = new Set<string>();
  let key = 0;

  return function rich(text: string): ReactNode {
    const out: ReactNode[] = [];
    let last = 0;
    for (const m of text.matchAll(re)) {
      const e = lookup.get(m[1])!;
      if (used.has(e.id)) continue;
      used.add(e.id);
      if (m.index > last) out.push(text.slice(last, m.index));
      out.push(
        <Term key={`t${key++}`} title={e.title} body={e.body} href={e.href} labels={labels}>
          {m[1]}
        </Term>,
      );
      last = m.index + m[1].length;
    }
    if (out.length === 0) return text;
    if (last < text.length) out.push(text.slice(last));
    return out;
  };
}

export type Rich = ReturnType<typeof createRich>;
