import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PREVIEW_MODE } from "@/lib/site";
import { PREVIEW_OWNER } from "@/lib/preview";
import { FACTS, MENU } from "@/lib/facts";
import { MARK, MARK_VIEWBOX } from "@/lib/logo-paths";
import { FakeLink } from "@/components/fake-link";
import { Logo, Wordmark } from "@/components/logo";

// Header logo (品味總管 §1): mark 54px desktop / 40px phone + wordmark, shrink-0. Menu button holds only the pages.
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const on = () => setSmall(window.scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-40 bg-vellum/95 backdrop-blur transition-shadow ${small ? "shadow-[0_1px_0_rgba(0,48,107,.2)]" : ""}`}>
      <div className="wrap flex h-[76px] items-center justify-between gap-4 md:h-[92px]">
        <Link to="/" className="shrink-0 no-underline" aria-label="Oviedo Properties home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
          {MENU.slice(0, 5).map((m) => (
            <FakeLink key={m.href} href={m.href} className="text-[16px] font-medium text-ink no-underline transition-colors hover:text-rust-d">{m.label}</FakeLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <a href={FACTS.phoneHref} className="tnum hidden text-[16px] font-semibold text-ink no-underline hover:text-rust-d lg:block">{FACTS.phone}</a>
          <a href="#contact" className="btn btn-navy !min-h-[44px] !px-5 !text-[15px] max-md:hidden">Contact us</a>
          <button
            className="grid h-11 w-11 place-items-center xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-[1.5px] w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[7px] h-[1.5px] w-6 bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-[14px] h-[1.5px] w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap border-t border-navy/15 pb-6 pt-1 xl:hidden" aria-label="Mobile">
          {MENU.map((m, i) => (
            <FakeLink key={m.href} href={m.href} className="flex items-baseline gap-4 border-b border-navy/15 py-3.5 font-display text-[24px] text-ink no-underline">
              <span className="tnum w-7 font-sans text-[14px] font-semibold text-rust-d">{String(i + 1).padStart(2, "0")}</span> {m.label}
            </FakeLink>
          ))}
          <a href={FACTS.phoneHref} className="mt-5 inline-block text-[18px] font-semibold text-ink no-underline">{FACTS.phone}</a>
        </nav>
      )}
    </header>
  );
}

/** Footer moment: the mark as a construction drawing; the cursor fills it in (built), it fades back when you leave. */
function DrawnMark() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const fill = el.querySelector<HTMLElement>("[data-fill]")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) { fill.style.setProperty("--r", "999px"); return; }
    const host = el.closest("footer")!;
    let r = -60, tr = -60, raf = 0;
    const loop = () => { r += (tr - r) * 0.1; fill.style.setProperty("--r", `${r}px`); raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => { const b = el.getBoundingClientRect(); fill.style.setProperty("--x", `${e.clientX - b.left}px`); fill.style.setProperty("--y", `${e.clientY - b.top}px`); const inside = e.clientX > b.left - 80 && e.clientX < b.right + 80 && e.clientY > b.top - 80 && e.clientY < b.bottom + 80; tr = inside ? 110 : -60; };
    host.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => { host.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={box} className="relative aspect-[257/212] w-full" aria-hidden="true">
      <svg viewBox={MARK_VIEWBOX} className="absolute inset-0 h-full w-full overflow-visible" fill="none" stroke="#BCC6D6" strokeWidth="1.6" strokeDasharray="5 4">
        {MARK.map((d, i) => <path key={i} d={d} />)}
      </svg>
      <svg viewBox={MARK_VIEWBOX} data-fill className="build absolute inset-0 h-full w-full" fill="#FAF9F5">
        {MARK.map((d, i) => <path key={i} d={d} />)}
      </svg>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const cell = "border-paper/20 p-5 md:p-6";
  return (
    <footer className="grid-night relative overflow-hidden bg-navy text-paper">
      <div className="wrap relative pt-16 md:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-[17ch] font-display text-[36px] leading-[1.08] md:text-[54px]">Your next project starts <span className="text-flare">on this sheet.</span></p>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-rust">Start a conversation</a>
            <a href={FACTS.phoneHref} className="btn btn-line-light">{FACTS.phone}</a>
          </div>
        </div>

        {/* title block, like the corner of an architectural drawing */}
        <div className="mt-12 grid border border-paper/25 text-[16px] leading-[1.6] md:mt-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className={`${cell} hidden border-r md:block`}><DrawnMark /></div>
          <div className={`${cell} border-b md:border-b-0 md:border-r`}>
            <p className="kicker text-fog">Client</p>
            <p className="mt-2 font-display text-[24px]">{FACTS.name}</p>
            <p className="text-fog">{FACTS.tagline}</p>
          </div>
          <div className={`${cell} grid grid-cols-2 gap-5 border-b md:block md:border-b-0 md:border-r`}>
            <div>
              <p className="kicker text-fog">Office</p>
              <a href={FACTS.mapUrl} target="_blank" rel="noopener" className="mt-2 block no-underline hover:text-flare">{FACTS.street}<br />{FACTS.city}<br />{FACTS.postal}</a>
            </div>
            <div className="md:mt-5">
              <p className="kicker text-fog">Reach us</p>
              <a href={FACTS.phoneHref} className="mt-2 block no-underline hover:text-flare">{FACTS.phone}</a>
              <a href={`mailto:${FACTS.email}`} className="block break-all no-underline hover:text-flare">{FACTS.email}</a>
            </div>
          </div>
          <div className={cell}>
            <p className="kicker text-fog">Sheets</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 md:grid-cols-1">
              {MENU.map((m) => <li key={m.href}><FakeLink href={m.href} className="no-underline hover:text-flare">{m.label}</FakeLink></li>)}
            </ul>
          </div>
        </div>
        <div className="grid grid-cols-3 border-x border-b border-paper/25 text-[14px] text-fog">
          <span className="border-r border-paper/20 px-5 py-3"><span className="kicker">Scale</span> 1:1</span>
          <span className="border-r border-paper/20 px-5 py-3"><span className="kicker">Sheet</span> 01 / 01</span>
          <span className="px-5 py-3"><span className="kicker">Rev.</span> {year}</span>
        </div>
      </div>

      {/* giant wordmark, cut by the bottom edge */}
      <div className="wrap relative mt-12 select-none text-paper/15" aria-hidden="true">
        <Wordmark className="h-auto w-full translate-y-[24%]" />
      </div>
      <div className="relative border-t border-paper/15 bg-navy">
        <div className="wrap flex flex-col gap-1.5 py-5 text-[14px] text-fog md:flex-row md:flex-wrap md:justify-between">
          <span>© {year} {FACTS.name}. All rights reserved.</span>
          <span>Design concept for portfolio purposes only. Not the official website of Oviedo Properties.</span>
          <span>Concept design by <a href={PREVIEW_OWNER.url} className="no-underline hover:text-flare">{PREVIEW_OWNER.name}</a></span>
          {PREVIEW_MODE && <span className="w-full">Design preview. All images and design © {PREVIEW_OWNER.name} until purchase.</span>}
        </div>
      </div>
    </footer>
  );
}

export function Loader() {
  return (
    <div className="ld-sheet" aria-hidden="true">
      <svg viewBox={MARK_VIEWBOX}>
        {MARK.map((d, i) => <path key={i} d={d} pathLength={1} className="ld-line" style={{ animationDelay: `${0.1 + i * 0.15}s, ${1.05 + i * 0.05}s` }} />)}
      </svg>
      <span className="ld-rule" />
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
