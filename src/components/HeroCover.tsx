import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";

// Hero工廠 H10 Editorial Cover. The transparent header (84px) floats over the stage, so the stage includes it:
// +84 on every target: phone max(440, min(560, 100svh-204)), tablet min(70svh, 640), desktop min(80svh, 750), laptop also <= 100svh-148 so the next section peeks.
const HERO_H =
  "h-[max(524px,min(644px,calc(100svh-120px)))] md:h-[calc(min(70svh,640px)+84px)] lg:h-[max(544px,min(calc(80svh+84px),834px,calc(100svh-64px)))]";

const IMG = (p: string) => `https://oviedoproperties.com/wp-content/uploads/${p}`;

/* issue strip shown at the top of every cover */
function Strip({ no, left, right }: { no: string; left: string; right: string }) {
  return (
    <div
      data-hero-in
      className="flex items-center justify-between gap-4 border-b border-white/30 pb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/80 md:text-[11px]"
    >
      <span className="flex items-center gap-4">
        <span className="font-heading text-sm normal-case italic tracking-normal text-[var(--gold)] md:text-base">
          {no}
        </span>
        <span className="hidden sm:inline">{left}</span>
      </span>
      <span>{right}</span>
    </div>
  );
}

function PhotoCover({
  no,
  left,
  right,
  kicker,
  title,
  caption,
  children,
}: {
  no: string;
  left: string;
  right: string;
  kicker: string;
  title: ReactNode;
  caption: string;
  children: ReactNode;
}) {
  return (
    <div className="container-wide flex h-full flex-col pb-20 pt-[100px] text-white md:pb-24">
      <Strip no={no} left={left} right={right} />
      <div className="mt-auto max-w-4xl">
        <p data-hero-in className="eyebrow !text-[var(--gold)]">
          {kicker}
        </p>
        <h2
          data-hero-title
          className="mt-5 font-heading text-[clamp(38px,7vw,104px)] leading-[0.98] tracking-tight [@media(max-height:820px)]:text-[clamp(38px,5.6vw,80px)]"
        >
          {title}
        </h2>
        <div
          data-hero-in
          className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-sm leading-relaxed text-white/80 md:text-base [@media(max-height:700px)]:hidden">
            {caption}
          </p>
          <div className="flex flex-wrap gap-3">{children}</div>
        </div>
      </div>
    </div>
  );
}

const COVER_LINES = [
  ["967", "new homes now selling at BridgeCity"],
  ["126", "concrete residences complete at Altus"],
  ["2,000", "homes planned at Oviedo Towers Surrey"],
] as const;

