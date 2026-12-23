import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Hero } from "@/components/hero";
import { Layout } from "@/components/site-chrome";
import { FakeLink } from "@/components/fake-link";
import { Mark, markTile } from "@/components/logo";
import { Magnetic } from "@/components/parts/motion";
import { DIVISIONS, FACTS, PROJECTS, STAGES, img, type Kind } from "@/lib/facts";
import { useContact } from "@/lib/use-contact";

/** Adds .in when the element scrolls into view (reveals, dimension lines, bars). */
function useInView<T extends HTMLElement>(margin = "-12% 0px") {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: margin });
    io.observe(el);
    el.querySelectorAll(".rv").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [margin]);
  return ref;
}

/* 1 — who we are, and the four things the company does, on one dimension line */
function Company() {
  const ref = useInView<HTMLElement>();
  return (
    <section ref={ref} id="company" className="relative overflow-hidden border-t border-navy/15 bg-paper py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="rv">
          <p className="kicker text-rust-d">One company, ground to keys</p>
          <h2 className="mt-4 max-w-[15ch] text-[36px] text-ink md:text-[52px]">From the first line to the <span className="text-navy">last key.</span></h2>
          <p className="mt-6 max-w-[56ch] text-[18px] leading-[1.7] text-quiet">{FACTS.about}</p>
          <div className="mt-8"><FakeLink href="/company" className="tlink text-ink">About the company</FakeLink></div>
        </div>
        <ol className="relative grid gap-0 self-end">
          {/* dimension line: ticks at every stage, drawn when it scrolls in */}
          <span aria-hidden="true" className="dimy absolute bottom-0 left-[13px] top-3 w-px bg-navy/40" />
          {STAGES.map((s, i) => (
            <li key={s.n} className="rv relative grid grid-cols-[28px_1fr] gap-5 py-5" style={{ transitionDelay: `${i * 110}ms` }}>
              <Mark className="relative mt-1.5 h-[24px] w-[28px] bg-paper text-navy" />
              <div className="border-b border-navy/15 pb-5">
                <p className="flex items-baseline gap-3"><span className="tnum text-[15px] font-semibold text-rust-d">{s.n}</span><span className="font-display text-[28px] text-ink">{s.t}</span></p>
                <p className="mt-1 text-[17px] text-quiet">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 2 — three drawing sheets; the cursor (or scrolling, on touch) builds each drawing into its photo */
const SHEETS = [
  { code: "R-100", img: "oviedo-residential-harth", project: "Harth · rendering" },
  { code: "C-200", img: "oviedo-commercial-king-george-plaza", project: "King George Plaza" },
  { code: "L-300", img: "oviedo-rental-white-birch", project: "White Birch · rendering" },
];
function Sheet({ i }: { i: number }) {
  const d = DIVISIONS[i]!, sh = SHEETS[i]!;
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const top = el.querySelector<HTMLElement>(".build")!;
    const fine = matchMedia("(pointer: fine)").matches, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let r = -60, tr = -60, raf = 0;
    const set = () => { r += (tr - r) * 0.12; top.style.setProperty("--r", `${r}px`); if (Math.abs(tr - r) > 0.5) raf = requestAnimationFrame(set); };
    const to = (v: number) => { tr = v; cancelAnimationFrame(raf); raf = requestAnimationFrame(set); };
    if (reduce) { top.style.setProperty("--r", "2000px"); return; }
    if (fine) {
      const move = (e: PointerEvent) => { const b = el.getBoundingClientRect(); top.style.setProperty("--x", `${e.clientX - b.left}px`); top.style.setProperty("--y", `${e.clientY - b.top}px`); if (tr < 0) to(150); };
      const leave = () => to(-60);
      el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
      return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
    }
    // touch: builds itself when the sheet is in the middle of the screen
    const io = new IntersectionObserver(([e]) => to(e!.isIntersecting ? 900 : -60), { rootMargin: "-30% 0px -30% 0px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <article className="rv ticks flex flex-col border border-navy/25 bg-paper" style={{ transitionDelay: `${i * 120}ms` }}>
      <div ref={box} className="relative aspect-[16/10] overflow-hidden border-b border-navy/25 bg-paper">
        <img src={`/images/${sh.img}-drawing.webp`} alt="" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
        <img src={`/images/${sh.img}.webp`} alt={`${d.title}: ${sh.project}`} className="build absolute inset-0 h-full w-full object-cover" draggable={false} />
        <span className="absolute left-3 top-3 bg-paper/90 px-2 py-0.5 text-[13px] font-semibold tracking-[0.08em] text-ink">{sh.project}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="kicker text-quiet">Sheet {sh.code}</p>
        <h3 className="mt-2 text-[28px] text-ink">{d.title}</h3>
        <p className="mt-3 flex-1 text-[17px] leading-[1.6] text-quiet">{d.body}</p>
        <div className="mt-6"><FakeLink href={d.href} className="tlink text-ink">View {d.key}</FakeLink></div>
      </div>
    </article>
  );
}
function Divisions() {
  const ref = useInView<HTMLElement>();
  const tile = useMemo(() => markTile("#00306B", 0.07), []);
  return (
    <section ref={ref} id="divisions" className="mark-pattern relative bg-vellum2 py-20 md:py-28" style={{ ["--mark-tile" as string]: tile }}>
      <div className="wrap">
        <div className="rv flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker text-rust-d">Three ways we build</p>
            <h2 className="mt-4 max-w-[18ch] text-[36px] text-ink md:text-[52px]">Every project starts <span className="text-navy">as a drawing.</span></h2>
          </div>
          <p className="max-w-[38ch] text-[17px] text-quiet"><span className="hidden md:inline">Move over a sheet to build it.</span><span className="md:hidden">Scroll a sheet to the middle to build it.</span></p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">{DIVISIONS.map((_, i) => <Sheet key={i} i={i} />)}</div>
      </div>
    </section>
  );
}

/* 3 — the project index: every project on the client's site, filterable; a preview follows the cursor */
const FILTERS: { k: "all" | Kind; l: string }[] = [{ k: "all", l: "All" }, { k: "residential", l: "Residential" }, { k: "commercial", l: "Commercial" }, { k: "rental", l: "Rental" }];
const statusDot: Record<string, string> = { "Coming soon": "border-2 border-navy bg-transparent", "Now selling": "bg-rust", "Now leasing": "bg-rust", Completed: "bg-navy" };
function Projects() {
  const ref = useInView<HTMLElement>();
  const [f, setF] = useState<"all" | Kind>("all");
  const [hover, setHover] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const prev = useRef<HTMLDivElement>(null);
  const full = PROJECTS.filter((p) => f === "all" || p.kinds.includes(f));
  const list = all ? full : full.slice(0, 8);
  useEffect(() => {
    const el = prev.current;
    if (!el || !matchMedia("(pointer: fine)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const host = el.parentElement!;
    const move = (e: PointerEvent) => { const b = host.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; };
    const tick = () => { x += (tx - x) * 0.16; y += (ty - y) * 0.16; el.style.transform = `translate(${x + 28}px, ${y - 120}px)`; raf = requestAnimationFrame(tick); };
    host.addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => { host.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  const hp = PROJECTS.find((p) => p.slug === hover);
  return (
    <section ref={ref} id="projects" className="relative bg-paper py-20 md:py-28">
      <div className="wrap">
        <div className="rv flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker text-rust-d">Project index · {PROJECTS.length} projects</p>
            <h2 className="mt-4 text-[36px] text-ink md:text-[52px]">What we've drawn, <span className="text-navy">and built.</span></h2>
          </div>
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {FILTERS.map((x) => (
              <button key={x.k} role="tab" aria-selected={f === x.k} onClick={() => setF(x.k)} className={`min-h-11 border px-4 text-[15px] font-semibold transition-colors ${f === x.k ? "border-ink bg-ink text-paper" : "border-ink/30 text-ink hover:border-ink"}`}>
                {x.l} <span className="tnum opacity-60">{x.k === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.kinds.includes(x.k as Kind)).length}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="relative mt-10" onPointerLeave={() => setHover(null)}>
          <div className="hidden grid-cols-[56px_1.4fr_1.3fr_1fr_150px] gap-4 border-b-2 border-ink pb-3 text-[14px] font-semibold uppercase tracking-[0.12em] text-quiet lg:grid">
            <span>No.</span><span>Project</span><span>Type</span><span>Size</span><span>Status</span>
          </div>
          <ul>
            {list.map((p) => (
              <li key={p.slug} className="idx-row border-b border-navy/15" onPointerEnter={() => setHover(p.slug)}>
                <FakeLink href={`/projects/${p.slug}`} className="grid grid-cols-[84px_1fr] items-center gap-x-4 gap-y-1 py-4 no-underline lg:grid-cols-[56px_1.4fr_1.3fr_1fr_150px] lg:gap-4 lg:py-5">
                  <img src={img(p.slug)} alt="" loading="lazy" className="row-span-3 aspect-[4/3] w-[84px] object-cover lg:hidden" draggable={false} />
                  <span className="tnum hidden text-[15px] text-quiet lg:block">{String(PROJECTS.indexOf(p) + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[22px] leading-tight text-ink md:text-[26px]">{p.name}{p.place && <span className="block font-sans text-[15px] text-quiet">{p.place}</span>}</span>
                  <span className="text-[16px] text-quiet">{p.type ?? (p.kinds.includes("commercial") ? "Commercial" : "Residential")}</span>
                  <span className="tnum hidden text-[16px] text-ink lg:block">{p.size ?? "—"}</span>
                  <span className="flex items-center gap-2 text-[15px] font-semibold text-ink"><span className={`inline-block h-2.5 w-2.5 rounded-full ${statusDot[p.status]}`} aria-hidden="true" />{p.status}</span>
                </FakeLink>
              </li>
            ))}
          </ul>
          {full.length > 8 && (
            <button onClick={() => setAll((v) => !v)} aria-expanded={all} className="btn btn-line mt-8">
              {all ? "Show fewer" : `Show all ${full.length} projects`}
            </button>
          )}
          {/* preview that trails the cursor (desktop only) */}
          <div ref={prev} aria-hidden="true" className={`pointer-events-none absolute left-0 top-0 z-10 hidden w-[300px] transition-opacity duration-300 lg:block ${hp ? "opacity-100" : "opacity-0"}`}>
            {PROJECTS.map((p) => <img key={p.slug} src={img(p.slug)} alt="" className={`absolute left-0 top-0 aspect-[4/3] w-full border-4 border-paper object-cover shadow-[0_24px_60px_rgba(15,28,49,.3)] transition-opacity duration-300 ${hover === p.slug ? "opacity-100" : "opacity-0"}`} />)}
            {hp?.rendering && <span className="absolute left-2 top-2 bg-ink/75 px-2 py-0.5 text-[13px] text-paper">Rendering</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 4 — commercial space, measured: real total space per property, bars drawn to scale */
function Leasing() {
  const ref = useInView<HTMLElement>();
  const list = PROJECTS.filter((p) => p.sqft).sort((a, b) => b.sqft! - a.sqft!);
  const max = list[0]!.sqft!;
  return (
    <section ref={ref} id="leasing" className="grid-night relative overflow-hidden bg-ink py-20 text-paper md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="rv">
          <p className="kicker text-flare">Commercial · Now leasing</p>
          <h2 className="mt-4 max-w-[14ch] text-[36px] md:text-[52px]">Space for your business, <span className="text-flare">measured.</span></h2>
          <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.7] text-fog">We build and manage retail, industrial and office space, prioritizing the user experience. Seven properties are leasing now.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><a href="#contact" className="btn btn-rust">Leasing enquiry</a></Magnetic>
            <a href={FACTS.phoneHref} className="btn btn-line-light">Call {FACTS.phone}</a>
          </div>
        </div>
        <ul className="grid gap-5">
          {list.map((p, i) => (
            <li key={p.slug} className="rv" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-[22px] md:text-[24px]">{p.name}</span>
                <span className="tnum text-[16px] font-semibold text-paper">{p.size}</span>
              </div>
              <div className="mt-2 h-[10px] bg-paper/10"><div className="bar h-full bg-flare" style={{ ["--w" as string]: String(p.sqft! / max), transitionDelay: `${200 + i * 90}ms` }} /></div>
              <p className="mt-1.5 text-[15px] text-fog">{p.place}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 5 — contact */
function Contact() {
  const ref = useInView<HTMLElement>();
  const { state, send } = useContact();
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    send(Object.fromEntries(f.entries()));
  };
  const field = "mt-2 block w-full border border-ink/35 bg-paper px-4 py-3 text-[17px] text-ink outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/25";
  return (
    <section ref={ref} id="contact" className="grid-paper relative bg-vellum py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="rv">
          <p className="kicker text-rust-d">Contact</p>
          <h2 className="mt-4 max-w-[13ch] text-[36px] text-ink md:text-[52px]">Let's start <span className="text-navy">the drawing.</span></h2>
          <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.7] text-quiet">Owners, partners, buyers and tenants: tell us what you're looking for and our team will get back to you.</p>
          <dl className="mt-8 grid gap-5 text-[17px]">
            <div><dt className="kicker text-quiet">Office</dt><dd className="mt-1 text-ink"><a href={FACTS.mapUrl} target="_blank" rel="noopener" className="no-underline hover:text-rust-d">{FACTS.street}<br />{FACTS.city} {FACTS.postal}</a></dd></div>
            <div><dt className="kicker text-quiet">Phone</dt><dd className="mt-1"><a href={FACTS.phoneHref} className="tlink text-ink">{FACTS.phone}</a></dd></div>
            <div><dt className="kicker text-quiet">Email</dt><dd className="mt-1"><a href={`mailto:${FACTS.email}`} className="tlink break-all text-ink">{FACTS.email}</a></dd></div>
          </dl>
        </div>
        <form onSubmit={submit} className="rv ticks border border-navy/25 bg-paper p-6 md:p-9" noValidate={false}>
          {state === "done" ? (
            <div role="status" className="py-10">
              <Mark className="h-12 w-auto text-navy" />
              <p className="mt-5 font-display text-[30px] text-ink">Thank you, it's on our desk.</p>
              <p className="mt-2 text-[17px] text-quiet">Our team will reply soon. For anything urgent, call {FACTS.phone}.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-[15px] font-semibold text-ink">Name<input name="name" required autoComplete="name" className={field} /></label>
              <label className="text-[15px] font-semibold text-ink">Phone <span className="font-normal text-quiet">(optional)</span><input name="phone" type="tel" autoComplete="tel" className={field} /></label>
              <label className="text-[15px] font-semibold text-ink sm:col-span-2">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
              <label className="text-[15px] font-semibold text-ink sm:col-span-2">How can we help?<textarea name="message" required rows={5} className={field} placeholder="A home, a commercial space, a rental, or a partnership" /></label>
              <label className="absolute -left-[9999px]" aria-hidden="true">Company website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <Magnetic><button type="submit" disabled={state === "sending"} className="btn btn-navy disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button></Magnetic>
                {state === "error" && <p role="alert" className="text-[16px] font-semibold text-rust-d">That didn't go through. Please call {FACTS.phone} or email us.</p>}
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <Layout>
      <Hero />
      <Company />
      <Divisions />
      <Projects />
      <Leasing />
      <Contact />
    </Layout>
  );
}
