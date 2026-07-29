import { Link } from "react-router-dom";
import { ArrowRight, FileText } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

import ravi from "@/assets/board/ravi-venkatraman.jpg";
import shashwat from "@/assets/board/shashwat-nigam.jpg";
import anou from "@/assets/board/anou-singhvi.png";
import lynette from "@/assets/board/lynette-monteiro.jpg";
import muddaiah from "@/assets/board/cs-muddaiah.jpg";
import rahul from "@/assets/board/rahul-gambhir.jpg";
import heroImg from "@/assets/hero-living.jpg";

const board = [
  {
    name: "Mr. Ravi Venkatraman",
    role: "Independent Director",
    img: ravi,
    bio: "Mr. Ravi Venkatraman is an Independent Director of the Company. He is a Chartered Accountant (ACA), Cost Accountant (ICWA), and a Commerce graduate with over four decades of experience in the BFSI sector. He was part of the core team that established and scaled several financial services businesses within the Mahindra Group, including Mahindra Rural Housing Finance, Mahindra Insurance Brokers, Mahindra Manulife Mutual Fund, and Mahindra Finance USA. Mr. Ravi is associated with boards of several listed and unlisted companies across BFSI, fintech and manufacturing sectors.",
    pdf: "https://praxisretail.in/assets/download/websiteupdate_04_04_2026/Ravi.pdf",
  },
  {
    name: "Mr. Shashwat Nigam",
    role: "CEO and Whole Time Director",
    img: shashwat,
    bio: "Shashwat Nigam is a CEO and Whole Time Director of the Company. Mr. Shashwat Nigam holds a Post Graduate Programme in Management from the Indian School of Business (ISB), Hyderabad, and a B. Tech in Mechanical Engineering from IIT BHU, Varanasi. He is a seasoned business leader with over 18 years of experience in leadership roles across modern trade, supply chain, procurement, and digital transformation, contributing to large-scale capability building and operational excellence. Prior to joining Praxis, he was part of Hindustan Unilever Limited, Entero Healthcare Limited. He had been instrumental in building 2 startups from scratch, in the space of omnichannel consumer marketplace.",
    pdf: "https://praxisretail.in/assets/download/websiteupdate_04_04_2026/Shashwat.pdf",
  },
  {
    name: "Ms. Anou Singhvi",
    role: "Non-Executive – Independent Director",
    img: anou,
    bio: "Ms. Anou Lunia Singhvi has studied Interior Design from Parsons School of Design, New York along with a BFA in Applied Arts from University of Rajasthan and is a businesswoman and revivalist of Jewelled Textiles. She manages the family-owned heritage luxury brand P. C. Lunia – Purveyors of Precious Objects D'Art. Hailing from New York, she belongs to a prominent family of 9th generation of jewellers from Jaipur. As a creative, her works as a visual and performing artist have been showcased at various national venues and her artworks can be found in prominent homes and government buildings in India and the Middle East. Her work as a jewellery designer has been featured in MARWAR Magazine. She also has a fashion line of hand-block printed and hand-embroidered t-shirts and pashmina shawls found in hi-end designer stores in India. A founding member of the NGO Srishti Art and Craft Society, she empowers artists and craftsmen from 2nd tier cities in India. Her articles on spirituality, art and jewellery have been published in the Times of India and Gems and Jewellery Magazine.",
    pdf: "https://praxisretail.in/assets/download/websiteupdate_04_04_2026/anu.pdf",
  },
  {
    name: "Ms. Lynette Robert Monteiro",
    role: "Non-Executive Non-Independent Director",
    img: lynette,
    bio: "Ms. Lynette Robert Monteiro is a Commerce Graduate and an LLB (Gen) from the University of Mumbai. She has rich experience of over 2 decades. She has been associated with the Future Group since 1999 and has worked in various capacities. Her core expertise is in expanding footprint of various retail formats, property sourcing, site selection, negotiation, contract management and builder relations.",
    pdf: "https://praxisretail.in/assets/download/websiteupdate_04_04_2026/Lynette.pdf",
  },
  {
    name: "Mr. Chetranda Somanna Muddaiah",
    role: "Additional Independent Director",
    img: muddaiah,
    bio: "Mr. Chetranda Somanna Muddaiah brings extensive operating and leadership experience in business scaling, omnichannel strategy, profitable growth, and organization building. He combines strategic thinking with leadership mentoring and performance transformation, and has worked across retail, lifestyle, and consumer-facing businesses. Mr. Muddaiah has held leadership positions with Nicobar Design and 24Seven Convenience Stores. He has also been associated with several well-known organizations, including Future Group, Bharti Walmart, Barista Coffee, and Levi Strauss & Co. He holds a Master's degree in Business Administration from Mangalore University. Currently, Mr. Muddaiah is engaged in providing consulting services and mentoring founder-led businesses on growth, purpose, leadership effectiveness, and profitability discipline. He is also involved in managing a coffee plantation ecosystem with a focus on sustainable and nature-led practices.",
    pdf: "/board/CSMuddaiah.pdf",
  },
  {
    name: "Mr. Rahul Gambhir",
    role: "Additional Independent Director",
    img: rahul,
    bio: "Mr. Rahul Gambhir possesses over 30 years of rich leadership experience across renowned consumer brands and has a proven track record in business growth, transformation, and turnaround management. Throughout his career, he has held senior leadership positions with leading organizations, including Johnson & Johnson, Tommy Hilfiger, Red Bull, Twinings, and Monster Energy. He brings extensive experience across multiple business functions, geographies, product categories, distribution channels, and management environments, enabling him to successfully build, scale, and lead diverse businesses. His expertise spans strategic planning, sales and marketing, business development, channel management, organizational leadership, and operational excellence. Mr. Gambhir holds a Bachelor of Technology (B.Tech.) degree from Birla Institute of Technology and Science, Pilani and a Post Graduate Diploma in Management (Marketing) from Indian Institute of Management Bangalore. He is currently engaged in the consulting business, where he advises mid-sized enterprises and technology-driven companies on growth strategy, market expansion, channel development, and business transformation initiatives.",
    pdf: "/board/RahulGambhir.pdf",
  },
];

