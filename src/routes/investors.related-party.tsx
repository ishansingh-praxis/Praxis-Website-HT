import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { title: string; url: string };

const BASE =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Related-Party-Disclosure";

const groups: { year: string; rows: Row[] }[] = [
  {
    year: "2022-23",
    rows: [
      {
        title: "PRAXIS Related Party Disclosure HY 30-Sep-2022",
        url: `${BASE}/2022-23/PRAXIS_Related_Party_Disclosure_HY_30-Sep-2022.pdf`,
      },
      {
        title: "PRAXIS Related Party Disclosure HY 31-March-2023",
        url: `${BASE}/2022-23/SEIntimation.pdf`,
      },
    ],
  },
  {
    year: "2021-22",
    rows: [
      {
        title: "PRAXIS Related Party Disclosure HY 31-Mar-2022",
        url: `${BASE}/2021-22/PRAXIS_Related_Party_Disclosure_HY_31-Mar-2022.pdf`,
      },
      {
        title: "PRAXIS Related Party Disclosure HY 30-Sep-2021",
        url: `${BASE}/2021-22/PRAXIS_Related_Party_Disclosure_HY_30-Sep-2021.pdf`,
      },
    ],
  },
  {
    year: "2020-21",
    rows: [
      {
        title: "PRAXIS Related Party Disclosure HY 31-Mar-2021",
        url: `${BASE}/2020-21/PRAXIS_Related_Party_Disclosure_HY_31-Mar-2021.pdf`,
      },
      {
        title: "PRAXIS Related Party Disclosure HY 30-Sep-2020",
        url: `${BASE}/2020-21/PRAXIS-Related-Party-Disclosure-HY-30-Sep-2020.pdf`,
      },
    ],
  },
  {
    year: "2019-20",
    rows: [
      {
        title: "PRAXIS Related Party Disclosure HY 31-Mar-2020",
        url: `${BASE}/2019-20/PRAXIS-Related-Party-Disclosure-HY-31-Mar-2020.pdf`,
      },
      {
        title: "PRAXIS Related Party Disclosure HY 30-Sep-2019",
        url: `${BASE}/2019-20/PRAXIS_Related_Party_Disclosure_HY_30-Sep-2019.pdf`,
      },
    ],
  },
  {
    year: "2018-19",
    rows: [
      {
        title: "PRAXIS Related Party Disclosure HY 31-Mar-2019",
        url: `${BASE}/2018-19/PRAXIS_Related-Party-Disclosure-HY_31-Mar-2019.pdf`,
      },
    ],
  },
];

function YearTable({ year, rows }: { year: string; rows: Row[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-semibold text-brown-deep">{year}</h2>
      <div className="mt-4 overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft">
        <table className="w-full text-sm">
          <thead className="bg-cream-deep/60 text-left text-xs font-semibold uppercase tracking-wider text-brown-deep">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-deep">
            {rows.map((r, i) => (
              <tr key={i} className="hover:bg-cream-deep/30">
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
    </section>
  );
}

export function Page() {
  return (
    <PageShell
      eyebrow="Governance"
      title="Related Party Disclosure"
      intro={
        <p>
          Half-yearly disclosures on Related Party Transactions of Praxis Home Retail Limited in
          compliance with SEBI (LODR) Regulations.
        </p>
      }
    >
      {groups.map((g) => (
        <YearTable key={g.year} year={g.year} rows={g.rows} />
      ))}
    </PageShell>
  );
}
