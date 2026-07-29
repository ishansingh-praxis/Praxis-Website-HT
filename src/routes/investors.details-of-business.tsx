import { Link } from "react-router-dom";
import { PageShell } from "@/components/site/PageShell";
import { Sofa, Home, Layers, Bath, Compass, ArrowRight } from "lucide-react";
import heroLiving from "@/assets/business/hero-living.jpg";
import kitchenImg from "@/assets/business/kitchen.jpg";
import homewareImg from "@/assets/business/homeware.jpg";
import bathImg from "@/assets/business/bath.jpg";

const categories = [
  {
    icon: Sofa,
    title: "Furniture",
    img: heroLiving,
    desc: "Perfect blend of design and function with furniture that suits every customer's individual taste and needs. Whether modern, rustic or traditional, at HomeTown we have a product for everyone.",
  },
  {
    icon: Home,
    title: "Homeware",
    img: homewareImg,
    desc: "Inspired by global trends to suit your taste and best reflect your mood at home. Be it creating a perfect corner with our eclectic décor or a spotlight for your dining room with our homeware products, we have it all.",
  },
  {
    icon: Layers,
    title: "Customised Solutions",
    img: kitchenImg,
    desc: "Great design, unparalleled quality, and elegant forms for kitchens and wardrobes that are stylish, functional and state of the art.",
  },
  {
    icon: Bath,
    title: "Home Improvement",
    img: bathImg,
    desc: "Create a stylish and functional bathroom with our range of bath vanities, multi-function showers and enclosures to wall mirrors.",
  },
  {
    icon: Compass,
    title: "Design and Build",
    img: heroLiving,
    desc: "Perfect interiors for your home and office. Designed by experts and delivered through rigorous quality checks and transparent prices.",
  },
];

export function Page() {
  return (
    <PageShell
      eyebrow="Investors"
      title="Details of Business"
      intro={
        <div className="space-y-4">
          <p>
            <strong className="text-brown-deep">HomeTown</strong> — our business idea supports our
            vision and is born out of a passion for design and quality, and the commitment to make
            beautiful homes and better life for our customers through our stores and online
            presence.
          </p>
          <p>
            Our product assortment is wide; wide in function and style. We offer everything needed
            to furnish a home from furniture, homeware, décor and furnishings, modular kitchen,
            kitchenware, bathroom accessories and design and build consultation and services.
          </p>
        </div>
      }
    >
      <div className="mb-10 overflow-hidden rounded-3xl border border-cream-deep shadow-warm">
        <img
          src={heroLiving}
          alt="HomeTown styled living room"
          width={1600}
          height={900}
          className="h-64 w-full object-cover md:h-96"
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {categories.map(({ icon: Icon, title, desc, img }) => (
          <div
            key={title}
            className="group overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft transition hover:-translate-y-0.5 hover:shadow-warm"
          >
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src={img}
                alt={title}
                loading="lazy"
                width={1200}
                height={900}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-brown-deep">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <Link
          to="/what-we-do"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition"
        >
          Explore full What We Do <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </PageShell>
  );
}