export function LeadershipPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />

      <section className="relative overflow-hidden bg-gradient-to-b from-cream-deep to-cream py-20">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImg} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="relative mx-auto max-w-5xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">People</p>
          <h1 className="font-display mt-3 text-5xl font-bold text-brown-deep md:text-6xl">
            Leadership
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground/85">
            Our leaders bring positive energy to our workplace, and create great results together
            with their teams. They lead by example, always driven by our values and our ambition to
            make our people and business grow.
          </p>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-display text-3xl font-semibold text-brown-deep md:text-4xl">
              Board of Directors
            </h2>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.25em] text-primary md:inline">
              {board.length} Members
            </span>
          </div>
          <div className="space-y-8">
            {board.map((b, i) => {
              const accents = [
                "from-primary to-orange-soft",
                "from-emerald-500 to-teal-400",
                "from-indigo-500 to-violet-500",
                "from-rose-500 to-pink-400",
              ];
              const accent = accents[i % accents.length];
              return (
                <article
                  key={b.name}
                  className="relative grid gap-6 overflow-hidden rounded-3xl border border-cream-deep bg-card p-6 shadow-soft transition hover:shadow-warm md:grid-cols-[220px_1fr] md:p-8"
                >
                  <div className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${accent}`} />
                  <div
                    className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${accent} opacity-10 blur-2xl`}
                  />
                  <div className="mx-auto h-48 w-48 flex-none overflow-hidden rounded-2xl bg-accent ring-2 ring-cream-deep md:mx-0">
                    <img
                      src={b.img}
                      alt={b.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="relative">
                    <p
                      className={`inline-block rounded-full bg-gradient-to-r ${accent} px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream`}
                    >
                      {b.role}
                    </p>
                    <h3 className="font-display mt-3 text-2xl font-semibold text-brown-deep">
                      {b.name}
                    </h3>
                    <div className={`mt-2 h-1 w-16 rounded-full bg-gradient-to-r ${accent}`} />
                    <p className="mt-4 text-sm leading-relaxed text-foreground/80">{b.bio}</p>
                    <a
                      href={b.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition"
                      title="PDF document"
                    >
                      <FileText className="h-4 w-4" />
                      Directorships and full-time positions in body corporates
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream-deep py-16 text-center">
        <Link
          to="/what-we-do"
          className="inline-flex items-center gap-2 text-base font-semibold text-primary hover:gap-3 transition"
        >
          Explore What We Do <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <Footer />
    </div>
  );
}
