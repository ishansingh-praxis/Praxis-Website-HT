import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { title: string; url: string };
const B =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Financial-Results";

const years: { fy: string; rows: Row[] }[] = [
  {
    fy: "2024-25",
    rows: [
      { title: "Financial Results - Q1 FY 25", url: `${B}/2024-25/FinancialResults_Q1FY25.pdf` },
      { title: "Financial Results - Q2 FY 25", url: `${B}/2024-25/FinancialResults_Q2FY25.pdf` },
      {
        title: "Financial Results - Q3 FY 25",
        url: `${B}/2024-25/Financial%20Results%20-Q3-25.pdf`,
      },
      { title: "Financial Results - Q4 FY-25", url: `${B}/2024-25/FinancialResults-Q4FY-25.pdf` },
    ],
  },
  {
    fy: "2023-24",
    rows: [
      {
        title: "Financial Results Q1 FY 24",
        url: `${B}/2023-24/SEIntimationFinancialResults_June2023.pdf`,
      },
      {
        title: "Financial Results Q2 FY 24",
        url: `${B}/2023-24/SEOutcomeBoardMeeting03112023FINAL.pdf`,
      },
      {
        title: "Financial Results Q3 FY 24",
        url: `${B}/2023-24/SEOutcomeBMApprovalofFinancialResultsforDecemberQuarter.pdf`,
      },
      {
        title: "Financial Results Q4 FY 24",
        url: `${B}/2023-24/SEintimationBMoutcome23052024upload.pdf`,
      },
    ],
  },
  {
    fy: "2022-23",
    rows: [
      { title: "Financial Results Q4 FY 23", url: `${B}/2022-23/SEintimationOUTCOME27052023.pdf` },
      { title: "Financial Results Q3 FY 23", url: `${B}/2022-23/Financial_Results_Q3_FY_23.pdf` },
      { title: "Financial Results Q2 FY 23", url: `${B}/2022-23/Financial_Results_Q2_FY_23.pdf` },
      { title: "Financial Results Q1 FY 23", url: `${B}/2022-23/Financial_Results_Q1_FY_23.pdf` },
    ],
  },
  {
    fy: "2021-22",
    rows: [
      {
        title: "Financial Results Q4 FY 22",
        url: `${B}/2021-22/PRAXIS_Outcome_Board_Meeting_14-May-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "Financial Results Q3 FY 22",
        url: `${B}/2021-22/PRAXIS_Outcome_Board_Meeting_27-Jan-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "Financial Results Q2 FY 22",
        url: `${B}/2021-22/PRAXIS_Outcome_Board_Meeting_27-Oct-2021_to_BSE-NSE.pdf`,
      },
      { title: "Financial Results Q1 FY 22", url: `${B}/2021-22/Financial_Results_Q1_FY_22.pdf` },
    ],
  },
  {
    fy: "2020-21",
    rows: [
      { title: "Financial Results Q4 FY 21", url: `${B}/2020-21/Financial_Results_Q4_FY_21.pdf` },
      { title: "Financial Results Q3 FY 21", url: `${B}/2020-21/Financial_Results_Q3_FY_21.pdf` },
      { title: "Financial Results Q2 FY 21", url: `${B}/2020-21/Financial-Results-Q2-FY21.pdf` },
      { title: "Financial Results Q1 FY 21", url: `${B}/2020-21/Financial-Results-Q1-FY21.pdf` },
    ],
  },
  {
    fy: "2019-20",
    rows: [
      { title: "Financial Results Q4 FY20", url: `${B}/2019-20/Financial-Results-Q4FY20.pdf` },
      { title: "Financial Results Q3 FY20", url: `${B}/2019-20/Financial-Results-Q3-FY20.pdf` },
      { title: "Financial Results Q2 FY20", url: `${B}/2019-20/Financial_Results_Q2_FY20.pdf` },
      { title: "Financial Results Q1 FY20", url: `${B}/2019-20/Financial_Results_Q1_FY20.pdf` },
    ],
  },
  {
    fy: "2018-19",
    rows: [
      {
        title: "Financial Results Q1 FY19",
        url: `${B}/2018-19/PHRL-Outcome-Board-Meeting-06-08-2018.pdf`,
      },
      { title: "Financial Results Q2 FY19", url: `${B}/2018-19/Financial-Results-Q2_FY19.pdf` },
      { title: "Financial Results Q3 FY19", url: `${B}/2018-19/Financial-Results-Q3_FY19.pdf` },
      { title: "Financial Results Q4 FY19", url: `${B}/2018-19/Financial_Results_Q4_FY19.pdf` },
    ],
  },
  {
    fy: "2017-18",
    rows: [
      {
        title: "Financial Results Q3 FY18",
        url: `${B}/2017-18/PHRL_Outcome_Board_Meeting_14022018.pdf`,
      },
      {
        title: "Financial Results Q4 FY18",
        url: `${B}/2017-18/PHRL_Outcome_Board_Meeting_28052018.pdf`,
      },
    ],
  },
];

function YearTable({ fy, rows }: { fy: string; rows: Row[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-semibold text-brown-deep">FY {fy}</h2>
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
      eyebrow="Investors · Financials"
      title="Financial Results"
      intro={<p>Quarterly financial results filed with the Stock Exchanges.</p>}
    >
      <h2 className="font-display text-3xl font-semibold text-brown-deep">Quarterly Results</h2>
      {years.map((y) => (
        <YearTable key={y.fy} fy={y.fy} rows={y.rows} />
      ))}
    </PageShell>
  );
}
