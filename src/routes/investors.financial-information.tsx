import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

const items: { label: string; to?: string }[] = [
  { label: "Financial Results", to: "/investors/financial-results" },
  { label: "Shareholding Pattern", to: "/investors/shareholding-pattern" },
  { label: "Others", to: "/investors/others" },
  { label: "Subsidiary Financials", to: "/investors/subsidiary-financials" },
  { label: "Secretarial Compliance Report", to: "/investors/secretarial-compliance" },
  { label: "Deviation or Variation report" },
  { label: "Regulation 30 disclosures", to: "/investors/regulation-30" },
  { label: "Unclaimed Suspense Account", to: "/investors/unclaimed-suspense" },
  { label: "Statutory Documents", to: "/investors/statutory-communications" },
  { label: "Praxis BSE-NSE Listing Approval", to: "/investors/listing-approval" },
];

export function Page() {
  return (
    <PageShell
      eyebrow="Investors"
      title="Financial Information"
      intro={
        <p>Financial reports, shareholding details and statutory disclosures for the company.</p>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((i) => {
          const inner = (
            <>
              <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-accent text-primary">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-brown-deep group-hover:text-primary">
                  {i.label}
                </p>
                <p className="mt-1 text-xs text-warm-gray">View / Download document</p>
              </div>
            </>
          );
          const cls =
            "group flex items-start gap-4 rounded-2xl border border-cream-deep bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-warm";
          return i.to ? (
            <Link key={i.label} to={i.to} className={cls}>
              {inner}
            </Link>
          ) : (
            <a key={i.label} href="#" className={cls}>
              {inner}
            </a>
          );
        })}
      </div>
    </PageShell>
  );
}
