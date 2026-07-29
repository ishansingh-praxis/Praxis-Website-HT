import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

const items: { to: string; label: string }[] = [
  { to: "/investors/egm-2023", label: "Preferential Issue / EGM 2023" },
  { to: "/investors/egm-2024", label: "Preferential Issue / EGM 2024" },
  { to: "/investors/egm-2025", label: "Preferential Issue / EGM 2025" },
  { to: "/investors/rights-issue", label: "Rights Issue" },
  { to: "/investors/rights-issue-2025", label: "Rights Issue 2025" },
];

export function Page() {
  return (
    <PageShell
      eyebrow="Investors"
      title="Fund Raising"
      intro={
        <p>
          Preferential issues, EGM notices and rights issue disclosures for Praxis Home Retail
          Limited.
        </p>
      }
    >
      <ul className="divide-y divide-cream-deep overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft">
        {items.map((it) => (
          <li key={it.label}>
            <Link
              to={it.to}
              className="group flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-cream-deep/50"
            >
              <span className="text-sm text-foreground/85 group-hover:text-primary md:text-base">
                {it.label}
              </span>
              <ChevronRight className="h-4 w-4 text-warm-gray transition group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
