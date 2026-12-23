// Every fact on this site comes from the old previews (legacy branch: src/lib/projects.ts and
// src/lib/site.ts, scraped from oviedoproperties.com). Nothing invented: no reviews, no stats,
// no prices. Where the source disagrees with itself (BridgeCity 964 vs 967 homes, Altus "Now Selling"
// vs "Completed and Sold") the number or label is left out or the plainer fact is used.

export const FACTS = {
  name: "Oviedo Properties",
  tagline: "Crafting Quality, Creating Legacy",
  phone: "778.218.2662",
  phoneHref: "tel:+17782182662",
  email: "info@oviedoproperties.com",
  street: "101-8310 130th Street",
  city: "Surrey, BC, Canada",
  postal: "V3W 8J9",
  mapUrl: "https://www.google.com/maps?q=101-8310+130th+Street+Surrey+BC+V3W+8J9",
  about:
    "Oviedo Properties is an integrated development and construction company based in Surrey, British Columbia. Specializing in the investment, development, and management of diverse commercial, residential, and rental properties, we are dedicated to creating innovative and sustainable real estate solutions.",
};

export const DIVISIONS = [
  { key: "residential", title: "Residential Development", body: "We build more than homes, we create spaces for lasting memories, designed to stand the test of time.", href: "/residential" },
  { key: "commercial", title: "Commercial Development", body: "We specialize in building quality and managing retail, industrial, and office spaces, prioritizing the user experiences.", href: "/commercial" },
  { key: "rental", title: "Rental Properties", body: "We offer rental homes in desirable neighborhoods, managed by our dedicated in-house team.", href: "/rental" },
] as const;

// The four things the company says it does, in its own words ("investment, development, and management";
// "development and construction company").
export const STAGES = [
  { n: "01", t: "Invest", d: "Investment in commercial, residential and rental property." },
  { n: "02", t: "Develop", d: "Innovative and sustainable real estate solutions." },
  { n: "03", t: "Build", d: "Development and construction in one company." },
  { n: "04", t: "Manage", d: "Rental homes run by our dedicated in-house team." },
] as const;

export type Kind = "residential" | "commercial" | "rental";
export type Status = "Coming soon" | "Now selling" | "Now leasing" | "Completed";
export type Project = {
  slug: string;
  name: string;
  kinds: Kind[];
  status: Status;
  type?: string;
  size?: string; // homes or total space, as written on the client's site
  sqft?: number; // commercial total space, for the leasing chart
  place?: string; // only where the client's own text names it
  teaser: string;
  url?: string;
  rendering?: boolean; // image is an architectural rendering, not a photo
};

