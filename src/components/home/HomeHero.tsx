import Link from "next/link";
import type { ReactNode } from "react";
import { IsobarField } from "@/components/home/IsobarField";
import { TrendSparkline } from "@/components/charts/TrendSparkline";
import type { Trend } from "@/lib/meteo";

type TileCopy = { kicker: string; title: string; body: string };

export type HubLabels = {
  navLabel: string;
  research: TileCopy;
  apps: TileCopy;
  skills: TileCopy;
};

/**
 * Landing hub: a cobalt panel with who I am (name, role and a short about-me),
 * followed by three tiles that take the visitor to the main sections
 * (projects and research, apps built with AI, skills).
 */
export function HomeHero({
  name,
  role,
  about,
  labels,
  links,
  featured,
  skills,
}: {
  name: string;
  role: string;
  about: string;
  labels: HubLabels;
  links: { research: string; apps: string; skills: string };
  featured: { title: string; annual: [number, number | null][]; trend: Trend };
  skills: string[];
}) {
  return (
    <section className="px-2 pt-2 sm:px-4 sm:pt-3">
      <div className="relative isolate overflow-hidden rounded-[22px] bg-signal text-white sm:rounded-[32px]">
        <div className="absolute inset-0 -z-10">
          <IsobarField />
        </div>
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_70%_10%,transparent_30%,rgba(10,20,120,0.45))]" />

        <div className="mx-auto max-w-[1280px] px-3 pb-3 pt-7 sm:px-8 sm:pb-8 sm:pt-10 lg:px-10">
          {/* Who */}
          <div className="px-1 sm:px-0">
            <h1 className="display text-[30px] text-white sm:text-[44px] lg:text-[52px]">{name}</h1>
            <p className="mt-2 text-[18px] font-semibold tracking-[-0.01em] text-white/90 sm:mt-3 sm:text-[24px] lg:text-[28px]">{role}</p>
            <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-white/85 sm:text-[17px]">{about}</p>
          </div>

          {/* Hub */}
          <nav aria-label={labels.navLabel} className="mt-7 sm:mt-9">
            <ul className="grid gap-2 sm:grid-cols-3 sm:gap-3">
              <Tile n="01" href={links.research} copy={labels.research}>
                <div className="flex h-full items-center rounded-xl bg-ink-900 px-2 pt-2">
                  <TrendSparkline annual={featured.annual} trend={featured.trend} color="var(--color-signal)" width={320} height={130} label={featured.title} />
                </div>
              </Tile>

              <Tile n="02" href={links.apps} copy={labels.apps}>
                <div className="h-full overflow-hidden rounded-xl bg-ink-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/home/apps.webp" alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                </div>
              </Tile>

              <Tile n="03" href={links.skills} copy={labels.skills}>
                <ul className="flex h-full flex-wrap content-center gap-1.5 rounded-xl bg-ink-900 p-3">
                  {skills.map((s) => (
                    <li key={s} className="rounded-full border border-ink-600 bg-white px-2.5 py-1 text-[12px] leading-none text-fog-100">{s}</li>
                  ))}
                </ul>
              </Tile>
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}

/**
 * One hub tile: kicker, title and arrow on top, a short text, and a visual below (from `sm`).
 * The whole card is clickable through a stretched link (an ::after overlay on
 * the title link), so tiles can still contain their own secondary links
 * (raised with `relative z-10`) without nesting <a> tags.
 */
function Tile({ n, href, copy, children }: { n: string; href: string; copy: TileCopy; children?: ReactNode }) {
  return (
    <li className="group relative flex flex-col gap-4 rounded-2xl bg-white p-4 text-fog-50 shadow-[0_20px_60px_-25px_rgba(5,10,60,0.6)] transition-transform duration-200 focus-within:-translate-y-1 hover:-translate-y-1 sm:p-5 lg:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-fog-400">
            <span className="text-signal">{n}</span>
            <span>{copy.kicker}</span>
          </span>
          <h2 className="mt-2 text-[21px] font-bold leading-[1.05] tracking-[-0.03em] sm:mt-3 sm:text-[22px] lg:text-[28px]">
            <Link href={href} className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-white">
              {copy.title}
            </Link>
          </h2>
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink-600 text-fog-50 transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-white sm:h-10 sm:w-10" aria-hidden>
          ↗
        </span>
      </div>
      <p className="text-[14px] leading-relaxed text-fog-400">{copy.body}</p>
      {children && <div className="mt-auto hidden h-[140px] sm:block">{children}</div>}
    </li>
  );
}
