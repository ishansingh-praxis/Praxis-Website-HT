import { Link } from "react-router-dom";
import { ArrowRight, Sofa, Lamp, ChefHat, Home, Layers, Sparkles } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import furnitureImg from "@/assets/furniture-1.jpg";
import decorImg from "@/assets/decor-1.jpg";
import kitchenImg from "@/assets/kitchen-1.jpg";
import bedroomImg from "@/assets/bedroom-1.jpg";
import diningImg from "@/assets/dining-1.jpg";
import kidsImg from "@/assets/kids-1.jpg";
import heroImg from "@/assets/hero-living.jpg";
import homeFurnishingImg from "@/assets/home-furnishing.jpg";
import interiorsImg from "@/assets/interiors-modular.jpg";
import livingRoomImg from "@/assets/cat/living-room.jpg";
import barFurnitureImg from "@/assets/cat/bar-furniture.jpg";
import studyOfficeImg from "@/assets/cat/study-office.jpg";
import shoeRacksImg from "@/assets/cat/shoe-racks.jpg";
import mattressesImg from "@/assets/cat/mattresses.jpg";
import vasesImg from "@/assets/cat/vases-planters.jpg";
import wallDecorImg from "@/assets/cat/wall-decor.jpg";
import candlesImg from "@/assets/cat/candles.jpg";
import cookwareImg from "@/assets/cat/cookware.jpg";
import drinkwareImg from "@/assets/cat/drinkware.jpg";
import gadgetsImg from "@/assets/cat/kitchen-gadgets.jpg";
import servewareImg from "@/assets/cat/serveware.jpg";
import storageImg from "@/assets/cat/storage.jpg";
import tablewareImg from "@/assets/cat/tableware.jpg";
import modularKitchenImg from "@/assets/cat/modular-kitchen.jpg";
import fullHomeImg from "@/assets/cat/full-home.jpg";

type Sub = { name: string; img: string; desc: string };
type Category = {
  icon: typeof Sofa;
  title: string;
  hero: string;
  intro: string;
  subs: Sub[];
};

const categories: Category[] = [
  {
    icon: Sofa,
    title: "Furniture",
    hero: furnitureImg,
    intro:
      "From statement sofas to space-saving storage, our furniture collections balance design and function for every room of the home — modern, rustic, traditional, or somewhere beautifully in between.",
    subs: [
      {
        name: "Living Room Furniture",
        img: livingRoomImg,
        desc: "Sofas, recliners, coffee tables, TV units and accent chairs to anchor the heart of your home.",
      },
      {
        name: "Bar Furniture",
        img: barFurnitureImg,
        desc: "Bar units, stools and cabinets that turn an ordinary corner into an entertaining-ready zone.",
      },
      {
        name: "Dining & Kitchen Furniture",
        img: diningImg,
        desc: "Dining sets, breakfast tables and kitchen storage built for everyday family meals and slow weekend lunches.",
      },
      {
        name: "Study & Office Furniture",
        img: studyOfficeImg,
        desc: "Desks, ergonomic chairs and bookshelves designed for focused work-from-home setups.",
      },
      {
        name: "Shoe Racks",
        img: shoeRacksImg,
        desc: "Compact and modular shoe storage that keeps entryways tidy without sacrificing style.",
      },
      {
        name: "Bedroom Furniture",
        img: bedroomImg,
        desc: "Beds, wardrobes, side tables and dressers that bring a sense of calm to your private retreat.",
      },
      {
        name: "Mattresses",
        img: mattressesImg,
        desc: "Premium mattresses across foam, latex and spring — engineered for spine-friendly, restful sleep.",
      },
      {
        name: "Kids Furniture",
        img: kidsImg,
        desc: "Smartsters by HomeTown — bunk beds, study desks and storage that grow with your child.",
      },
    ],
  },
  {
    icon: Lamp,
    title: "Home Decor",
    hero: decorImg,
    intro:
      "Curated décor inspired by global trends — the finishing touches that turn a house into a home and let your personality show.",
    subs: [
      {
        name: "Vases & Planters",
        img: vasesImg,
        desc: "Ceramic, metal and stone vessels that make your blooms and greens look instantly editorial.",
      },
      {
        name: "Room & Wall Decor",
        img: wallDecorImg,
        desc: "Wall art, mirrors, clocks and sculptural accents to add character to any blank wall.",
      },
      {
        name: "Candles & Home Fragrances",
        img: candlesImg,
        desc: "Scented candles, diffusers and incense to set the mood — energising, calming or cosy.",
      },
    ],
  },
  {
    icon: ChefHat,
    title: "Kitchen & Appliances",
    hero: kitchenImg,
    intro:
      "Everything you need to cook, serve and store with ease — from everyday essentials to thoughtful upgrades that make the kitchen the most-used room in the house.",
    subs: [
      {
        name: "Cookware",
        img: cookwareImg,
        desc: "Non-stick pans, cast-iron skillets and pressure cookers built for Indian cooking.",
      },
      {
        name: "Drinkware",
        img: drinkwareImg,
        desc: "Glasses, mugs, tumblers and barware for water, chai, cocktails and everything in between.",
      },
      {
        name: "Kitchen Gadgets",
        img: gadgetsImg,
        desc: "Smart, time-saving tools that make daily prep faster and more enjoyable.",
      },
      {
        name: "Serveware",
        img: servewareImg,
        desc: "Platters, bowls and serving sets that turn meals into a hosted experience.",
      },
      {
        name: "Storage & Organizers",
        img: storageImg,
        desc: "Containers, racks and modular bins to keep pantries and counters effortlessly tidy.",
      },
      {
        name: "Tableware",
        img: tablewareImg,
        desc: "Dinner sets, cutlery and table linen — beautifully co-ordinated for everyday and occasion.",
      },
    ],
  },
  {
    icon: Home,
    title: "Home Furnishing",
    hero: homeFurnishingImg,
    intro:
      "Soft layers — the textiles that bring warmth, colour and a sense of comfort into every room.",
    subs: [
      {
        name: "Pillows",
        img: homeFurnishingImg,
        desc: "Decorative cushions and sleeping pillows in fabrics, fills and prints curated to refresh any space.",
      },
    ],
  },
  {
    icon: Layers,
    title: "Interiors",
    hero: interiorsImg,
    intro:
      "End-to-end interior solutions delivered by HomeTown's in-house design and execution teams — transparent pricing, rigorous quality checks, and a single point of accountability from concept to handover.",
    subs: [
      {
        name: "Modular Kitchen",
        img: modularKitchenImg,
        desc: "Aesthetic, ergonomic kitchens with smart storage, premium hardware and a finish that lasts.",
      },
      {
        name: "Wardrobes",
        img: interiorsImg,
        desc: "Sliding, hinged and walk-in wardrobes tailored to your room's dimensions and lifestyle.",
      },
      {
        name: "Full Home Interiors",
        img: fullHomeImg,
        desc: "Complete home design — false ceilings, lighting, furniture, finishes — handled by one team, on one timeline.",
      },
    ],
  },
];

