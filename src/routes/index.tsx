import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sofa,
  Lamp,
  ChefHat,
  ShowerHead,
  Compass,
  Quote,
  MapPin,
  Users,
  Building2,
  Award,
  Sparkles,
  Mail,
  Trees,
  ExternalLink,
  Armchair,
  Bed,
  UtensilsCrossed,
  Palette,
  Baby,
  Home,
  Lightbulb,
  Flower2,
  DoorOpen,
  Star,
} from "lucide-react";
import hometownLogo from "@/assets/hometown-logo.jpg";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import heroImg from "@/assets/hero-living.jpg";
import furniture1 from "@/assets/furniture-1.jpg";
import kitchen1 from "@/assets/kitchen-1.jpg";
import bedroom1 from "@/assets/bedroom-1.jpg";
import decor1 from "@/assets/decor-1.jpg";
import kids1 from "@/assets/kids-1.jpg";
import dining1 from "@/assets/dining-1.jpg";
import roomEmpty from "@/assets/room-empty.jpg";
import roomFilled from "@/assets/room-filled.jpg";
import officeLobby from "@/assets/office/lobby.webp";
import officeLibrary from "@/assets/office/library.webp";
import officeWaiting from "@/assets/office/waiting-area.webp";
import officeWorkspace from "@/assets/office/workspace.webp";
import officeLongTable from "@/assets/office/long-table.webp";
import officeShowroom from "@/assets/office/showroom.webp";
import officeSpace from "@/assets/office/office-space.webp";
import officeTableTop from "@/assets/office/table-top.webp";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BeforeAfterCompare } from "@/components/site/BeforeAfterCompare";

const stats = [
  { v: "13", l: "Stores", icon: Building2 },
  { v: "12", l: "Cities", icon: MapPin },
  { v: "2.6 Lakh+", l: "Sq. Ft. Retail Space", icon: Sparkles },
  { v: "15 Mn+", l: "Customers", icon: Users },
  { v: "400+", l: "Employees", icon: Award },
];

const offerings = [
  {
    icon: Sofa,
    title: "Furniture",
    desc: "A perfect blend of design and function — modern, rustic or traditional, there's something for every taste.",
    img: furniture1,
  },
  {
    icon: Lamp,
    title: "Homeware",
    desc: "Globally inspired pieces to set the perfect table and add a spotlight to your dining and living spaces.",
    img: decor1,
  },
  {
    icon: Sparkles,
    title: "Home Décor",
    desc: "From modern to minimalistic, styles as unique as you — for that bohemian corner or an edgy console.",
    img: decor1,
  },
  {
    icon: Compass,
    title: "Home Interiors",
    desc: "Personal interiors designed by our experts, delivered with rigorous quality checks and transparent prices.",
    img: dining1,
  },
  {
    icon: ShowerHead,
    title: "Kid's Room",
    desc: "Smartsters — where design meets child development for imaginative, creative spaces.",
    img: kids1,
  },
  {
    icon: ChefHat,
    title: "Modular Kitchen",
    desc: "Aesthetic yet functional kitchens, brought to life by our in-house interior designers.",
    img: kitchen1,
  },
];

const journey = [
  {
    year: "2007",
    title: "Where it began",
    text: "Opened our first store in Noida as a one-stop home solutions destination.",
  },
  {
    year: "2016",
    title: "Going omni-channel",
    text: "Extended HomeTown online to bring the showroom experience to every Indian home.",
  },
  {
    year: "Today",
    title: "India-wide presence",
    text: "13 stores across 12 cities, 2.6 Lakh+ sq. ft. of retail, 15 Mn+ customers served, 400+ employees.",
  },
];

const marqueeItems: { label: string; icon: typeof Sofa }[] = [
  { label: "Furniture", icon: Sofa },
  { label: "Modular Kitchens", icon: ChefHat },
  { label: "Wardrobes", icon: DoorOpen },
  { label: "Home Décor", icon: Flower2 },
  { label: "Homeware", icon: UtensilsCrossed },
  { label: "Smartsters Kids' Rooms", icon: Baby },
  { label: "Home Interiors", icon: Home },
  { label: "Furnishings", icon: Bed },
  { label: "Lighting", icon: Lightbulb },
  { label: "Dinnerware", icon: Palette },
  { label: "Seating", icon: Armchair },
];

const heroBanners = [heroImg, furniture1, dining1, bedroom1, decor1];
const officeBanners = [
  officeLobby,
  officeLibrary,
  officeWaiting,
  officeLongTable,
  officeShowroom,
  officeWorkspace,
  officeSpace,
  officeTableTop,
];

