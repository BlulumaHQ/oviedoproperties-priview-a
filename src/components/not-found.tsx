import { Link } from "@tanstack/react-router";
import { MARK, MARK_VIEWBOX } from "@/lib/logo-paths";
import { FACTS } from "@/lib/facts";

// 404: an empty drawing sheet. The mark is only pencilled in, because nothing has been built here.
export function NotFound() {
  return (
    <section className="grid-paper relative overflow-hidden bg-vellum">
      <div className="wrap grid items-center gap-10 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <p className="kicker text-rust-d">Error 404 · Sheet not found</p>
          <h1 className="mt-4 max-w-[14ch] text-[42px] text-ink md:text-[64px]">Nothing has been <span className="text-navy">built here yet.</span></h1>
          <p className="mt-5 max-w-[46ch] text-[18px] text-quiet">
            The page you were looking for isn't on our drawings. Start again from the homepage, or call us at <a href={FACTS.phoneHref} className="tlink text-ink">{FACTS.phone}</a>.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-navy">Back to the homepage</Link>
            <a href={`mailto:${FACTS.email}`} className="btn btn-line">Email our team</a>
          </div>
        </div>
        <div className="ticks relative border border-navy/25 bg-paper/70 p-8 md:p-12" aria-hidden="true">
          <svg viewBox={MARK_VIEWBOX} className="mx-auto h-auto w-[70%]" fill="none" stroke="#00306B" strokeOpacity=".5" strokeWidth="1.4" strokeDasharray="6 5">
            {MARK.map((d, i) => <path key={i} d={d} />)}
          </svg>
          <div className="mt-8 grid grid-cols-3 border border-navy/25 text-[14px] text-quiet">
            <span className="border-r border-navy/20 px-3 py-2">Sheet 404</span>
            <span className="border-r border-navy/20 px-3 py-2">Status: blank</span>
            <span className="px-3 py-2">Scale 1:1</span>
          </div>
        </div>
      </div>
    </section>
  );
}
