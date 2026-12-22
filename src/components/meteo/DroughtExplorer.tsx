"use client";

import { useState } from "react";
import { scaleLinear } from "d3-scale";
import { stationById } from "@/lib/meteo";
import { droughtData, type DroughtStationId } from "@/lib/drought";
import type { Dict } from "@/i18n/en";
import { fmtP } from "@/lib/format";
import { useMeasure, Segmented } from "@/components/charts/useMeasure";

const THRESHOLD = -1;
const STATIONS: DroughtStationId[] = ["vacarisses", "sbd-nord"];

const barColor = (v: number) => (v < THRESHOLD ? "var(--color-warm)" : v < 0 ? "#ffc2b3" : "var(--color-signal-dim)");
const signed = (v: number) => `${v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)}`;

/** Monthly SPEI-6 bars per station, with the months in drought (SPEI < −1) highlighted. */
export function DroughtExplorer({ labels: L }: { labels: Dict["charts"] }) {
  const T = L.drought;
  const [sid, setSid] = useState<DroughtStationId>("vacarisses");
  const [ref, width] = useMeasure<HTMLDivElement>(900);
  const [hover, setHover] = useState<number | null>(null);
  const d = droughtData[sid];
  const n = d.monthly.length;
  const H = 280;
  const m = { t: 12, r: 8, b: 26, l: 34 };
  const step = (width - m.l - m.r) / n;
  const y = scaleLinear().domain([-3, 3]).range([H - m.b, m.t]);
  const clamp = (v: number) => Math.max(-3, Math.min(3, v));
  const ym = (s: string) => `${L.months[Number(s.slice(5)) - 1]} ${s.slice(0, 4)}`;
  const every = width < 500 ? 5 : width < 900 ? 3 : 2;
  const firstYear = Number(d.monthly[0][0].slice(0, 4));
  const longest = [...d.episodes].sort((a, b) => b.months - a.months);
  const share = Math.round((100 * d.months_drought) / d.months_valid);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const i = Math.floor((e.clientX - e.currentTarget.getBoundingClientRect().left - m.l) / step);
    setHover(i >= 0 && i < n ? i : null);
  };

  return (
    <div className="rounded-2xl border border-ink-600 bg-ink-850 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-fog-50">{T.title}</h3>
          <p className="text-sm text-fog-400">{T.subtitle} · {ym(d.monthly[0][0])} – {ym(d.monthly[n - 1][0])}</p>
        </div>
        <Segmented
          label={T.station}
          size="sm"
          value={sid}
          onChange={(v) => { setSid(v); setHover(null); }}
          options={STATIONS.map((s) => ({ value: s, label: stationById[s].name.split(" · ")[0] }))}
        />
      </div>

      <div ref={ref} className="relative mt-4">
        <svg width={width} height={H} role="img" aria-label={`${T.title}, ${stationById[sid].name}`} className="block touch-pan-y" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
          {[-3, -2, -1, 0, 1, 2, 3].map((t) => (
            <g key={t}>
              <line x1={m.l} x2={width - m.r} y1={y(t)} y2={y(t)} stroke={t === THRESHOLD ? "var(--color-warm)" : t === 0 ? "var(--color-ink-500)" : "var(--color-ink-700)"} strokeDasharray={t === THRESHOLD ? "4 4" : undefined} />
              <text x={m.l - 6} y={y(t) + 3} textAnchor="end" fontSize={10} fill="var(--color-fog-500)" fontFamily="var(--font-mono)">{t < 0 ? `−${-t}` : t}</text>
            </g>
          ))}
          {d.monthly.map(([date, v], i) => {
            const x = m.l + i * step;
            const year = Number(date.slice(0, 4));
            return (
              <g key={date}>
                {date.endsWith("-01") && (year - firstYear) % every === 0 && i * step < width - m.l - m.r - 24 && (
                  <text x={x} y={H - 8} fontSize={10} fill="var(--color-fog-500)" fontFamily="var(--font-mono)">{year}</text>
                )}
                {v !== null && (
                  <rect x={x} y={Math.min(y(0), y(clamp(v)))} width={Math.max(0.8, step - 0.4)} height={Math.abs(y(clamp(v)) - y(0))} fill={barColor(v)} opacity={hover === null || hover === i ? 1 : 0.55} />
                )}
              </g>
            );
          })}
        </svg>
        {hover !== null && (
          <div className="pointer-events-none absolute top-0 border border-ink-600 bg-ink-850 px-2 py-1 font-mono text-[11px]" style={{ left: Math.max(0, Math.min(m.l + hover * step + 10, width - 170)) }}>
            <span className="text-fog-400">{ym(d.monthly[hover][0])}</span>{" "}
            <span className="text-fog-50">{d.monthly[hover][1] === null ? L.noData : signed(d.monthly[hover][1]!)}</span>
          </div>
        )}
      </div>

      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[10.5px] text-fog-400">
        {([["var(--color-warm)", T.legendDrought], ["#ffc2b3", T.legendDry], ["var(--color-signal-dim)", T.legendWet]] as const).map(([c, label]) => (
          <span key={label} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: c }} aria-hidden /> {label}</span>
        ))}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {[
          { k: T.monthsInDrought, v: String(d.months_drought), u: T.ofMonths.replace("{n}", String(d.months_valid)).replace("{pct}", String(share)) },
          { k: T.longest, v: `${longest[0].months} ${T.monthsUnit}`, u: `${ym(longest[0].start)} – ${ym(longest[0].end)}` },
          { k: T.driest, v: signed(d.driest[1]), u: ym(d.driest[0]) },
          { k: T.trend, v: d.trend.significant_05 ? T.trendYes : T.trendNo, u: `${T.trendSub} · ${fmtP(d.trend.p_value)}` },
        ].map((s) => (
          <div key={s.k} className="rounded-xl bg-ink-900 p-3">
            <dt className="label">{s.k}</dt>
            <dd className="mt-1.5 font-mono text-[15px] text-fog-50">{s.v}<span className="block text-[10.5px] text-fog-500">{s.u}</span></dd>
          </div>
        ))}
      </dl>

      <p className="label mt-6">{T.episodes}</p>
      <ul className="mt-2 divide-y divide-ink-700 text-[14px]">
        {longest.slice(0, 4).map((e) => (
          <li key={e.start} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2">
            <span className="text-fog-100">{ym(e.start)} – {ym(e.end)}</span>
            <span className="font-mono text-[12px] text-fog-400">{e.months} {T.monthsUnit} · {T.minimum} {signed(e.min)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[13px] leading-relaxed text-fog-400">{T.note}</p>
    </div>
  );
}
