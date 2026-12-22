/**
 * Arrow drawn as SVG instead of the "→" / "↗" characters: glyphs sit off-centre
 * in their line box, so inside a circle they never look centred.
 */
export function Arrow({ direction = "right", size = 20 }: { direction?: "right" | "up-right"; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="block" aria-hidden>
      {direction === "right" ? <path d="M4 12h16M13 5l7 7-7 7" /> : <path d="M6 18 18 6M8 6h10v10" />}
    </svg>
  );
}
