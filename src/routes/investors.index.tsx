import { Link } from "react-router-dom";
import { ChevronRight, Building2, Mail, Phone, Globe, ExternalLink } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Item = { label: string; to?: string; href?: string };

const sections: { title: string; items: Item[] }[] = [
  {
    title: "About & Governance",
    items: [
      { label: "Details of Business", to: "/investors/details-of-business" },
      { label: "Memorandum & Articles of Association", to: "/investors/policies" },
      { label: "Policies", to: "/investors/policies" },
      { label: "Composition of Committees", to: "/investors/committees" },
      { label: "Disclosure under Reg. 46 — SEBI LODR", to: "/investors/regulation-46" },
      { label: "Regulation 30", to: "/investors/regulation-30" },
      { label: "Contact Details of Key Managerial Personnel", to: "/investors/kmp" },
      { label: "Shareholder Contact", to: "/investors/shareholder-contact" },
      { label: "Scheme of Arrangement", to: "/investors/scheme-of-arrangement" },
      { label: "Unclaimed Suspense Account", to: "/investors/unclaimed-suspense" },
    ],
  },
  {
    title: "Filings & Financials",
    items: [
      { label: "Annual Reports & Returns", to: "/investors/annual-reports" },
      { label: "Integrated Filings (Governance)", to: "/investors/filings-governance" },
      { label: "Integrated Filings (Financials)", to: "/investors/filings-financials" },
      { label: "Financial Information", to: "/investors/financial-information" },
      { label: "Shareholding Pattern", to: "/investors/financial-information" },
      { label: "Subsidiary Financials", to: "/investors/subsidiary-financials" },
      { label: "Secretarial Compliance Report", to: "/investors/secretarial-compliance" },
      { label: "Advertisements in Newspaper", to: "/investors/advertisements" },
    ],
  },
  {
    title: "Fund Raising",
    items: [
      { label: "Fund Raising Overview", to: "/investors/fund-raising" },
      { label: "Preferential Issue / EGM 2023", to: "/investors/egm-2023" },
      { label: "Preferential Issue / EGM 2024", to: "/investors/egm-2024" },
      { label: "Preferential Issue / EGM 2025", to: "/investors/egm-2025" },
      { label: "Rights Issue", to: "/investors/rights-issue" },
    ],
  },
  {
    title: "Communications & Actions",
    items: [
      { label: "Other Statutory Communications", to: "/investors/statutory-communications" },
      { label: "Notice of Meeting", to: "/investors/notice-of-meeting" },
      { label: "Postal Ballot", to: "/investors/postal-ballot" },

      { label: "Investor Grievance", to: "/investors/grievance" },
      { label: "Analyst Call Recording & Transcript", to: "/investors/analyst-calls" },
      { label: "Related Party Disclosure", to: "/investors/related-party" },
      {
        label: "Corporate Presentation",
        href: "https://drive.google.com/file/d/1rzIJqAm_2555puHLzJfmInoZVvIXRPtY/view?usp=sharing",
      },
    ],
  },
];

export function InvestorsHub() {
  return (
    <PageShell
      eyebrow="Investors"
      title="Investor Relations"
      intro={
        <p>
          At Praxis Home Retail Limited, we are committed to transparency, accountability, and
          building long-term value for every stakeholder. This section brings together all statutory
          information, governance documents, financial reports, and shareholder resources in one
          place.
        </p>
      }
    >
      <div className="grid gap-8 md:grid-cols-2">
        {sections.map((s) => (
          <div
            key={s.title}
            className="rounded-2xl border border-cream-deep bg-card p-6 shadow-soft"
          >
            <h2 className="font-display text-xl font-semibold text-brown-deep">{s.title}</h2>
            <ul className="mt-4 divide-y divide-cream-deep">
              {s.items.map((it) => (
                <li key={it.label}>
                  {it.to ? (
                    <Link
                      to={it.to}
                      className="group flex items-center justify-between gap-3 py-3 text-sm text-foreground/85 hover:text-primary"
                    >
                      <span>{it.label}</span>
                      <ChevronRight className="h-4 w-4 flex-none text-warm-gray transition group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  ) : (
                    <a
                      href={it.href ?? "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-3 py-3 text-sm text-foreground/85 hover:text-primary"
                    >
                      <span>{it.label}</span>
                      <ExternalLink className="h-4 w-4 flex-none text-warm-gray group-hover:text-primary" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Investor Contacts */}
      <h2
        id="contacts"
        className="font-display mt-16 text-2xl font-semibold text-brown-deep md:text-3xl"
      >
        Investor Contact Information
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-cream-deep bg-cream-deep/40 p-6">
          <div className="flex items-center gap-2 text-primary">
            <Building2 className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-wider">
              Company Secretary &amp; Compliance Officer
            </p>
          </div>
          <p className="mt-3 font-display text-lg font-semibold text-brown-deep">
            Praxis Home Retail Limited
          </p>
          <address className="mt-2 not-italic text-sm leading-relaxed text-foreground/80">
            2nd Floor, Knowledge House, Shyam Nagar,
            <br />
            Off Jogeshwari-Vikhroli Link Road, Near Talav,
            <br />
            Jogeshwari (East), Mumbai – 400060, Maharashtra
          </address>
          <p className="mt-3 flex items-center gap-2 text-sm text-foreground/85">
            <Phone className="h-4 w-4 text-primary" /> +91 22 4518 4399
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-foreground/85">
            <Mail className="h-4 w-4 text-primary" /> investorrelations@praxisretail.in
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-foreground/85">
            <Globe className="h-4 w-4 text-primary" /> www.praxisretail.in
          </p>
        </div>
        <div className="rounded-2xl border border-cream-deep bg-cream-deep/40 p-6">
          <div className="flex items-center gap-2 text-primary">
            <Building2 className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-wider">
              Registrar &amp; Transfer Agent
            </p>
          </div>
          <p className="mt-3 font-display text-lg font-semibold text-brown-deep">
            MUFG Intime India Private Limited
          </p>
          <p className="text-xs italic text-warm-gray">
            (formerly Link Intime India Private Limited)
          </p>
          <address className="mt-2 not-italic text-sm leading-relaxed text-foreground/80">
            C-101, 1st Floor, 247 Park, LBS Marg, Surya Nagar,
            <br />
            Gandhi Nagar, Vikhroli (West), Mumbai – 400083, Maharashtra
          </address>
          <p className="mt-3 flex items-center gap-2 text-sm text-foreground/85">
            <Phone className="h-4 w-4 text-primary" /> 810 811 4949
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-foreground/85">
            <Mail className="h-4 w-4 text-primary" /> rnt.helpdesk@in.mpms.mufg.com
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-foreground/85">
            <Globe className="h-4 w-4 text-primary" /> https://in.mpms.mufg.com
          </p>
        </div>
      </div>
    </PageShell>
  );
}
