import { useState, useEffect } from "react";
import {
  Quote,
  MapPin,
  Briefcase,
  IndianRupee,
  Mail,
  ChevronLeft,
  ChevronRight,
  Users,
  Rocket,
  ExternalLink,
} from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import heroImg from "@/assets/furniture-1.jpg";
import varunImg from "@/assets/employees/varun-kant.jpg";
import dipakImg from "@/assets/employees/dipak-yadav.jpg";
import makindarImg from "@/assets/employees/makindar-kumar.jpg";

const employees = [
  {
    name: "Varun Kant",
    role: "Zonal Business Head",
    img: varunImg,
    quote:
      "In this organization you have the liberty to take decisions and explore. We look at the milestones that we have achieved and plan for future.",
  },
  {
    name: "Dipak Yadav",
    role: "Store Manager, Manisquare, Kolkata",
    img: dipakImg,
    quote:
      "I am proud of myself for completing 12 years of service. I moved from Big Bazaar to HomeTown as an administration executive. Later, I got an opportunity to be a part of the development program and got promoted as Store Manager for the first HomeTown store in Kolkata. This company is like my family now and has been with me in all my thick and thin.",
  },
  {
    name: "Makindar Kumar",
    role: "Merchandiser, Furniture Category",
    img: makindarImg,
    quote:
      "I am grateful that I joined HomeTown because my dedication has always been rewarding here. I joined in 2010 as Department Manager, got promoted as a City Inventory Controller and now I am leading the merchandising team for the furniture category at the corporate office.",
  },
];

type Job = {
  title: string;
  location: string;
  salary?: string;
  sections: { heading: string; body: string }[];
};

const jobs: Job[] = [
  {
    title: "Chartered Accountant",
    location: "Mumbai",
    sections: [
      {
        heading: "Roles and Responsibilities",
        body: "Financial Reporting and Analysis – monthly, quarterly, and yearly closure of books, MIS, reporting; oversee accounting department; conduct financial analysis, variance analysis; ensure Ind AS compliance; monitor financial transactions. Internal Controls & System Development – implement internal control policies; ensure compliance with accounting and auditing requirements; continuous system improvement and automation. External Stakeholder Management – work with statutory and internal auditors, resolve audit findings; act as primary contact for data requirements and query resolutions. Team Leadership and Development – foster collaborative, high-performance environment; partner with business leaders.",
      },
      {
        heading: "Qualifications",
        body: "Qualified Chartered Accountant; minimum 5–6 years of experience in mid-size listed but fast-paced companies.",
      },
      {
        heading: "Skills",
        body: "Strong knowledge of Ind AS; proficiency in SAP and Advanced Microsoft Excel; excellent analytical, problem-solving, and decision-making skills; effective communication and interpersonal skills; high attention to detail and accuracy; ability to deal with external and internal stakeholders; ability to work in fast-paced environment with tight deadlines and limited clarity.",
      },
    ],
  },
  {
    title: "Modular Kitchen Designer",
    location: "Nashik",
    sections: [
      {
        heading: "Roles and Responsibilities",
        body: "Plan, design and furnish interiors of residential and commercial spaces; formulate practical, aesthetic design that is visually pleasing; work to a brief, find out clients' personal ideas and requirements; produce rough sketches and mood boards; research and draw up plans, develop detailed designs, choose materials; use CAD software to produce construction/shop drawings; prepare and render 3D views using 3DS Max or Google SketchUp with V-Ray render for client approval; keep up-to-date technically.",
      },
      {
        heading: "Skills required",
        body: "AutoCAD – 2D & 3D (planning, shop drawings); 3D Max, Google SketchUp with V-Ray Render.",
      },
      {
        heading: "Qualification",
        body: "Bachelor's Degree or Master's degree in Interior Designing, or 2 years Diploma with minimum 3 years work experience with an Architect.",
      },
    ],
  },
  {
    title: "Head Cashier",
    location: "Ahmedabad",
    salary: "₹15,000 – ₹20,000 / month",
    sections: [
      {
        heading: "Responsibilities",
        body: "Cash & financial handling – prepare and manage cash float and petty cash, handle and track gift vouchers, process and track cash refunds. Sales & returns management – manage sales returns and credit note issues, track and resolve discrepancies in short and excess stock. Compliance & SOP adherence – ensure all operations comply with company policies and SOPs, implement and adhere to reimbursement guidelines. Professional conduct & development – maintain proper grooming and punctuality, adapt to new policies and continuous improvements.",
      },
      {
        heading: "Qualification",
        body: "B.Com or any other relevant degree; 2 to 4 years experience (1 year of total work experience preferred).",
      },
      { heading: "Software", body: "SAP." },
      {
        heading: "Job Details",
        body: "Full-time; Location: HT-Ahmedabad, Acropolis Mall, Block C, Thaltej Rd, Thaltej, Ahmedabad, Gujarat 380054; Salary: ₹15,000 – ₹20,000 per month; Benefits: Provident Fund; Schedule: Day shift, Weekend availability.",
      },
    ],
  },
  {
    title: "Modular Kitchen and Interior Designer",
    location: "Ahmedabad",
    salary: "From ₹35,000 / month",
    sections: [
      {
        heading: "Responsibilities",
        body: "Client Consultation – meet clients to understand needs, preferences, and budget; provide expert guidance on kitchen layouts, materials, finishes, and appliances. Design Development – create detailed kitchen designs using CAD software; develop floor plans, elevations, and 3D renderings. Project Management – oversee entire design process from concept to completion; ensure timely delivery within scope and budget. Collaboration – work closely with contractors and other stakeholders; ensure seamless integration. Material Selection – advise clients on materials, finishes, and fixtures. Quality Assurance – conduct site visits to verify installation meets design specifications and quality standards. Trend Analysis – stay updated on latest kitchen design trends, technologies, and best practices. Documentation – prepare detailed design documents, specifications, and contracts; maintain accurate records.",
      },
      {
        heading: "Job Details",
        body: "Full-time; Salary: From ₹35,000 per month; Benefits: Health insurance, Provident Fund; Schedule: Day shift; Experience: Minimum 2 years (preferred); Location: HT-Ahmedabad, Acropolis Mall, Block C, Thaltej Rd, Thaltej, Ahmedabad, Gujarat 380054.",
      },
    ],
  },
];

