import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

const items: { label: string; to?: string }[] = [
  { label: "Notice of Meeting", to: "/investors/notice-of-meeting" },
  { label: "Postal Ballot", to: "/investors/postal-ballot" },
  { label: "Deviation or Variation" },
  {
    label: "Corporate Governance Report — Scheme of Arrangement",
    to: "/investors/scheme-of-arrangement",
  },
  { label: "Advertisements in Newspaper", to: "/investors/advertisements" },
];

export function Page() {
  return (
    <PageShell
      eyebrow="Investors"
      title="Other Statutory Communications"
      intro={
        <p>
          Statutory notices, reports and public communications issued by Praxis Home Retail Limited.
        </p>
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
