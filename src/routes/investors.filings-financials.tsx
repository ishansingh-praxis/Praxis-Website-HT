import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { date: string; title: string; url: string };

const BASE =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Integrated%20Filings/Financials";

const fy2526: Row[] = [
  {
    date: "Q1-26",
    title: "Integrated Filing (Financials) - Q1-26",
    url: `${BASE}/FY%202025-26/IntegratedFiling.pdf`,
  },
  {
    date: "Q2-26",
    title: "Integrated Filing (Financials) - Q2-26",
    url: `${BASE}/FY%202025-26/IntegratedFiling-Q2-26.pdf`,
  },
  {
    date: "Q3-26",
    title: "Integrated Filing (Financials) - Q3-26",
    url: `${BASE}/FY%202025-26/IntegratedFilingFinancials-Q3-26.pdf`,
  },
  {
    date: "Q4-26",
    title: "Integrated Filing (Financials) - Q4-26",
    url: `${BASE}/FY%202025-26/IntegratedFilingFinancials-Q4-26.pdf`,
  },
];

const fy2425: Row[] = [
  {
    date: "Q1-26",
    title: "Integrated Filing (Financials) - Q1-26",
    url: `${BASE}/FY%202024-25/IntegratedFiling.pdf`,
  },
  {
    date: "Q2-26",
    title: "Integrated Filing (Financials) - Q2-26",
    url: `${BASE}/FY%202024-25/IntegratedFiling-Q2-26.pdf`,
  },
  {
    date: "Q3-26",
    title: "Integrated Filing (Financials) - Q3-26",
    url: `${BASE}/FY%202024-25/IntegratedFilingFinancials-Q3-26.pdf`,
  },
  {
    date: "Q4-26",
    title: "Integrated Filing (Financials) - Q4-26",
    url: `${BASE}/FY%202024-25/IntegratedFilingFinancials-Q4-26.pdf`,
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
    <PageShell eyebrow="Investors · Financials" title="Integrated Filings (Financials)">
      <FYTable year="2025-26" rows={fy2526} />
      <FYTable year="2024-25" rows={fy2425} />
    </PageShell>
  );
}
