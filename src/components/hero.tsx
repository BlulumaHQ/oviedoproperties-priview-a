import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Drawing } from "@/components/drawing";
import { FakeLink } from "@/components/fake-link";
import { Magnetic } from "@/components/parts/motion";

// Hero 工廠 v2 — L05 (editorial cover: masthead rule, title column, drawing as the cover picture)
// · B custom "drawn, then built" (line drawing of a real Oviedo building; the cursor builds it into the photo)
// · R07.12.09 (blocks like courses of brick → frame open → thin blinds) · T08.03.04.07 (tracking collapse,
// masked lines, un-blur, scale in) · C05 (vertical list of slide names with a progress rule).
// Heights (品味總管 §1): phone max(440, min(560, 100svh−184)); tablet min(70svh, 640);
// laptop/desktop max(480, min(80svh, 750, 100svh−196)) so the next section peeks in.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-184px)))] md:h-[min(70svh,640px)] lg:h-[max(480px,min(80svh,750px,calc(100svh-196px)))]";

type Reveal = "none" | "blocks" | "frame" | "blinds";
type Fx = "tracking" | "lines" | "blur" | "scale";
type Slide = { key: string; name: string; img?: string; alt?: string; rendering?: boolean; reveal: Reveal; fx: Fx; eyebrow: string; title: string; accent: string; body: string; ctas: ReactNode };

const SLIDES: Slide[] = [
  {
    key: "drawing", name: "Drawn, then built", reveal: "none", fx: "tracking",
    eyebrow: "Integrated development & construction · Surrey, BC",
    title: "Crafting quality,", accent: "creating legacy.",
    body: "We invest in, develop, build and manage residential, commercial and rental properties across the Lower Mainland.",
    ctas: (
      <>
        <Magnetic><a href="#projects" className="btn btn-rust">See our projects</a></Magnetic>
        <Magnetic><a href="#contact" className="btn btn-line">Talk to our team</a></Magnetic>
      </>
    ),
  },
  {
    key: "residential", name: "Residential", img: "/images/oviedo-bridgecity-rendering.webp", alt: "Rendering of BridgeCity, a residential concrete tower community by Oviedo", rendering: true, reveal: "blocks", fx: "lines",
    eyebrow: "Residential · Now selling",
    title: "BridgeCity,", accent: "by Oviedo.",
    body: "A community of new homes that bridge the gap between cities, neighbourhoods and families.",
    ctas: (
      <>
        <a href="https://livebridgecity.com/" target="_blank" rel="noopener" className="btn btn-rust">Visit livebridgecity.com</a>
        <FakeLink href="/residential" className="btn btn-line-light">All residential</FakeLink>
      </>
    ),
  },
  {
    key: "commercial", name: "Commercial", img: "/images/oviedo-newton-landmark-offices.webp", alt: "Glass and brick offices at Newton Landmark, a commercial property managed by Oviedo", reveal: "frame", fx: "blur",
    eyebrow: "Commercial · Now leasing",
    title: "Space for business,", accent: "well kept.",
    body: "Seven commercial properties in Surrey, Langley City, White Rock and Richmond, from 8,398 to 84,265 sq ft.",
    ctas: (
      <>
        <a href="#leasing" className="btn btn-rust">See what's leasing</a>
        <FakeLink href="/commercial" className="btn btn-line-light">All commercial</FakeLink>
      </>
    ),
  },
  {
    key: "rental", name: "Rental", img: "/images/oviedo-altus-at-dusk.webp", alt: "Altus, a 12-storey concrete high-rise by Oviedo, lit up at dusk", reveal: "blinds", fx: "scale",
    eyebrow: "Rental · Managed in-house",
    title: "Homes we build,", accent: "and look after.",
    body: "Rental homes in desirable neighbourhoods, managed by our dedicated in-house team.",
    ctas: (
      <>
        <a href="#contact" className="btn btn-rust">Ask about a rental</a>
        <FakeLink href="/customer-care" className="btn btn-line-light">Customer care</FakeLink>
      </>
    ),
  },
];

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

