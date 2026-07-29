import { Link } from "react-router-dom";
import { ArrowRight, Users, Globe2, Compass } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

const interEmployee = [
  "We must maintain a high level of trust amongst employees. If a colleague makes a “mistake”, our first assumption is that it is a mistake and not done with bad intention. Only after having a detailed discussion with the colleague in question will we reach any conclusion.",
  "We will provide context for any request made to a colleague. If we are in an extreme hurry and do not have time to give context, we promise to do so as soon as possible.",
  "Lying, cheating and stealing will not be tolerated.",
  "Everyone will chip in for work whether it is for their department or another department.",
  "Everyone will take care to minimize expenses, spend the company money as we would spend our own money.",
  "Respect for all colleagues is of paramount importance. Any employee senior or junior observed shouting, demeaning, or using foul language is not a cultural fit for us.",
  "Each employee will have a basic understanding of all the departments in the company. The intent behind this is to enhance performance while reducing friction between departments by each employee understanding the unique pressures faced by various departments.",
  "Hiring based on cultural fit is the most important and primary criteria. Before taking technical interviews we will do a cultural fit interview.",
  "Personal egos will always be lower in priority than the good of the company.",
];

const external = [
  "We will build long term win-win relationships with our customers, shareholders, vendors, society, landlords and regulators at every level of the company.",
  "Customer centricity is at the core of every decision we make at Praxis. Every strategic and operational decision will be viewed from the lens of its impact on the customer experience.",
  "Learn and be inspired from the universal laws of nature and take critical business decisions based on these learnings.",
  "Open to new ideas, knowledge and proactive in meeting challenges emerging from changing business scenarios.",
];

const strategy = [
  "We will take calibrated risk. Risks which are below the line (high risk decisions which may put the company's revenue or reputation at stake) will be taken very cautiously and with prudence.",
  "Speed is the essence of our business, in terms of decision making, innovation, freshness, new product introduction, new region and service deliverables. We would be taking decisions in the best interest of business and company's reputation. Every decision would be taken with prudence and positivity.",
];

type Pillar = {
  icon: typeof Users;
  title: string;
  tagline: string;
  items: string[];
  accent: string; // tailwind gradient classes
  ring: string;
};

const pillars: Pillar[] = [
  {
    icon: Users,
    title: "Inter-Employee",
    tagline: "How we treat each other",
    items: interEmployee,
    accent: "from-primary to-orange-soft",
    ring: "ring-primary/20",
  },
  {
    icon: Globe2,
    title: "External",
    tagline: "How we engage with the world",
    items: external,
    accent: "from-emerald-500 to-teal-400",
    ring: "ring-emerald-500/20",
  },
  {
    icon: Compass,
    title: "Strategy",
    tagline: "How we take decisions",
    items: strategy,
    accent: "from-indigo-500 to-violet-500",
    ring: "ring-indigo-500/20",
  },
];

function Block({ pillar, index }: { pillar: Pillar; index: number }) {
  const Icon = pillar.icon;
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-cream-deep bg-card p-8 shadow-soft ring-1 ${pillar.ring}`}
    >
      <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${pillar.accent}`} />
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${pillar.accent} opacity-10 blur-2xl`}
      />
      <div className="flex items-center gap-4">
        <span
          className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${pillar.accent} text-cream shadow-warm`}
        >
          <Icon className="h-7 w-7" />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-foreground/60">
            Pillar {String(index + 1).padStart(2, "0")}
          </p>
          <h2 className="font-display text-2xl font-semibold text-brown-deep md:text-3xl">
            {pillar.title}
          </h2>
          <p className="text-sm italic text-foreground/70">{pillar.tagline}</p>
        </div>
      </div>
      <div className={`mt-5 h-1 w-16 rounded-full bg-gradient-to-r ${pillar.accent}`} />
      <ul className="mt-6 space-y-4">
        {pillar.items.map((t, i) => (
          <li
            key={i}
            className="flex gap-3 text-sm leading-relaxed text-foreground/85 md:text-base"
          >
            <span
              className={`mt-2 h-1.5 w-1.5 flex-none rounded-full bg-gradient-to-r ${pillar.accent}`}
            />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ValuesPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />

      <section className="relative overflow-hidden bg-gradient-to-b from-cream-deep to-cream py-20">
        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-orange-soft/20 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Our Culture
          </p>
          <h1 className="font-display mt-3 text-5xl font-bold text-brown-deep md:text-6xl">
            Praxis Values
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground/85">
            Our culture is built on three guiding pillars that define how we treat each other, how
            we engage with the world outside, and how we take decisions that shape our future.
          </p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-6">
          {pillars.map((p, i) => (
            <Block key={p.title} pillar={p} index={i} />
          ))}
        </div>
      </section>

      <section className="bg-cream-deep py-16 text-center">
        <p className="font-display text-xl italic text-brown-deep md:text-2xl">
          "These values are brought to life every day by our leadership team."
        </p>
        <Link
          to="/leadership"
          className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-primary hover:gap-3 transition"
        >
          Meet our leadership <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <Footer />
    </div>
  );
}