export const PROJECTS: Project[] = [
  { slug: "oviedo-towers-surrey", name: "Oviedo Towers Surrey", kinds: ["residential"], status: "Coming soon", type: "Mixed use", size: "Over 2,000 residential units", teaser: "New mixed-use development: four towers with 2,000 homes, hotel, offices, and retail space in a vibrant urban hub.", rendering: true },
  { slug: "bridgecity", name: "BridgeCity", kinds: ["residential"], status: "Now selling", type: "Residential concrete tower", teaser: "A community of new homes that bridge the gap between cities, neighbourhoods and families.", url: "https://livebridgecity.com/", rendering: true },
  { slug: "harth", name: "Harth", kinds: ["residential"], status: "Coming soon", type: "Multi-phase 5–6 storey wood frame", size: "403 units", place: "Newton, Surrey", teaser: "Residential condos and commercial spaces coming to Newton's heart, 128 Street & 64 Avenue.", rendering: true },
  { slug: "oviedo-fraser", name: "Oviedo Fraser", kinds: ["residential"], status: "Coming soon", type: "Residential concrete tower", size: "Over 200 units", place: "Surrey", teaser: "Modern high-rise with 200+ units steps from Surrey SkyTrain.", rendering: true },
  { slug: "george", name: "George", kinds: ["residential"], status: "Coming soon", type: "Concrete high-rise", size: "166 condos + main-floor retail", teaser: "A contemporary residential tower combining urban living with convenient retail offerings.", rendering: true },
  { slug: "ackroyd", name: "Ackroyd", kinds: ["residential"], status: "Coming soon", type: "Mixed-use concrete tower", size: "Over 156 units", teaser: "A new 14-storey mixed-use residential tower in a transit-connected location.", rendering: true },
  { slug: "white-birch", name: "White Birch", kinds: ["residential", "rental"], status: "Coming soon", type: "6-storey wood frame", size: "80 rental units", place: "White Rock", teaser: "80 rental units coming soon to White Rock.", rendering: true },
  { slug: "maple", name: "Maple", kinds: ["residential"], status: "Coming soon", type: "6-storey building", place: "White Rock", teaser: "A brand-new 6-storey residential building at 1589 Maple Street in White Rock.", rendering: true },
  { slug: "altus", name: "Altus", kinds: ["residential", "rental"], status: "Completed", type: "Concrete high-rise", size: "126 condos", teaser: "A 12-storey concrete high-rise with 126 contemporary residences and panoramic views.", url: "https://www.altuswhiterock.com" },
  { slug: "the-heights", name: "The Heights", kinds: ["residential", "rental"], status: "Completed", type: "Residential", size: "28 units", teaser: "Modern two- and three-bedroom rental apartments you can call home." },
  { slug: "eaton-square", name: "Eaton Square", kinds: ["residential"], status: "Completed", type: "Wood", size: "46 townhomes", teaser: "Modern strata townhomes near highways, parks, Scott Road SkyTrain and schools.", url: "https://eatonliving.ca/" },
  { slug: "earls-court", name: "Earl's Court", kinds: ["residential"], status: "Completed", type: "Townhomes", size: "14 townhouse units", teaser: "Fourteen townhomes with exceptional convenience and oceanfront living." },
  { slug: "dorset-gardens", name: "Dorset Gardens", kinds: ["residential"], status: "Completed", type: "Townhomes", size: "9 townhouse units", teaser: "A stylish combination of exceptional convenience and oceanfront living." },
  { slug: "camden-corner", name: "Camden Corner", kinds: ["residential"], status: "Completed", type: "Townhomes", size: "5 townhouse units", teaser: "Spacious oceanfront homes with exceptional convenience." },
  { slug: "avonlea", name: "Avonlea", kinds: ["residential"], status: "Completed", type: "Townhomes", size: "5 townhouse units", place: "White Rock", teaser: "Spacious homes overlooking the ocean in sunny White Rock." },
  { slug: "devon-place", name: "Devon Place", kinds: ["residential"], status: "Completed", type: "Townhomes", size: "5 townhouse units", teaser: "A townhouse complex that balances beauty and functionality." },
  { slug: "valley-centre-mall", name: "Valley Centre Mall", kinds: ["commercial"], status: "Now leasing", size: "84,265 sq ft", sqft: 84265, place: "Langley City", teaser: "High visibility, ample parking and easy access." },
  { slug: "london-station", name: "London Station", kinds: ["commercial"], status: "Now leasing", size: "79,000 sq ft", sqft: 79000, place: "Surrey Central", teaser: "A desirable strip mall with great exposure, by car or on foot, seven days a week." },
  { slug: "newton-landmark", name: "Newton Landmark", kinds: ["commercial"], status: "Now leasing", size: "64,181 sq ft", sqft: 64181, place: "Newton, Surrey", teaser: "A stone's throw from major retail and grocery stores, coffee shops and restaurants." },
  { slug: "king-george-plaza", name: "King George Plaza", kinds: ["commercial"], status: "Now leasing", size: "23,500 sq ft", sqft: 23500, place: "King George Blvd, Surrey", teaser: "On busy King George Blvd, near Newton and City Centre, with future SkyTrain access." },
  { slug: "ackroyd-place", name: "Ackroyd Place", kinds: ["commercial"], status: "Now leasing", size: "14,588 sq ft", sqft: 14588, place: "Richmond", teaser: "High-visibility retail, monitored parking and transit access." },
  { slug: "84-and-scott", name: "84 and Scott", kinds: ["commercial"], status: "Now leasing", size: "9,426 sq ft", sqft: 9426, place: "Surrey / Delta border", teaser: "Right on the corner of 84th and Scott Road, easy to reach from Surrey and Delta." },
  { slug: "george-street", name: "George Street", kinds: ["commercial"], status: "Now leasing", size: "8,398 sq ft", sqft: 8398, place: "White Rock", teaser: "A classic, well-maintained older building and a White Rock mainstay." },
];

export const img = (slug: string) => `/images/projects/oviedo-${slug}.webp`;

export const MENU = [
  { href: "/residential", label: "Residential" },
  { href: "/commercial", label: "Commercial" },
  { href: "/rental", label: "Rental" },
  { href: "/company", label: "Company" },
  { href: "/customer-care", label: "Customer Care" },
  { href: "/contact", label: "Contact" },
] as const;