export function CareersPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <PageShell
      eyebrow="People"
      title="Careers"
      heroImage={heroImg}
      intro={
        <div className="space-y-4">
          <p>
            We are the pioneers in home retail in India. We started our journey in 2007 with our
            first store in Noida as a one-stop shop destination for home solutions. We offer a
            clearly defined home offering with a wide assortment in furniture, homeware, customised
            solutions in kitchen and wardrobes and home improvement. We extended our presence online
            in 2016 with a specially curated assortment of product offering catering to the specific
            needs of the new-age online customers.
          </p>
          <p>
            At HomeTown, we put people first. We believe and see people as partners in creating
            value for every stakeholder within and outside the organization. We are a set of highly
            driven individuals who are working together for one common goal – building beautiful
            homes for our customers. We endeavour to build a culture that is facilitative, that
            promotes holistic development thereby fostering individual as well as organizational
            growth.
          </p>
          <p>
            If you have the talent, the drive and deep sense of purpose to make an impact and better
            the lives of people, then HomeTown provides endless opportunities for you.
          </p>
        </div>
      }
    >
      {/* HomeTown Hire — official career portal */}
      <section className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-orange-soft/15 to-cream-deep/40 p-8 shadow-warm md:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Official Career Portal
        </p>
        <h2 className="font-display mt-2 text-3xl font-semibold text-brown-deep md:text-4xl">
          hometown<span className="text-primary">.Hire</span>
        </h2>
        <p className="font-display mt-1 text-lg italic text-brown-deep/80 md:text-xl">
          Building the Future of Modern Living
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/85 md:text-base">
          Join HomeTown Hire and be part of India's leading home improvement revolution. Discover
          career opportunities that challenge and inspire you to evolve.
        </p>

        <p className="font-display mt-8 text-lg font-semibold text-brown-deep md:text-xl">
          Why Evolve with HomeTown?
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-cream-deep bg-card p-5 shadow-soft">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
              <Users className="h-5 w-5" />
            </div>
            <p className="font-display mt-3 text-base font-semibold text-brown-deep">
              Inclusive Culture
            </p>
            <p className="mt-1 text-sm leading-relaxed text-foreground/80">
              We celebrate diversity and foster an environment where every voice is heard and
              valued.
            </p>
          </div>
          <div className="rounded-2xl border border-cream-deep bg-card p-5 shadow-soft">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
              <Rocket className="h-5 w-5" />
            </div>
            <p className="font-display mt-3 text-base font-semibold text-brown-deep">
              Growth Velocity
            </p>
            <p className="mt-1 text-sm leading-relaxed text-foreground/80">
              Accelerated career tracks and continuous skill augmentation for every professional.
            </p>
          </div>
        </div>

        <a
          href="https://master.d3nbjkg3e2espa.amplifyapp.com/"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-warm transition hover:bg-primary/90 hover:gap-3"
        >
          Visit hometown.Hire <ExternalLink className="h-4 w-4" />
        </a>
      </section>

      {/* Employee Speak — rotating carousel */}
      <div className="mt-10">
        <EmployeeSpeak />
      </div>

      {/* Openings */}
      <h2 className="font-display mt-12 text-3xl font-semibold text-brown-deep md:text-4xl">
        Current Opportunities
      </h2>
      <div className="mt-6 space-y-4">
        {jobs.map((j, i) => {
          const isOpen = open === i;
          return (
            <div
              key={j.title}
              className="overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-cream-deep/40"
              >
                <div>
                  <p className="font-display text-lg font-semibold text-brown-deep">{j.title}</p>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-warm-gray">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {j.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" />
                      Full-time
                    </span>
                    {j.salary && (
                      <span className="inline-flex items-center gap-1">
                        <IndianRupee className="h-3.5 w-3.5" />
                        {j.salary}
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {isOpen ? "Hide" : "View"}
                </span>
              </button>
              {isOpen && (
                <div className="space-y-5 border-t border-cream-deep bg-cream-deep/30 px-6 py-6">
                  {j.sections.map((s) => (
                    <div key={s.heading}>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        {s.heading}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground/85 md:text-base">
                        {s.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Apply */}
      <section className="mt-12 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-orange-soft/20 p-8 text-center">
        <p className="font-display text-xl text-brown-deep md:text-2xl">
          If you have the enthusiasm to be a part of this consequential journey, we invite you to
          write to{" "}
          <a href="mailto:HR@praxisretail.in" className="text-primary underline">
            HR@praxisretail.in
          </a>
          .
        </p>
        <a
          href="mailto:HR@praxisretail.in"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-warm transition hover:bg-primary/90 hover:gap-3"
        >
          <Mail className="h-4 w-4" /> HR@praxisretail.in
        </a>
      </section>
    </PageShell>
  );
}

function EmployeeSpeak() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % employees.length), 6000);
    return () => clearInterval(id);
  }, []);
  const prev = () => setIdx((i) => (i - 1 + employees.length) % employees.length);
  const next = () => setIdx((i) => (i + 1) % employees.length);
  const e = employees[idx];
  return (
    <section className="relative overflow-hidden rounded-2xl border border-cream-deep bg-cream-deep/40 p-8 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
        Employee Speak
      </p>
      <div className="mt-6 grid items-center gap-8 md:grid-cols-[180px_1fr]">
        <div className="mx-auto h-40 w-40 overflow-hidden rounded-full border-4 border-cream bg-cream shadow-warm md:h-44 md:w-44">
          <img
            key={e.img}
            src={e.img}
            alt={e.name}
            className="h-full w-full animate-in fade-in object-cover"
          />
        </div>
        <div>
          <Quote className="h-7 w-7 text-primary" />
          <blockquote
            key={e.quote}
            className="font-display mt-3 animate-in fade-in text-lg italic leading-snug text-brown-deep md:text-xl"
          >
            “{e.quote}”
          </blockquote>
          <p className="mt-4 font-display text-base font-semibold text-brown-deep">{e.name}</p>
          <p className="text-xs uppercase tracking-wider text-primary">{e.role}</p>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream-deep bg-card text-brown-deep transition hover:bg-primary hover:text-primary-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex gap-2">
          {employees.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Go to story ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-primary" : "w-3 bg-warm-gray/40"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream-deep bg-card text-brown-deep transition hover:bg-primary hover:text-primary-foreground"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