function runReveal(el: HTMLElement, kind: Reveal, done: () => void) {
  if (kind === "none") { el.style.clipPath = ""; done(); return; }
  const dur = kind === "blocks" ? 1150 : 1000;
  const start = performance.now();
  const W = el.clientWidth, H = el.clientHeight;
  const tick = (now: number) => {
    const t = ease(Math.min(1, (now - start) / dur));
    if (kind === "frame") {
      const i = (1 - t) * 18;
      el.style.clipPath = `inset(${i}% ${i * 1.4}% ${i}% ${i * 1.4}%)`;
    } else if (kind === "blinds") {
      const N = 14, d: string[] = [];
      for (let k = 0; k < N; k++) { const y0 = (k / N) * H, h = (H / N) * Math.min(1, t * 1.3 - (k % 2) * 0.12); if (h > 0) d.push(`M0 ${y0} H${W} V${y0 + h + 0.5} H0 Z`); }
      el.style.clipPath = `path("${d.join(" ")}")`;
    } else {
      // blocks laid course by course, bottom up, in running bond
      const rows = 6, cols = 8, d: string[] = [];
      for (let r = 0; r < rows; r++) {
        const y0 = H - ((r + 1) / rows) * H, bh = H / rows + 0.5;
        for (let c = -1; c < cols; c++) {
          const off = r % 2 ? 0.5 : 0;
          const local = Math.max(0, Math.min(1, t * 2.2 - r * 0.16 - ((c + 1) / cols) * 0.25));
          if (local <= 0) continue;
          const bw = W / cols, x0 = (c + off) * bw;
          const s = local;
          d.push(`M${x0 + (bw * (1 - s)) / 2} ${y0 + (bh * (1 - s)) / 2} h${bw * s + 0.5} v${bh * s} h${-(bw * s + 0.5)} Z`);
        }
      }
      el.style.clipPath = d.length ? `path("${d.join(" ")}")` : "inset(50%)";
    }
    if (t < 1) requestAnimationFrame(tick);
    else { el.style.clipPath = ""; done(); }
  };
  requestAnimationFrame(tick);
}

function runText(root: HTMLElement, fx: Fx, wait = 0) {
  const title = root.querySelector<HTMLElement>("[data-title]");
  const lines = root.querySelectorAll<HTMLElement>("[data-line]");
  const rest = root.querySelectorAll<HTMLElement>("[data-in]");
  const o = (d: number, dur = 900): KeyframeAnimationOptions => ({ duration: dur, delay: wait + d, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" });
  if (fx === "tracking" && title) title.animate([{ opacity: 0, letterSpacing: "0.32em", filter: "blur(6px)" }, { opacity: 1, letterSpacing: "-0.01em", filter: "blur(0)" }], o(60, 1100));
  else if (fx === "lines") lines.forEach((l, i) => l.animate([{ transform: "translateY(105%)" }, { transform: "none" }], o(80 + i * 120, 900)));
  else if (fx === "blur" && title) title.animate([{ opacity: 0, filter: "blur(14px)" }, { opacity: 1, filter: "blur(0)" }], o(80, 1000));
  else if (title) title.animate([{ opacity: 0, transform: "scale(1.12)", transformOrigin: "0 100%" }, { opacity: 1, transform: "none", transformOrigin: "0 100%" }], o(60, 1000));
  rest.forEach((r, i) => r.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: wait + 300 + i * 90, easing: "ease-out", fill: "both" }));
}

