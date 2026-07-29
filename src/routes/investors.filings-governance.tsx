import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { date: string; title: string; url: string };

const BASE =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Integrated%20Filings/Governance";

const fy2526: Row[] = [
  {
    date: "30-June-2025",
    title: "Integrated Filing Governance",
    url: `${BASE}/FY%202025-26/IntegratedFilingGovernance.pdf`,
  },
  {
    date: "30-Sept-2025",
    title: "Integrated Governance",
    url: `${BASE}/FY%202025-26/IntegratedGovernance.pdf`,
  },
  {
    date: "31-Dec-2025",
    title: "Integrated Filings (Governance)",
    url: `${BASE}/FY%202025-26/IntegratedFilings.pdf`,
  },
  {
    date: "31-Mar-2026",
    title: "Integrated Filings (Governance)",
    url: `${BASE}/FY%202025-26/GovernanceReport.pdf`,
  },
];

const fy2425: Row[] = [
  {
    date: "31-March-2025",
    title: "Integrated Filing Governance",
    url: `${BASE}/FY%202024-25/IntegratedFilingGovernance%20(1).pdf`,
  },
];

function FYTable({ year, rows }: { year: string; rows: Row[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-semibold text-brown-deep">FY {year}</h2>
      {rows.length === 0 ? (
        <p className="mt-3 rounded-xl border border-dashed border-cream-deep bg-cream-deep/40 p-5 text-sm italic text-warm-gray">
          No filings listed yet for this financial year.
        </p>
      ) : (
        <div className="mt-4 overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft">
          <table className="w-full text-sm">
            <thead className="bg-cream-deep/60 text-left text-xs font-semibold uppercase tracking-wider text-brown-deep">
              <tr>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-deep">
              {rows.map((r, i) => (
                <tr key={i} className="hover:bg-cream-deep/30">
                  <td className="whitespace-nowrap px-5 py-3 text-foreground/85">{r.date}</td>
                  <td className="px-5 py-3 text-foreground/85">{r.title}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-3">
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <Eye className="h-4 w-4" /> Preview
                      </a>
                      <a
                        href={r.url}
                        download
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <Download className="h-4 w-4" /> Download
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export function Page() {
  return (
    <PageShell eyebrow="Investors · Governance" title="Integrated Filings (Governance)">
      <FYTable year="2025-26" rows={fy2526} />
      <FYTable year="2024-25" rows={fy2425} />
    </PageShell>
  );
}