function TypewriterPill({
  prefix,
  text,
  speed = 55,
  delay = 900,
}: {
  prefix: string;
  text: string;
  speed?: number;
  delay?: number;
}) {
  const [display, setDisplay] = useState(prefix);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const start = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplay(prefix + text.slice(0, i + 1));
        i += 1;
        if (i > text.length) {
          clearInterval(interval);
          setTimeout(() => setShowCursor(false), 1200);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(start);
  }, [prefix, text, speed, delay]);

  return (
    <span>
      {display}
      <span
        aria-hidden
        className={`ml-0.5 inline-block h-3 w-0.5 align-middle bg-orange-soft transition-opacity ${showCursor ? "animate-pulse" : "opacity-0"}`}
      />
    </span>
  );
}

export function Index() {
  const [email, setEmail] = useState("");
  const [bannerIdx, setBannerIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setBannerIdx((i) => (i + 1) % heroBanners.length), 5000);
    return () => clearInterval(id);
  }, []);

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("Thanks! You're subscribed to HomeTown updates.");
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-brown-deep">
        {/* Rotating background banners */}
        {heroBanners.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            width={1920}
            height={1080}
            className={`absolute inset-0 -z-20 h-full w-full object-cover transition-all duration-[1400ms] ease-out ${i === bannerIdx ? "opacity-100 scale-105" : "opacity-0 scale-100"}`}
          />
        ))}
        {/* Cinematic gradient wash */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brown-deep/95 via-brown-deep/75 to-primary/50" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(255,180,120,0.28),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(0,0,0,0.55),transparent_60%)]" />
        {/* Subtle grain / decorative rings */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[520px] w-[520px] rounded-full border border-cream/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[380px] w-[380px] rounded-full border border-cream/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 bottom-16 -z-10 h-[260px] w-[260px] rounded-full bg-primary/20 blur-3xl"
        />

        <div className="mx-auto grid max-w-[92rem] gap-8 px-6 py-12 md:grid-cols-12 md:py-16 lg:px-10 lg:py-20">
          <div className="md:col-span-8">
            {/* Brand bar */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-cream/25 bg-cream/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cream backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-orange-soft" />
                <TypewriterPill
                  prefix="India's Home Retail Pioneer — "
                  text="Crafting Homes for 18+ Years"
                />
              </span>
            </div>

            {/* Wordmark headline */}
            <div className="mt-5">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden
                  className="hidden h-px w-16 bg-gradient-to-r from-orange-soft to-transparent md:block"
                />
                <p className="font-display text-shimmer text-sm uppercase tracking-[0.5em] md:text-base">
                  HomeTown
                </p>
              </div>

              <h1 className="font-display mt-2 text-4xl font-bold leading-[0.95] text-cream md:text-6xl lg:text-7xl">
                Elevating <span className="italic text-orange-soft">your home</span>,
                <br />
                <span className="relative inline-block">
                  in your style.
                  <span
                    aria-hidden
                    className="absolute -bottom-2 left-0 h-1.5 w-full rounded-full bg-gradient-to-r from-primary via-orange-soft to-transparent"
                  />
                </span>
              </h1>
            </div>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-cream/85 md:text-base">
              From meticulously crafted furniture to modular kitchens and curated décor, our aim is
              simple: add your unique style to your home.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/what-we-do"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-warm transition hover:bg-primary/90 hover:gap-3"
              >
                Explore What We Do{" "}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/stores"
                className="inline-flex items-center gap-2 rounded-full border border-cream/40 bg-cream/10 px-6 py-3 text-sm font-semibold text-cream backdrop-blur transition hover:bg-cream/20"
              >
                <MapPin className="h-4 w-4" /> Find a Store
              </Link>

              {/* Slide indicators */}
              <div
                className="ml-2 flex items-center gap-1.5"
                role="tablist"
                aria-label="Hero slides"
              >
                {heroBanners.map((_, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={i === bannerIdx}
                    aria-label={`Show slide ${i + 1}`}
                    onClick={() => setBannerIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${i === bannerIdx ? "w-8 bg-orange-soft" : "w-3 bg-cream/40 hover:bg-cream/70"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Signature card */}
          <div className="hidden md:col-span-4 md:flex md:items-end">
            <div className="w-full rounded-3xl border border-cream/15 bg-brown-deep/40 p-5 backdrop-blur-md shadow-warm">
              <div className="flex items-center justify-between border-b border-cream/15 pb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/70">
                <span>At a glance</span>
                <span className="text-orange-soft">India</span>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-cream">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-cream/60">Stores</dt>
                  <dd className="font-display text-2xl font-bold text-orange-soft">13</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-cream/60">Cities</dt>
                  <dd className="font-display text-2xl font-bold text-orange-soft">12</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-cream/60">
                    Retail sq. ft.
                  </dt>
                  <dd className="font-display text-xl font-bold">2.6 L+</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-cream/60">
                    Customers
                  </dt>
                  <dd className="font-display text-xl font-bold">15 Mn+</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Bottom fade into marquee */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-brown-deep"
        />
      </section>

      {/* MARQUEE — gradient brand ribbon with varied icons */}
      <section className="relative border-y border-primary/40 bg-gradient-to-r from-brown-deep via-primary to-brown-deep text-primary-foreground">
        <div className="marquee-mask overflow-hidden py-3">
          <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((item, i) => {
              const Icon = item.icon;
              return (
                <span key={i} className="font-display flex items-center gap-3 text-base md:text-lg">
                  <Icon className="h-5 w-5 text-orange-soft" />
                  <span className="tracking-wide">{item.label}</span>
                  <span className="text-orange-soft/70">✦</span>
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section
        id="who-we-are"
        className="relative overflow-hidden border-b border-cream-deep bg-gradient-to-br from-background via-cream-deep to-accent/20 py-20 lg:py-24"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 bottom-20 h-72 w-72 rounded-full bg-orange-soft/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/80 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-primary backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" /> Who We Are
              </span>
              <h2 className="font-display mt-4 text-4xl font-semibold text-brown-deep md:text-5xl lg:text-6xl">
                HomeTown
              </h2>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-foreground/60">
                A part of Praxis Home Retail
              </p>
              <div className="mt-6 h-1.5 w-24 rounded-full bg-gradient-to-r from-primary via-orange-soft to-primary" />
            </div>
            <div className="lg:col-span-7">
              <p className="text-lg leading-relaxed text-foreground/85">
                Setting down roots in 2007, <strong>HomeTown</strong>, a part of Praxis Home Retail,
                is India's leading omni-channel brand — known for iconic furniture, stylish home
                décor, a wide range of furnishings, and modular services for customers across the
                country.
              </p>
              <p className="mt-5 text-base leading-relaxed text-foreground/75">
                With an unwavering commitment to quality and convenience, HomeTown offers complete
                interior solutions — from modular kitchens and wardrobes to expert consultation that
                brings your vision to life. Whether you're furnishing a new space or giving your
                home a stylish upgrade, our curated collections and tailored services ensure a
                seamless, hassle-free experience.
              </p>
              <Link
                to="/about"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary transition hover:gap-3 hover:bg-primary/20"
              >
                Learn more about our story{" "}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* HomeTown by the Numbers */}
          <div className="mt-16">
            <div className="mb-8 flex flex-col items-center text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/80 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-primary backdrop-blur">
                <Building2 className="h-3.5 w-3.5" /> HomeTown by the Numbers
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
              {stats.map((s) => (
                <div
                  key={s.l}
                  className="group relative overflow-hidden rounded-2xl border border-cream-deep bg-background/80 p-5 text-center shadow-soft backdrop-blur transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-warm"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-orange-soft to-primary opacity-70"
                  />
                  <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-orange-soft/25 text-primary transition group-hover:scale-110">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div className="font-display mt-3 text-3xl font-bold text-brown-deep md:text-4xl">
                    {s.v}
                  </div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brown md:text-xs">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REDESIGN EMPTY SPACES — BEFORE/AFTER */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Redesign Empty Spaces
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-brown-deep md:text-5xl">
              From bare walls to a home that feels like you
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-foreground/75">
              Drag the slider to see how a complete room can be filled with HomeTown furniture and
              décor — sofas, tables, lighting, art and the little touches that turn a space into a
              home.
            </p>
          </div>
          <BeforeAfterCompare
            beforeSrc={roomEmpty}
            afterSrc={roomFilled}
            beforeAlt="Empty unfurnished room"
            afterAlt="Same room fully furnished by HomeTown"
          />
          <p className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-foreground/60">
            ← Drag to compare →
          </p>
        </div>
      </section>

      {/* HOMETOWN BRAND INTRO */}
      <section className="bg-gradient-to-br from-cream-deep via-background to-accent/40 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-5 md:items-center">
          <div className="md:col-span-2">
            <div className="overflow-hidden rounded-3xl border border-cream-deep bg-card p-6 shadow-warm">
              <img
                src={hometownLogo}
                alt="HomeTown — The Art of Better Living"
                className="mx-auto h-auto w-full max-w-[260px] object-contain"
              />
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Our Brand
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-brown-deep md:text-4xl">
              HomeTown — The Art of Better Living
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/80 md:text-lg">
              <strong>HomeTown</strong> is the flagship retail brand of Praxis Home Retail Limited
              and one of India's most loved omni-channel destinations for furniture, home décor,
              modular kitchens, wardrobes and complete interior solutions. From the smallest accent
              piece to a fully designed home, HomeTown brings together quality craftsmanship,
              transparent pricing and a curated style edit — all under one roof, online and offline.
            </p>
            <a
              href="https://www.hometown.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-warm transition hover:bg-primary/90 hover:gap-3"
            >
              Visit hometown.in <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* OUR OFFICE — A WOODED WONDERLAND */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              <Trees className="h-4 w-4" /> Our Office
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold text-brown-deep md:text-5xl">
              HomeTown's Mumbai office is a wooded wonderland for its employees
            </h2>
            <p className="mt-4 text-lg italic text-foreground/75">
              Craft, design and efficacy converge in Samira Rathod Design Associates' plan for the
              furniture chain's office.
            </p>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-foreground/60">
              By Devyani Jayakar · Photography by Pankaj Anand · As featured in Architectural Digest
            </p>
          </div>

          <div className="marquee-mask mb-8 overflow-hidden">
            <div className="animate-marquee-slow flex w-max gap-6">
              {[...officeBanners, ...officeBanners].map((src, i) => (
                <div
                  key={i}
                  className="h-64 w-[420px] overflow-hidden rounded-3xl shadow-warm md:h-80 md:w-[560px]"
                >
                  <img
                    src={src}
                    alt="HomeTown Mumbai office"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div className="space-y-5 text-foreground/85 leading-relaxed">
              <p>
                Designed by Samira Rathod of Samira Rathod Design Associates, HomeTown's
                10,000-square-foot Mumbai office is a workspace that feels more like a living park
                than a corporate floor. Rathod, known for her relentless focus on function over
                meaningless decoration, approached the project with a clear brief: keep it simple,
                flexible, and easy to change — everything must be movable, reusable, and encourage
                spontaneous collaboration rather than assigned desks.
              </p>
              <p>
                The result is a maze-like interior where corridors meander, pause spaces invite
                exploration, and departments function as independent little offices. A central
                "park" or courtyard, dotted with vertical pillars standing like trees, can gather up
                to 100 people. Projectors cast green grass and blue skies on the floor and walls,
                blurring the line between indoors and a sunlit garden.
              </p>
              <p>
                Almost all furniture was custom-built on site by HomeTown's own furniture wing,{" "}
                <strong>The Big Piano</strong>. Every table is different: one features in-built
                lights and vertical privacy partitions, another for the Chairman is in acrylic, and
                the design department's table has multiple drawers opening in varied ways to store
                fabric and leather samples.
              </p>
            </div>
            <div className="space-y-5 text-foreground/85 leading-relaxed">
              <p>
                The joinery is exquisite, and Rathod's philosophy shines through —{" "}
                <em>
                  "the inside and underbelly of a piece of furniture should be just as beautiful as
                  that which is seen all the time."
                </em>
              </p>
              <p>
                Chunky structural columns were turned into soundproof phone booths clad in cork,
                mirror, and terrazzo, offering privacy for loud conversations or quick huddles.
                Mirrors curve and undulate to play visual tricks, while ribbed glass, polycarbonate,
                and red acrylic add texture to a largely monochromatic shell. Small spurts of colour
                come from products and posters.
              </p>
              <p>
                Light floods in through three-metre-high north- and east-facing windows fitted with
                horizontal wooden louvres. Overhead, clouds made of folded laminate sheets and
                cotton-scrap-filled polycarbonate diffuse bright light. A six-foot-diameter
                spherical pendant lamp hangs like the sun over a central table. No false ceilings
                hide the open wiring — much like the rest of the office, built to evolve.
              </p>
              <p className="font-display text-lg italic text-brown-deep">
                A crafted, engaging, and ever-adaptable space — a quiet statement of HomeTown's own
                aspiration for design-led, soulful furniture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO — flip cards */}
      <section id="what-we-do" className="bg-gradient-to-b from-cream to-cream-deep py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              What We Do
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold text-brown-deep md:text-5xl">
              Complete home solutions, beautifully delivered.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-foreground/75">
              HomeTown stands on three pillars — <em>functionality, style and uniqueness</em> —
              across five complementary offerings. Hover any card to flip it.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            {offerings.map((o) => (
              <Link key={o.title} to="/what-we-do" className="group [perspective:1200px]">
                <div className="relative h-80 w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* Front */}
                  <div className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft [backface-visibility:hidden]">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={o.img}
                        alt={o.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-center p-5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
                        <o.icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display mt-3 text-lg font-semibold text-brown-deep">
                        {o.title}
                      </h3>
                    </div>
                  </div>
                  {/* Back */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-2xl border border-primary/40 bg-gradient-to-br from-primary via-orange-soft to-brown p-6 text-center text-cream shadow-warm [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <o.icon className="h-8 w-8 text-cream" />
                    <h3 className="font-display text-xl font-semibold">{o.title}</h3>
                    <p className="text-sm leading-relaxed text-cream/95">{o.desc}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-cream">
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OUR JOURNEY */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Our Journey
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold text-brown-deep md:text-5xl">
              From Noida 2007 to a nation-wide brand
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {journey.map((j) => (
              <div
                key={j.year}
                className="rounded-2xl border border-cream-deep bg-card p-7 shadow-soft"
              >
                <div className="font-display text-5xl font-bold text-primary">{j.year}</div>
                <h3 className="font-display mt-3 text-xl font-semibold text-brown-deep">
                  {j.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/75">{j.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRESS QUOTE */}
      <section className="bg-brown py-20 text-cream">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Quote className="mx-auto h-10 w-10 text-orange-soft" />
          <blockquote className="font-display mt-6 text-2xl italic leading-snug md:text-4xl">
            "Hometown's Mumbai office feels like a forest retreat hidden in the heart of the city."
          </blockquote>
          <p className="mt-6 text-sm uppercase tracking-[0.3em] text-orange-soft">
            — Architectural Digest
          </p>
        </div>
      </section>

      {/* PHILOSOPHY STRIP — VALUES */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream-deep via-accent/30 to-cream py-20">
        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-orange-soft/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Our Philosophy
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-brown-deep md:text-4xl">
              The values that guide every decision we make
            </h2>
            <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-primary to-orange-soft" />
            <p className="mx-auto mt-4 max-w-2xl text-foreground/75">
              Three simple commitments shape how we design products, serve customers and grow our
              business — every single day.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Users,
                title: "Customer centricity at the core",
                body: "Every product, store layout and service decision begins with the customer. We listen, learn and design for the way Indian families actually live — making the home journey simple, transparent and genuinely delightful.",
                accent: "from-primary to-orange-soft",
              },
              {
                icon: Award,
                title: "Long-term relationships with everyone we touch",
                body: "Customers, employees, suppliers, mall partners and investors — we build relationships that compound over years, rooted in trust, fairness and shared success rather than one-time wins.",
                accent: "from-orange-soft to-brown",
              },
              {
                icon: Sparkles,
                title: "Speed, prudence and positivity in every decision",
                body: "We move fast where it matters, weigh risk with care, and bring an optimistic, can-do energy to challenges — turning ambitious ideas into beautifully delivered outcomes for the home.",
                accent: "from-brown to-primary",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="group relative overflow-hidden rounded-2xl border-2 border-primary/15 bg-card p-7 text-center shadow-soft transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-warm"
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${v.accent}`} />
                <div
                  className={`mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${v.accent} text-cream shadow-warm`}
                >
                  <v.icon className="h-7 w-7" />
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold text-brown-deep">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/75">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative isolate overflow-hidden bg-brown-deep py-20 text-cream">
        <div className="absolute inset-0 -z-10 opacity-20">
          <img src={decor1} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Mail className="mx-auto h-10 w-10 text-orange-soft" />
          <h2 className="font-display mt-4 text-3xl font-semibold md:text-4xl">
            Stay inspired with HomeTown
          </h2>
          <p className="mt-3 text-cream/80">
            Get new collections, design tips and store offers straight to your inbox. No spam —
            unsubscribe anytime.
          </p>
          <form
            onSubmit={onSubscribe}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 rounded-full border border-cream/30 bg-cream/10 px-5 py-3 text-sm text-cream placeholder:text-cream/50 focus:border-orange-soft focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-warm transition hover:bg-primary/90"
            >
              Subscribe <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