const SLIDES: HeroSlide[] = [
  {
    kind: "designed",
    canvas: "none",
    reveal: "fade",
    textFx: "lines",
    content: (
      <div className="container-wide flex h-full flex-col pb-20 pt-[100px] text-white md:pb-24">
        <Strip no="No. 01" left="Residential · Commercial · Rental" right="Surrey, BC" />
        <p
          aria-hidden
          data-hero-in
          className="mt-3 select-none font-heading text-[clamp(64px,18vw,248px)] font-bold leading-[0.82] tracking-[-0.04em] text-[var(--gold)] [@media(max-height:900px)]:text-[clamp(64px,13vw,170px)] [@media(max-height:700px)]:text-[clamp(56px,15vw,120px)]"
        >
          Oviedo
        </p>
        <div className="mt-auto grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h1
              data-hero-title
              className="font-heading text-[clamp(34px,4.6vw,64px)] leading-[1.04] tracking-tight"
            >
              Crafting quality.
              <br />
              <span className="italic text-[var(--gold)]">Creating legacy.</span>
            </h1>
            <p
              data-hero-in
              className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 md:text-base [@media(max-height:700px)]:hidden"
            >
              Premium residential, commercial and rental real estate, designed, built and managed by
              one Surrey-based team.
            </p>
            <div data-hero-in className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-gold">
                Book Consultation <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/residential" className="btn-ghost-light">
                Explore Portfolio
              </Link>
            </div>
          </div>
          <ul data-hero-in className="hidden border-l border-white/25 pl-8 lg:block">
            <li className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/60">
              In this issue
            </li>
            {COVER_LINES.map(([n, t]) => (
              <li
                key={n}
                className="flex items-baseline gap-4 border-b border-white/15 py-3 last:border-0"
              >
                <span className="w-24 shrink-0 font-heading text-3xl text-[var(--gold)]">{n}</span>
                <span className="text-sm leading-snug text-white/85">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ),
  },
  {
    kind: "photo",
    src: IMG("2025/05/Bridgecity_Detail.jpg"),
    alt: "BridgeCity by Oviedo, Surrey",
    reveal: "zoom",
    textFx: "blur",
    content: (
      <PhotoCover
        no="No. 02"
        left="Cover story · Now selling"
        right="BridgeCity"
        kicker="Now Selling"
        title={
          <>
            967 homes.
            <br />
            <span className="italic text-[var(--gold)]">One neighbourhood.</span>
          </>
        }
        caption="BridgeCity by Oviedo, a new community that bridges cities, neighbourhoods and families."
      >
        <Link to="/projects/$slug" params={{ slug: "bridgecity" }} className="btn-gold">
          See BridgeCity <ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link to="/contact" className="btn-ghost-light">
          Book a Viewing
        </Link>
      </PhotoCover>
    ),
  },
  {
    kind: "photo",
    src: IMG("2025/04/Altus_Detail.jpg"),
    alt: "Altus concrete high-rise residences",
    reveal: "shutters",
    textFx: "words",
    content: (
      <PhotoCover
        no="No. 03"
        left="Track record · Completed"
        right="Altus"
        kicker="Completed & Sold"
        title={
          <>
            Built, finished <span className="italic text-[var(--gold)]">and sold.</span>
          </>
        }
        caption="Altus: a 12-storey concrete high-rise with 126 residences and ocean or mountain views from every home."
      >
        <Link to="/projects/$slug" params={{ slug: "altus" }} className="btn-gold">
          View Altus <ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link to="/residential" className="btn-ghost-light">
          All Residential
        </Link>
      </PhotoCover>
    ),
  },
  {
    kind: "photo",
    src: IMG("2025/05/Oviedo-Towers-Surrey_Detail.jpg"),
    alt: "Oviedo Towers Surrey mixed-use development",
    reveal: "diagonal",
    textFx: "chars",
    content: (
      <PhotoCover
        no="No. 04"
        left="Next issue · Coming soon"
        right="Oviedo Towers"
        kicker="Coming Soon"
        title={
          <>
            Four towers. <span className="italic text-[var(--gold)]">2,000 homes.</span>
          </>
        }
        caption="Homes, a hotel, offices and retail in one new urban hub for Surrey. Register early for first access."
      >
        <Link to="/contact" className="btn-gold">
          Register Interest <ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link
          to="/projects/$slug"
          params={{ slug: "oviedo-towers-surrey" }}
          className="btn-ghost-light"
        >
          Project Details
        </Link>
      </PhotoCover>
    ),
  },
];

export function HeroCover() {
  return (
    <HeroStage
      slides={SLIDES}
      className={`bg-primary ${HERO_H}`}
      overlay="linear-gradient(180deg, rgba(12,16,26,.62) 0%, rgba(12,16,26,.25) 38%, rgba(12,16,26,.88) 100%)"
      designedBg="radial-gradient(90% 70% at 85% 15%, rgba(213,166,70,.16) 0%, transparent 60%), repeating-linear-gradient(90deg, rgba(255,255,255,.035) 0 1px, transparent 1px 160px), linear-gradient(160deg, #1d2735 0%, #141b26 60%, #0f141d 100%)"
      accent="#d5a646"
    />
  );
}
