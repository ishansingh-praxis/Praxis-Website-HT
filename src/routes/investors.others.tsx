import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { date?: string; title: string; url: string };
const B = "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/others";

const years: { fy: string; rows: Row[] }[] = [
  {
    fy: "2024-25",
    rows: [
      { title: "RPT - H1 FY 25", url: `${B}/2024-25/RPT-H1-FY-25.pdf` },
      {
        title: "Intimation of Board Meeting - 11 November 2024",
        url: `${B}/2024-25/IntimationofBoardMeeting-11November2024.pdf`,
      },
    ],
  },
  {
    fy: "2023-24",
    rows: [
      {
        date: "30-Jun-2023",
        title: "Intimation dated 30-Jun-2023 to BSE-NSE Window Closure",
        url: `${B}/2023-24/SEIntimation30062023TWC.pdf`,
      },
      {
        date: "29-Sept-2023",
        title: "Intimation dated 29-September-2023 to BSE-NSE Window Closure",
        url: `${B}/2023-24/SEIntimation30092023TradingWindowClosure.pdf`,
      },
      {
        date: "29-Dec-2023",
        title: "Intimation dated 29-December-2023 to BSE-NSE Window Closure",
        url: `${B}/2023-24/SEIntimation30122023TradingWindowClosuresigned.pdf`,
      },
    ],
  },
  {
    fy: "2022-23",
    rows: [
      {
        date: "14-Mar-2023",
        title: "PRAXIS Outcome Board Meeting 14-Mar-2023 to BSE-NSE – Others",
        url: `${B}/2022-23/PRAXIS_Outcome_Board_Meeting_14-Mar-2023_to_BSE-NSE%E2%80%93Others.pdf`,
      },
      {
        date: "14-Mar-2023",
        title: "PRAXIS Outcome Board Meeting 14-Mar-2023 to BSE-NSE – Right Issue",
        url: `${B}/2022-23/PRAXIS_Outcome_Board_Meeting_14-Mar-2023_to_BSE-NSE%E2%80%93Right_Issue.pdf`,
      },
      {
        date: "06-Feb-2023",
        title: "PRAXIS Outcome Board Meeting 06-Feb-2023 to BSE-NSE – Unaudited Financials Results",
        url: `${B}/2022-23/PRAXIS_Outcome_Board_Meeting_06-Feb-2023_to_BSE-NSE%E2%80%93Unaudited_Financials_Results.pdf`,
      },
      {
        date: "31-Dec-2022",
        title: "PRAXIS Intimation dated 31-Dec-2022 to BSE-NSE Window Closure",
        url: `${B}/2022-23/PRAXIS_Intimation_dated_31-Dec-2022_to_BSE-NSE_Window_Closure.pdf`,
      },
      {
        date: "03-Nov-2022",
        title: "PRAXIS Outcome Board Meeting 03-Nov-2022 to BSE-NSE - Grant of ESOP",
        url: `${B}/2022-23/PRAXIS_Outcome_Board_Meeting_03-Nov-2022_to_BSE-NSE-Grant_of_ESOP_1.pdf`,
      },
      {
        date: "03-Nov-2022",
        title: "PRAXIS Outcome Board Meeting 03-Nov-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_Outcome_Board_Meeting_03-Nov-2022_to_BSE-NSE.pdf`,
      },
      {
        date: "30-Sep-2022",
        title: "PRAXIS Intimation dated 30-Sep-2022 to BSE-NSE Window Closure",
        url: `${B}/2022-23/PRAXIS_Intimation_dated_30-Sep-2022_to_BSE-NSE_Window_Closure.pdf`,
      },
      {
        date: "05-Aug-2022",
        title: "PRAXIS Outcome Board Meeting 05-Aug-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_Outcome_Board_Meeting_05-Aug-2022_to_BSE-NSE.pdf`,
      },
      {
        date: "30-Jun-2022",
        title: "PRAXIS Intimation dated 30-Jun-2022 to BSE-NSE Window Closure",
        url: `${B}/2022-23/PRAXIS_Intimation_dated_30-Jun-2022_to_BSE-NSE_Window_Closure.pdf`,
      },
      {
        date: "14-May-2022",
        title: "PRAXIS Outcome Board Meeting 14-May-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_Outcome_Board_Meeting_14-May-2022_to_BSE-NSE.pdf`,
      },
    ],
  },
  {
    fy: "2021-22",
    rows: [
      {
        date: "31-Mar-2022",
        title: "PRAXIS Intimation dated 31-Mar-2022 to BSE-NSE Window Closure",
        url: `${B}/2021-22/PRAXIS_Intimation_dated_31-Mar-2022_to_BSE-NSE_Window_Closure.pdf`,
      },
      {
        date: "27-Jan-2022",
        title: "PRAXIS Outcome Board Meeting 27-Jan-2022 to BSE-NSE - Grant of ESOP",
        url: `${B}/2021-22/PRAXIS_Outcome_Board_Meeting_27-Jan-2022_to_BSE-NSE-Grant_of_ESOP.pdf`,
      },
      {
        date: "27-Jan-2022",
        title: "PRAXIS Outcome Board Meeting 27-Jan-2022 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Outcome_Board_Meeting_27-Jan-2022_to_BSE-NSE.pdf`,
      },
      {
        date: "30-Dec-2021",
        title: "PRAXIS Intimation dated 30-Dec-2021 to BSE-NSE Window Closure",
        url: `${B}/2021-22/PRAXIS_Intimation_dated_30-Dec-2021_to_BSE-NSE_Window_Closure.pdf`,
      },
      {
        date: "13-Dec-2021",
        title: "PRAXIS (Reg-44) Postal Ballot Results dated 13-12-2021 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_(Reg-44)_Postal_Ballot_Results_dated_13-12-2021_to_BSE-NSE.pdf`,
      },
      {
        date: "27-Oct-2021",
        title: "PRAXIS Outcome Board Meeting 27-Oct-2021 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Outcome_Board_Meeting_27-Oct-2021_to_BSE-NSE.pdf`,
      },
      {
        date: "12-Oct-2021",
        title: "PRAXIS Intimation of Basis of Allotment to BSE NSE – Rights Issue",
        url: `${B}/2021-22/PRAXIS_Intimation_of_Basis_of_Allotment_to_BSE_NSE%E2%80%93Rights%20Issue.pdf`,
      },
      {
        date: "12-Oct-2021",
        title: "PRAXIS COD Outcome 12-Oct-2021 to BSE-NSE - Rights Issue Allotment",
        url: `${B}/2021-22/PRAXIS_COD_Outcome_12-Oct-2021_to_BSE-NSE-Rights_Issue_Allotment.pdf`,
      },
      {
        date: "30-Sep-2021",
        title: "PRAXIS Intimation dated 30-Sep-2021 to BSE-NSE Window Closure",
        url: `${B}/2021-22/PRAXIS_dated_30_Sep_2021_to_BSE-NSE_Retry.pdf`,
      },
      {
        date: "09-Sep-2021",
        title: "PRAXIS COD Outcome 09-Sep-2021 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_COD_Outcome_09-Sep-2021_to_BSE-NSE.pdf`,
      },
      {
        date: "02-Sep-2021",
        title: "PRAXIS Outcome Board Meeting 02-Sep-2021 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Outcome_Board_Meeting_02-Sep-2021_to_BSE-NSE.pdf`,
      },
      {
        date: "02-Sep-2021",
        title: "PRAXIS Record date Intimation dated 02-Sep-2021 to BSE-NSE for Rights Issue",
        url: `${B}/2021-22/PRAXIS_Intimation_dated_02-Sep-2021_to_BSE-NSE_Window_Opening.pdf`,
      },
      {
        date: "30-Aug-2021",
        title: "PRAXIS Intimation dated 30-Aug-2021 to BSE-NSE Window Closure",
        url: `${B}/2021-22/PRAXIS_Intimation_dated_30-Aug-2021_to_BSE-NSE_Window_Closure.pdf`,
      },
      {
        date: "09-Aug-2021",
        title: "PRAXIS Outcome Board Meeting 09-Aug-2021 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Outcome_Board_Meeting_09-Aug-2021_to_BSE-NSE.pdf`,
      },
      {
        date: "30-Jun-2021",
        title: "PRAXIS Intimation dated 30-Jun-2021 to BSE-NSE Window Closure",
        url: `${B}/2021-22/PRAXIS_Intimation_dated_30-Jun-2021_to_BSE-NSE_Window_Closure.pdf`,
      },
      {
        date: "30-Jun-2021",
        title: "PRAXIS Outcome Board Meeting 30-Jun-2021 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Outcome_Board_Meeting_30-Jun-2021_to_BSE-NSE.pdf`,
      },
      {
        date: "27-May-2021",
        title: "PRAXIS COD Outcome 27-05-2021 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_COD_Outcome_27-05-2021_to_BSE-NSE.pdf`,
      },
    ],
  },
  {
    fy: "2020-21",
    rows: [
      {
        date: "31-Mar-2021",
        title: "PRAXIS Intimation dated 31-Mar-2021 to BSE-NSE Window Closure",
        url: `${B}/2020-21/PRAXIS_Intimation_dated_31-Mar-2021_to_BSE-NSE_Window_Closure.pdf`,
      },
      {
        date: "11-Mar-2021",
        title: "PRAXIS Outcome Board Meeting 11-Mar-2021 to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_Outcome_Board_Meeting_11-Mar-2021_to_BSE-NSE.pdf`,
      },
      {
        date: "18-Feb-2021",
        title: "PRAXIS Order By Securities Appellate Tribunal to BSE NSE",
        url: `${B}/2020-21/PRAXIS-Order-By-Securities-Appellate-Tribunal-to-BSE-NSE.pdf`,
      },
      {
        date: "17-Feb-2021",
        title: "PRAXIS Updates - Order of SAT",
        url: `${B}/2020-21/BSENSESATStayOrderdisclosure17022021.pdf`,
      },
      {
        date: "12-Feb-2021",
        title: "PRAXIS Postal Ballot Voting Results dated 12-02-2021 to BSE-NSE",
        url: `${B}/2020-21/PRAXIS-Postal-Ballot-Voting-Results-dated-12-02-2021-to-BSE-NSE.pdf`,
      },
      {
        date: "04-Feb-2021",
        title: "Announcement under Regulation 30 - Updates",
        url: `${B}/2020-21/Announcement-under-Regulation-30-Updates.pdf`,
      },
      {
        date: "29-Jan-2021",
        title: "Addendum to PRAXIS Outcome Board Meeting 29-Jan-2021 to BSE-NSE",
        url: `${B}/2020-21/Addendum-to-PRAXIS-Outcome-Board-Meeting-29-Jan-2021-to-BSE-NSE.pdf`,
      },
      {
        date: "29-Jan-2021",
        title: "PRAXIS Outcome Board Meeting 29-Jan-2021 to BSE-NSE",
        url: `${B}/2020-21/PRAXIS-Outcome-Board-Meeting-29-Jan-2021-to-BSE-NSE.pdf`,
      },
      {
        date: "16-Jan-2021",
        title: "PRAXIS COD Outcome 16-01-2021 to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_COD_Outcome_16-01-2021_to_BSE-NSE.pdf`,
      },
      {
        date: "31-Dec-2020",
        title: "PRAXIS Intimation dated 31-Dec-2020 to BSE-NSE Window Closure",
        url: `${B}/2020-21/PRAXIS-Intimation-dated-31-Dec-2020-to-BSE-NSE-Window-Closure.pdf`,
      },
      {
        date: "27-Oct-2020",
        title: "PRAXIS Outcome Board Meeting 27-Oct-2020",
        url: `${B}/2020-21/PRAXIS-Outcome-Board-Meeting-27-Oct-2020.pdf`,
      },
      {
        date: "30-Sep-2020",
        title: "PRAXIS Intimation dated 30-Sep-2020 to BSE-NSE Window Closure",
        url: `${B}/2020-21/PRAXIS-Intimation-dated-30-Sep-2020-to-BSE-NSE-Window-Closure.pdf`,
      },
      {
        date: "30-Jun-2020",
        title: "PRAXIS Intimation dated 30-Jun-2020 to BSE-NSE Window Closure",
        url: `${B}/2020-21/PRAXIS-Intimation-dated-30-Jun-2020-to-BSE-NSE-Window-Closure.pdf`,
      },
    ],
  },
  {
    fy: "2019-20",
    rows: [
      {
        date: "31-Mar-2020",
        title: "PRAXIS Intimation dated 31-Mar-2020 to BSE-NSE Window Closure",
        url: `${B}/2019-20/PRAXIS-Intimation-dated-31-Mar-2020-to-BSE-NSE_Window-Closure.pdf`,
      },
      {
        date: "07-Feb-2020",
        title: "Praxis BM outcome dated 07-02-2020 to BSE – NSE",
        url: `${B}/2019-20/PRAXIS-BM-Outcome-dated-07-02-2020-to-BSE-NSE.pdf`,
      },
      {
        date: "31-Dec-2019",
        title: "PRAXIS Intimation of Closure of Trading Window 31-Dec-2019 to BSE-NSE",
        url: `${B}/2019-20/PRAXIS-Intimation-of-Closure-of-Trading-Window%2031-Mar-2019-to-BSE-NSE.pdf`,
      },
      {
        date: "30-Sep-2019",
        title: "PRAXIS BM 30-SEP-2019 Outcome to BSE-NSE",
        url: `${B}/2019-20/PRAXIS_BM_30-SEP-2019_Outcome_to_BSE-NSE.pdf`,
      },
      {
        date: "25-Sep-2019",
        title: "PRAXIS BM 30-SEP-2019 Intimation to BSE NSE and Closure of Trading Window",
        url: `${B}/2019-20/PRAXIS_BM_30_SEP_2019_Intimation_to_BSE_NSE_and_Closure_of_Trading_Window.pdf`,
      },
      {
        date: "07-Aug-2019",
        title: "Board Meeting Outcome dated 07-Aug-2019 to BSE – NSE",
        url: `${B}/2019-20/Board-Meeting-Outcome-dated-07-Aug-2019-to-BSE%E2%80%93NSE.pdf`,
      },
      {
        date: "28-Jun-2019",
        title: "PRAXIS Intimation of Closure of Trading Window 30-Jun-2019 to BSE NSE",
        url: `${B}/2019-20/PRAXIS-Intimation-of-Closure-of-Trading-Window-30-Jun-2019-to-BSE-NSE.pdf`,
      },
      {
        date: "04-Apr-2019",
        title: "PRAXIS Intimation of Closure of Trading Window 31-Mar-2019 to BSE NSE",
        url: `${B}/2019-20/PRAXIS-Intimation-of-Closure-of-Trading-Window%2031-Mar-2019-to-BSE-NSE.pdf`,
      },
    ],
  },
  {
    fy: "2018-19",
    rows: [
      {
        date: "27-Mar-2019",
        title: "PRAXIS NRC Outcome 27-Mar-2019 to BSE-NSE",
        url: `${B}/2018-19/PRAXIS-NRC-Outcome-27-Mar-2019-to-BSE-NSE.pdf`,
      },
      {
        date: "02-Jan-2019",
        title: "PRAXIS Intimation dated 02-01-2019 to BSE-NSE",
        url: `${B}/2018-19/PRAXIS-Intimation-dated-02-01-2019-to-BSE-NSE.pdf`,
      },
    ],
  },
];

function YearTable({ fy, rows }: { fy: string; rows: Row[] }) {
  const hasDate = rows.some((r) => r.date);
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-semibold text-brown-deep">FY {fy}</h2>
      <div className="mt-4 overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft">
        <table className="w-full text-sm">
          <thead className="bg-cream-deep/60 text-left text-xs font-semibold uppercase tracking-wider text-brown-deep">
            <tr>
              {hasDate && <th className="px-5 py-3">Date</th>}
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-deep">
            {rows.map((r, i) => (
              <tr key={i} className="hover:bg-cream-deep/30">
                {hasDate && (
                  <td className="whitespace-nowrap px-5 py-3 text-foreground/85">
                    {r.date ?? "—"}
                  </td>
                )}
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
      title="Others"
      intro={
        <p>
          Board meeting outcomes, trading window intimations, postal ballot results and other
          disclosures.
        </p>
      }
    >
      {years.map((y) => (
        <YearTable key={y.fy} fy={y.fy} rows={y.rows} />
      ))}
    </PageShell>
  );
}
