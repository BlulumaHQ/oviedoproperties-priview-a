import { MARK, MARK_ARCH, MARK_VIEWBOX, MARK_WAVE_1, MARK_WAVE_2, WORDMARK, WORDMARK_VIEWBOX } from "@/lib/logo-paths";

/** The client's mark (arch + two waves), single colour. */
export function Mark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} fill="currentColor" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {MARK.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={className} fill="currentColor" aria-hidden="true">
      <path d={WORDMARK} fillRule="evenodd" />
    </svg>
  );
}

/** Header lockup: mark + wordmark. Mark 52px desktop / 40px phone (品味總管 §1), shrink-0. Animated (styles.css .lg-*). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo lg-in flex shrink-0 items-center gap-3 text-navy md:gap-3.5 ${className}`}>
      <svg viewBox={MARK_VIEWBOX} className="h-[40px] w-auto shrink-0 md:h-[54px]" fill="currentColor" aria-hidden="true">
        <path className="lg-arch" d={MARK_ARCH} pathLength={1} />
        <path className="lg-wave lg-w1" d={MARK_WAVE_1} />
        <path className="lg-wave lg-w2" d={MARK_WAVE_2} />
      </svg>
      <svg viewBox={WORDMARK_VIEWBOX} className="lg-word h-[20px] w-auto shrink-0 md:h-[25px]" fill="currentColor" aria-hidden="true">
        <path d={WORDMARK} fillRule="evenodd" />
      </svg>
      <span className="sr-only">Oviedo Properties</span>
    </span>
  );
}

/** Data URL of the mark for CSS tiles (pattern backgrounds). */
export function markTile(color: string, opacity: number) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='132' height='110' viewBox='0 0 132 110'><g transform='translate(14 14) scale(0.17)' fill='${color}' fill-opacity='${opacity}'>${MARK.map((d) => `<path d='${d}' transform='translate(-38 -37)'/>`).join("")}</g><g transform='translate(80 64) scale(0.12)' fill='${color}' fill-opacity='${opacity * 0.7}'>${MARK.map((d) => `<path d='${d}' transform='translate(-38 -37)'/>`).join("")}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
