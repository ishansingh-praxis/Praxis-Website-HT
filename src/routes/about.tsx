import { Link } from "react-router-dom";
import { ArrowRight, Quote, Users, Globe2, Compass } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

import ravi from "@/assets/board/ravi-venkatraman.jpg";
import shashwat from "@/assets/board/shashwat-nigam.jpg";
import anou from "@/assets/board/anou-singhvi.png";
import lynette from "@/assets/board/lynette-monteiro.jpg";

const milestones = [
  { year: "2007", text: "Company founded. First HomeTown store opens in Noida." },
  { year: "2016", text: "Omni-channel expansion. HomeTown launches online." },
  {
    year: "Today",
    text: "13 stores, 12 cities, 2.6 Lakh+ sq. ft. retail, 15 Mn+ customers, 400+ employees.",
  },
];

const valuePillars = [
  {
    icon: Users,
    title: "Inter-Employee",
    desc: "Trust, respect, transparency and collective ownership across every team and level.",
  },
  {
    icon: Globe2,
    title: "External",
    desc: "Long-term, win-win relationships with customers, vendors, shareholders, society and regulators.",
  },
  {
    icon: Compass,
    title: "Strategy",
    desc: "Calibrated risk, speed of execution, and decisions taken with prudence and positivity.",
  },
];

const board = [
  { name: "Mr. Ravi Venkatraman", role: "Independent Director", img: ravi },
  { name: "Mr. Shashwat Nigam", role: "CEO and Whole Time Director", img: shashwat },
  { name: "Ms. Anou Singhvi", role: "Non-Executive – Independent Director", img: anou },
  {
    name: "Ms. Lynette Robert Monteiro",
    role: "Non-Executive Non-Independent Director",
    img: lynette,
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />

      <section className="bg-gradient-to-b from-cream-deep to-cream py-20">
        <div className="mx-auto max-w-5xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">About</p>
          <h1 className="font-display mt-3 text-5xl font-bold text-brown-deep md:text-6xl">
            Who We Are
          </h1>
          <p className="mt-8 text-lg leading-relaxed text-foreground/85">
            Setting down roots in 2007, <strong>HomeTown</strong>, a part of Praxis Home Retail, is
            India's leading omni-channel brand — known for iconic furniture, stylish home décor, a
            wide range of furnishings, and modular services for customers across India.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-foreground/85">
            With an unwavering commitment to quality and convenience, HomeTown offers complete
            interior solutions — from modular kitchens and wardrobes to expert consultation services
            that help bring your vision to life. Whether you're furnishing a new space or giving
            your home a stylish upgrade, our curated collections and tailored services ensure a
            seamless, hassle-free experience. Today HomeTown operates 13 large-format stores across
            12 cities, covering over 2.6 Lakh square feet of retail space, serving 15 Mn+ customers
            with a team of 400+ employees.
          </p>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="font-display text-3xl font-semibold text-brown-deep md:text-4xl">
            Our Journey
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="rounded-2xl border border-cream-deep bg-card p-6 shadow-soft"
              >
                <p className="font-display text-3xl font-bold text-primary">{m.year}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-deep py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="font-display text-3xl font-semibold text-brown-deep md:text-4xl">
            Our Promise
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground/85">
            With an unwavering commitment to quality and convenience, HomeTown, from Praxis Home
            Retail, offers complete interior solutions — from modular kitchens and wardrobes to
            expert consultation services that help bring your vision to life. Whether you are
            furnishing a new space or giving your home a stylish upgrade, our curated collections
            and tailored services ensure a seamless, hassle-free experience.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-foreground/85">
            We believe in creating a unique experience for all our customers, whether in terms of
            meticulously crafted furniture, modular services or our home décor curation — our aim is
            to add your unique style to your home.
          </p>
        </div>
      </section>

      <section className="bg-brown py-20 text-cream">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Quote className="mx-auto h-10 w-10 text-orange-soft" />
          <blockquote className="font-display mt-6 text-2xl italic leading-snug md:text-3xl">
            “Hometown's Mumbai office is a wooded wonderland for its employees”
          </blockquote>
          <p className="mt-4 text-sm uppercase tracking-[0.3em] text-orange-soft">
            — Architectural Digest
          </p>
        </div>
      </section>

      {/* PRAXIS VALUES */}
      <section id="values" className="bg-background py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Praxis Values
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold text-brown-deep md:text-5xl">
              How we work, engage and decide
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-foreground/75">
              Our culture stands on three guiding pillars that shape how we treat each other, how we
              engage with the world outside, and how we take decisions.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {valuePillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-cream-deep bg-card p-7 shadow-soft"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
                  <p.icon className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-5 text-2xl font-semibold text-brown-deep">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/values"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition"
            >
              Read our full value statements <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* BOARD OF DIRECTORS */}
      <section id="board" className="bg-cream py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Leadership
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold text-brown-deep md:text-5xl">
              Board of Directors
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-foreground/75">
              A leadership team committed to long-term value, strong governance and a customer-first
              culture.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {board.map((b) => {
              const initials = b.name
                .replace(/^(Mr\.|Ms\.)\s*/, "")
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("");
              return (
                <div
                  key={b.name}
                  className="rounded-2xl border border-cream-deep bg-card p-5 text-center shadow-soft"
                >
                  <div className="mx-auto h-28 w-28 overflow-hidden rounded-full bg-accent">
                    {b.img ? (
                      <img
                        src={b.img}
                        alt={b.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-2xl font-bold text-primary">
                        {initials}
                      </div>
                    )}
                  </div>
                  <h3 className="font-display mt-4 text-base font-semibold text-brown-deep">
                    {b.name}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-warm-gray">{b.role}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/leadership"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition"
            >
              Read our leadership philosophy <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