export function WhatWeDoPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />

      <section className="relative overflow-hidden bg-gradient-to-b from-cream-deep to-cream py-20">
        <div className="absolute inset-0 opacity-15">
          <img src={heroImg} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="relative mx-auto max-w-5xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Our Business
          </p>
          <h1 className="font-display mt-3 text-5xl font-bold text-brown-deep md:text-6xl">
            What We Do
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground/85">
            Praxis Home Retail Limited operates HomeTown — a complete home solutions destination.
            From elegant designs to trusted durability, we offer personalised solutions to turn a
            house into a home. Our assortment is built on three pillars —{" "}
            <em>functionality, style and uniqueness</em> — and is organised into five core
            categories, each rich with its own sub-collections.
          </p>
        </div>
      </section>

      {/* CATEGORY DEEP DIVES */}
      {categories.map((c, idx) => (
        <section
          key={c.title}
          id={c.title.toLowerCase().replace(/[^a-z]+/g, "-")}
          className={idx % 2 === 0 ? "bg-background py-20" : "bg-cream-deep py-20"}
        >
          <div className="mx-auto max-w-7xl px-6">
            {/* Category header */}
            <div className="grid items-center gap-10 md:grid-cols-5">
              <div className="md:col-span-2">
                <div className="overflow-hidden rounded-3xl border border-cream-deep shadow-warm">
                  <img
                    src={c.hero}
                    alt={c.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-3">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                  <Sparkles className="h-3.5 w-3.5" /> Category {String(idx + 1).padStart(2, "0")}
                </p>
                <div className="mt-3 flex items-center gap-4">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-orange-soft text-cream shadow-warm">
                    <c.icon className="h-7 w-7" />
                  </span>
                  <h2 className="font-display text-3xl font-semibold text-brown-deep md:text-5xl">
                    {c.title}
                  </h2>
                </div>
                <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-orange-soft" />
                <p className="mt-5 text-base leading-relaxed text-foreground/80 md:text-lg">
                  {c.intro}
                </p>
              </div>
            </div>

            {/* Subcategories */}
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {c.subs.map((s) => (
                <article
                  key={s.name}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-warm"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-base font-semibold text-brown-deep group-hover:text-primary">
                      {s.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/75">{s.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-background py-16 text-center">
        <p className="mx-auto max-w-3xl px-6 font-display text-xl italic text-brown-deep md:text-2xl">
          “Each of these categories is delivered through HomeTown stores and our online platform —
          designed for the way Indian homes actually live.”
        </p>
        <Link
          to="/stores"
          className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-primary hover:gap-3 transition"
        >
          Find a HomeTown store near you <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <Footer />
    </div>
  );
}
