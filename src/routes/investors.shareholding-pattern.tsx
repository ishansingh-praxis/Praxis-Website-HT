import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { date: string; title: string; url: string };
const B =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Shareholding%20Pattern";

const years: { fy: string; rows: Row[] }[] = [
  {
    fy: "2025-26",
    rows: [
      {
        date: "30-Jun-2025",
        title: "Shareholding Pattern - 30-06-2025",
        url: `${B}/2025-26/ShareholderPattern.pdf`,
      },
      {
        date: "30-Sep-2025",
        title: "Shareholding Pattern - 30-09-2025",
        url: `${B}/2025-26/ShareholderPattern%20(1).pdf`,
      },
      {
        date: "31-Dec-2025",
        title: "Shareholding Pattern - 31-12-2025",
        url: `${B}/2025-26/ShareholderPattern%20(2).pdf`,
      },
      {
        date: "31-Mar-2026",
        title: "Shareholding Pattern - 31-03-2026",
        url: `${B}/2025-26/ShareholderPattern%20(3).pdf`,
      },
    ],
  },
  {
    fy: "2024-25",
    rows: [
      {
        date: "30-Jun-2024",
        title: "Shareholding Pattern - 30-06-2024",
        url: `${B}/2024-25/Shareholding_pattern-30-06-2024.pdf`,
      },
      {
        date: "30-Sep-2024",
        title: "Shareholding Pattern - 30-09-2024",
        url: `${B}/2024-25/Shareholding_pattern-30-09-2024.pdf`,
      },
      {
        date: "15-Oct-2024",
        title: "Shareholding Pattern - 15-10-2024",
        url: `${B}/2024-25/Shareholding_pattern-15-10-2024.pdf`,
      },
      {
        date: "31-Dec-2024",
        title: "Shareholding Pattern - 31-12-2024",
        url: `${B}/2024-25/Shareholding_pattern-31-12-2024.pdf`,
      },
      {
        date: "31-Mar-2025",
        title: "Shareholding Pattern - 31-03-2025",
        url: `${B}/2024-25/Shareholding_pattern-23-04-2025.pdf`,
      },
    ],
  },
  {
    fy: "2023-24",
    rows: [
      {
        date: "30-Jun-2023",
        title: "Shareholding Pattern as on 30-Jun-2023",
        url: `${B}/2023-24/ShareholdingPattern.pdf`,
      },
      {
        date: "30-Sep-2023",
        title: "Shareholding Pattern as on 30-Sep-2023",
        url: `${B}/2023-24/ShareholdingPattern_Reg31_Final.pdf`,
      },
      {
        date: "31-Dec-2023",
        title: "Shareholding Pattern as on 31-Dec-2023",
        url: `${B}/2023-24/ShareholdingPattern_31.12.2023.pdf`,
      },
    ],
  },
  {
    fy: "2022-23",
    rows: [
      {
        date: "31-Mar-2023",
        title: "Shareholding Pattern as on 31-Mar-2023",
        url: `${B}/2022-23/Praxis_Shareholding_Pattern_as_on_31-Mar-2023.pdf`,
      },
      {
        date: "31-Dec-2022",
        title: "Shareholding Pattern as on 31-Dec-2022",
        url: `${B}/2022-23/Praxis_Shareholding_Pattern_as_on_31-Dec-2022.pdf`,
      },
      {
        date: "30-Sep-2022",
        title: "Shareholding Pattern as on 30-Sep-2022",
        url: `${B}/2022-23/Praxis_Shareholding_Pattern_as_on_30-Sep-2022.pdf`,
      },
      {
        date: "30-Jun-2022",
        title: "Shareholding Pattern as on 30-Jun-2022",
        url: `${B}/2022-23/Praxis_Shareholding_Pattern_as_on_30-Jun-2022.pdf`,
      },
    ],
  },
  {
    fy: "2021-22",
    rows: [
      {
        date: "31-Mar-2022",
        title: "Shareholding Pattern as on 31-Mar-2022",
        url: `${B}/2021-22/Praxis_Shareholding_Pattern_as_on_31-Mar-2022_01.pdf`,
      },
      {
        date: "31-Dec-2021",
        title: "Shareholding Pattern as on 31-Dec-2021",
        url: `${B}/2021-22/Praxis_Shareholding_Pattern_as_on_31-Dec-2021_02.pdf`,
      },
      {
        date: "12-Oct-2021",
        title: "Shareholding Pattern Post Allotment 12-Oct-2021 – Rights Issue",
        url: `${B}/2021-22/Praxis_Shareholding_Pattern_Post_Allotment_12-Oct-2021%E2%80%93Rights_Issue.pdf`,
      },
      {
        date: "30-Sep-2021",
        title: "Shareholding Pattern as on 30-Sep-2021",
        url: `${B}/2021-22/Praxis_Shareholding_Pattern_as_on_30-Sep-2021.pdf`,
      },
      {
        date: "30-Jun-2021",
        title: "Shareholding Pattern as on 30-Jun-2021",
        url: `${B}/2021-22/Praxis_Shareholding_Pattern_as_on_30-Jun-2021.pdf`,
      },
      {
        date: "27-May-2021",
        title: "Shareholding Pattern as on 27-May-2021 – post conversion of CCDs",
        url: `${B}/2021-22/Praxis_Shareholding_Pattern_as_on_27-May-2021_%E2%80%93_post_conversion_of_CCDs.pdf`,
      },
    ],
  },
  {
    fy: "2020-21",
    rows: [
      {
        date: "31-Mar-2021",
        title: "Shareholding Pattern as on 31-Mar-2021",
        url: `${B}/2020-21/Praxis_Shareholding_Pattern_as_on_31-Mar-2021_changed.pdf`,
      },
      {
        date: "16-Jan-2021",
        title: "Shareholding Pattern as on 16-Jan-2021 – post conversion of CCDs",
        url: `${B}/2020-21/Praxis_Shareholding_Pattern_as_on_16-Jan-2021_%E2%80%93_post_conversion_of_CCDs.pdf`,
      },
      {
        date: "31-Dec-2020",
        title: "Shareholding Pattern as on 31-Dec-2020",
        url: `${B}/2020-21/Praxis-Shareholding-Pattern-as-on-31-Dec-2020.pdf`,
      },
      {
        date: "30-Sep-2020",
        title: "Shareholding Pattern as on 30-Sep-2020",
        url: `${B}/2020-21/Praxis-Shareholding-Pattern-as-on-30-Sep-2020.pdf`,
      },
      {
        date: "30-Jun-2020",
        title: "Shareholding Pattern as on 30-Jun-2020",
        url: `${B}/2020-21/Praxis-Shareholding-Pattern-as-on-30-Jun-2020.pdf`,
      },
    ],
  },
  {
    fy: "2019-20",
    rows: [
      {
        date: "31-Mar-2020",
        title: "Shareholding Pattern as on 31-Mar-2020",
        url: `${B}/2019-20/Praxis-Shareholding-Pattern-as-on-31-Mar-2020.pdf`,
      },
      {
        date: "11-Feb-2020",
        title: "Shareholding Pattern as on 11-Feb-2020 – post conversion of CCDs",
        url: `${B}/2019-20/Praxis-Shareholding-Pattern-as-on-11-Feb-2020%E2%80%93post-conversion-of-CCDs.pdf`,
      },
      {
        date: "31-Dec-2019",
        title: "Shareholding Pattern as on 31-Dec-2019",
        url: `${B}/2019-20/Praxis-Shareholding-Pattern-as-on-31-Dec-2019.pdf`,
      },
      {
        date: "30-Sep-2019",
        title: "Shareholding Pattern as on 30-Sep-2019",
        url: `${B}/2019-20/Praxis_Shareholding_Pattern_as_on_30-Sep-2019.pdf`,
      },
      {
        date: "30-Jun-2019",
        title: "Shareholding Pattern as on 30-Jun-2019",
        url: `${B}/2019-20/Praxis_Shareholding_Pattern_as_on_30-Jun-2019.pdf`,
      },
    ],
  },
  {
    fy: "2018-19",
    rows: [
      {
        date: "31-Mar-2019",
        title: "Shareholding Pattern as on 31-Mar-2019",
        url: `${B}/2018-19/Praxis-Shareholding-Pattern-as-on-31-Mar-2019.pdf`,
      },
      {
        date: "31-Dec-2018",
        title: "Shareholding Pattern as on 31-Dec-2018",
        url: `${B}/2018-19/Praxis-Shareholding-Pattern-as-on-31_Dec_2018.pdf`,
      },
      {
        date: "30-Sep-2018",
        title: "Shareholding Pattern as on 30-Sep-2018",
        url: `${B}/2018-19/Praxis-Shareholding-Pattern-as-on-30_Sep_2018.pdf`,
      },
      {
        date: "30-Jun-2018",
        title: "Shareholding Pattern as on 30-Jun-2018",
        url: `${B}/2018-19/Praxis-Shareholding-Pattern-as-on-30_Jun_2018.pdf`,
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
    </section>
  );
}

export function Page() {
  return (
    <PageShell
      eyebrow="Investors"
      title="Shareholding Pattern"
      intro={<p>Quarterly shareholding pattern filings under Regulation 31 of SEBI LODR.</p>}
    >
      {years.map((y) => (
        <YearTable key={y.fy} fy={y.fy} rows={y.rows} />
      ))}
    </PageShell>
  );
}