export function Hero() {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [reduce, setReduce] = useState(false);
  const [hold, setHold] = useState(false);
  const [prog, setProg] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const media = useRef<(HTMLDivElement | null)[]>([]);
  const busy = useRef(false);
  const progRef = useRef(0);

  useEffect(() => { setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  const go = useCallback((n: number) => {
    if (busy.current) return;
    const next = (n + SLIDES.length) % SLIDES.length;
    setCur((c) => { if (c === next) return c; setPrev(c); return next; });
  }, []);

  useEffect(() => {
    const el = refs.current[cur];
    const m = media.current[cur];
    if (!el) return;
    if (reduce) { setPrev(null); return; }
    busy.current = true;
    const s = SLIDES[cur]!;
    if (m && prev !== null) runReveal(m, s.reveal, () => { busy.current = false; setPrev(null); });
    else { busy.current = false; setPrev(null); }
    const wait = prev === null && document.documentElement.classList.contains("ld") ? 1900 : 0;
    runText(el, s.fx, wait);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur, reduce]);

  useEffect(() => {
    if (reduce) return;
    const D = cur === 0 ? 10000 : 7000;
    let last = performance.now();
    let raf = 0;
    progRef.current = 0;
    const tick = (now: number) => {
      const dt = now - last; last = now;
      if (!document.hidden && !hold) progRef.current = Math.min(1, progRef.current + dt / D);
      setProg(progRef.current);
      if (progRef.current >= 1) { go(cur + 1); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cur, reduce, hold, go]);

  const dark = cur !== 0;

  return (
    <section className="relative" aria-roledescription="carousel" aria-label="Oviedo Properties highlights">
      <div className={`relative overflow-hidden bg-vellum ${HERO_H}`}>
        {SLIDES.map((s, i) => (
          <div
            key={s.key}
            ref={(el) => { refs.current[i] = el; }}
            className={`hs ${i === cur ? "on" : i === prev ? "out" : ""}`}
            aria-hidden={i !== cur}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${SLIDES.length}: ${s.name}`}
          >
            <div ref={(el) => { media.current[i] = el; }} className="absolute inset-0">
              {s.img ? (
                <>
                  <img src={s.img} alt={s.alt} className={`absolute inset-0 h-full w-full object-cover ${i === cur && !reduce ? "hs-push" : ""}`} draggable={false} />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,22,44,.9)_0%,rgba(10,22,44,.72)_40%,rgba(10,22,44,.1)_75%)] max-md:bg-[linear-gradient(0deg,rgba(10,22,44,.94)_0%,rgba(10,22,44,.78)_52%,rgba(10,22,44,.25)_100%)]" />
                  {s.rendering && <span className="absolute right-3 top-3 bg-ink/70 px-2.5 py-1 text-[13px] font-medium text-paper md:right-6 md:top-6">Rendering</span>}
                </>
              ) : (
                <div className="grid-paper absolute inset-0" data-drawing-host>
                  {/* the cover picture: right on desktop, top on phones */}
                  <div className="absolute inset-y-0 right-0 w-[60%] max-md:inset-x-0 max-md:bottom-auto max-md:h-[46%] max-md:w-full">
                    <Drawing
                      drawing="/images/oviedo-the-heights-drawing.webp"
                      photo="/images/oviedo-the-heights-building.webp"
                      alt="Line drawing of The Heights, a completed Oviedo rental building; moving the pointer over it reveals the photo"
                      paused={i !== cur}
                      className="h-full w-full"
                    />
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-[22%] bg-gradient-to-r from-vellum to-transparent max-md:hidden" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-vellum to-transparent md:hidden" />
                    <p className="absolute bottom-4 right-5 hidden bg-paper/85 px-3 py-1.5 text-[14px] text-ink md:block lg:bottom-8 lg:right-8">
                      <span className="font-semibold">The Heights</span> · Completed · 28 units <span className="ml-2 text-quiet">— move across the drawing to build it</span>
                    </p>
                  </div>
                </div>
              )}
            </div>

            {i === 0 ? (
              <div className="hs-text wrap pointer-events-none relative flex h-full flex-col justify-end pb-[74px] md:justify-center md:pb-10" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
                <div className="pointer-events-auto max-w-[540px] bg-vellum/0 lg:max-w-[560px]">
                  <div data-in className="mb-5 flex items-center gap-3 text-quiet max-md:hidden">
                    <span className="kicker">Sheet A-001</span><span className="h-px w-16 bg-ink/30" /><span className="kicker">Oviedo Properties</span>
                  </div>
                  <p data-in className="kicker text-rust-d max-md:inline-block max-md:bg-vellum/90 max-md:px-1.5 max-md:py-0.5">{s.eyebrow}</p>
                  <h1 data-title className="mt-3 text-[clamp(36px,9.4vw,46px)] text-ink md:mt-4 md:text-[58px] lg:text-[min(72px,8.4svh)]">
                    {s.title} <em className="not-italic text-navy">{s.accent}</em>
                  </h1>
                  <p data-in className="mt-4 max-w-[44ch] text-[16px] leading-[1.55] text-quiet max-md:hidden md:text-[18px] [@media(max-height:700px)]:hidden">{s.body}</p>
                  <div data-in className="mt-5 flex flex-wrap gap-3 md:mt-7">{s.ctas}</div>
                </div>
              </div>
            ) : (
              <div className="hs-text wrap relative flex h-full flex-col justify-end pb-[90px] pt-14 md:justify-center md:pb-14" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
                <div className="max-w-[580px] text-paper">
                  <p data-in className="kicker text-flare">{s.eyebrow}</p>
                  <h2 data-title className="mt-4 text-[clamp(34px,9vw,44px)] md:text-[56px] lg:text-[66px]">
                    <span className="block overflow-hidden pb-[0.06em]"><span data-line className="block">{s.title}</span></span>
                    <span className="block overflow-hidden pb-[0.06em]"><span data-line className="block text-flare">{s.accent}</span></span>
                  </h2>
                  <p data-in className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-paper/90 md:text-[18px]">{s.body}</p>
                  <div data-in className="mt-6 flex flex-wrap gap-3">{s.ctas}</div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* C05: vertical list of slide names, the current one carries a progress rule */}
        <div className={`absolute bottom-2 left-0 right-0 z-10 md:bottom-auto md:left-auto md:right-6 md:top-1/2 md:-translate-y-1/2 ${dark ? "text-paper" : "text-ink"} ${cur === 0 ? "md:bg-paper/85 md:px-3 md:py-1 md:top-auto md:bottom-20 md:translate-y-0 lg:bottom-auto lg:top-6" : ""}`}>
          <ol className="wrap flex gap-1 md:w-auto md:flex-col md:gap-0 md:px-0" aria-label="Slides">
            {SLIDES.map((s, i) => (
              <li key={s.key} className="flex-1 md:flex-none">
                <button
                  onClick={() => go(i)}
                  aria-current={i === cur}
                  className={`group flex min-h-11 w-full items-center gap-3 text-left text-[14px] font-semibold transition-opacity md:w-[190px] ${i === cur ? "opacity-100" : "opacity-55 hover:opacity-90"}`}
                >
                  <span className="tnum max-md:sr-only">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative block h-[2px] flex-1 bg-current/25 md:max-w-[56px]">
                    <span className="absolute inset-y-0 left-0 bg-current" style={{ width: i === cur ? `${(reduce ? 1 : prog) * 100}%` : i < cur ? "100%" : "0%" }} />
                  </span>
                  <span className={`max-md:sr-only ${dark || i === cur ? "" : ""}`}>{s.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
