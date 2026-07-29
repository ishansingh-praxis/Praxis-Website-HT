import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { date: string; title: string; url: string };
const B =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Postal-Ballot";

const years: { fy: string; rows: Row[] }[] = [
  {
    fy: "2025-26",
    rows: [
      {
        date: "06-Feb-2026",
        title: "Postal Ballot Notice Dated 06-Feb-2026",
        url: `${B}/2025-26/Postal_Ballot_Notice_06022026.pdf`,
      },
      {
        date: "06-Feb-2026",
        title: "Stock exchange intimation postal ballot notice - 06-Feb-2026",
        url: `${B}/2025-26/Stock-exchange-intimation-postal-ballot-notice-06-Feb-2026.pdf`,
      },
      {
        date: "07-Feb-2026",
        title: "Newspaper publication - 07-Feb-2026",
        url: `${B}/2025-26/Newspaper-publication-07-Feb-2026.pdf`,
      },
      {
        date: "09-March-2026",
        title: "Scrutinizer's Report and Voting Results - 09-Mar-2026",
        url: `${B}/2025-26/Scrutinizer-Report-and-Voting-Results-09-Mar-2026.pdf`,
      },
    ],
  },
  {
    fy: "2024-25",
    rows: [
      {
        date: "30-July-2024",
        title: "Postal Ballot Notice dated 26-July-2024",
        url: `${B}/2024-25/Praxis_Postal_Ballot_Notice_26072024.pdf`,
      },
      {
        date: "30-July-2024",
        title: "Stock exchange intimation postal ballot notice",
        url: `${B}/2024-25/BSENSEIntimationPostalballotNotice260724.pdf`,
      },
      {
        date: "30-Aug-2024",
        title: "Scrutinizer Report and Postal Ballot Voting Results",
        url: `${B}/2024-25/ScrutinizerReportandPostalBallotVotingResults.pdf`,
      },
      {
        date: "11-Nov-2024",
        title: "Notice of Postal Ballot - 11 Nov 2024",
        url: `${B}/2024-25/NoticeofPostalBallot-11Nov2024.pdf`,
      },
      {
        date: "14-Dec-2024",
        title: "Scrutinizer Report and Postal Ballot Voting Results - 14 December 2024",
        url: `${B}/2024-25/ScrutinizerReportandPostalBallotVotingResults%20(1).pdf`,
      },
    ],
  },
  {
    fy: "2023-24",
    rows: [
      {
        date: "01-Jun-2023",
        title: "Postal Ballot Notice dated 01-June-2023",
        url: `${B}/2023-24/Postal_Ballot_Notice_final_upload_310523.pdf`,
      },
      {
        date: "01-Jun-2023",
        title: "Stock Exchange Intimation for Postal Ballot Notice",
        url: `${B}/2023-24/BSENSEIntimationPostalballotNoticeSigned.pdf`,
      },
      {
        date: "02-Jun-2023",
        title: "Stock Exchange Intimation for Newspaper Advertisement of Postal Ballot Notice",
        url: `${B}/2023-24/BSENSEIntimationNewspaperAdvertisementSigned.pdf`,
      },
      {
        date: "04-July-2023",
        title: "Postal Ballot Results under Regulation 44",
        url: `${B}/2023-24/SEIntimationPostalBallotResults_04072023.pdf`,
      },
    ],
  },
  {
    fy: "2022-23",
    rows: [
      {
        date: "17-Mar-2023",
        title: "PRAXIS Postal Ballot Notice dated 17-March-2023 published in Newspapers",
        url: `${B}/2022-23/PRAXIS_Postal_Ballot_Notice_dated_17-March-2023_published_in_Newspapers.pdf`,
      },
      {
        date: "17-Mar-2023",
        title: "PRAXIS Postal Ballot Notice dated 17-March-2023",
        url: `${B}/2022-23/PRAXIS_Postal_Ballot_Notice_dated_17-March-2023.pdf`,
      },
    ],
  },
  {
    fy: "2021-22",
    rows: [
      {
        date: "13-Dec-2021",
        title: "PRAXIS (Reg-44) Postal Ballot Results dated 13-12-2021 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_(Reg-44)_Postal_Ballot_Results_dated_13-12-2021_to_BSE-NSE.pdf`,
      },
      {
        date: "13-Nov-2021",
        title: "PRAXIS Postal Ballot Notice dated 11-Nov-2021 published in Newspapers",
        url: `${B}/2021-22/PRAXIS_Postal_Ballot_Notice_dated_11-Nov-2021.pdf`,
      },
      {
        date: "12-Nov-2021",
        title: "PRAXIS Postal Ballot Notice dated 11-Nov-2021 Intimation to BSE NSE",
        url: `${B}/2021-22/PRAXIS_Postal_Ballot_Notice_dated_11-Nov-2021_Intimation_to_BSE_NSE.pdf`,
      },
      {
        date: "12-Nov-2021",
        title: "PRAXIS Postal Ballot Notice dated 11-Nov-2021",
        url: `${B}/2021-22/PRAXIS_Postal_Ballot_Notice_dated_11-Nov-2021.pdf`,
      },
    ],
  },
  {
    fy: "2020-21",
    rows: [
      {
        date: "12-Feb-2021",
        title: "PRAXIS (Reg-44) Postal Ballot Results dated 12-02-2021 to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_(Reg-44)_Postal_Ballot_Results_dated_12-02-2021_to_BSE-NSE.pdf`,
      },
      {
        date: "14-Jan-2021",
        title: "PRAXIS Postal Ballot Notice Intimation dated 14-Jan-2021 published in Newspapers",
        url: `${B}/2020-21/PRAXIS-Postal-Ballot-Notice-Intimation-dated-14-Jan-2021-published-in-Newspapers.pdf`,
      },
      {
        date: "12-Jan-2021",
        title: "PRAXIS Postal Ballot Notice dated 07-Jan-2021 Intimation to BSE NSE",
        url: `${B}/2020-21/PRAXIS-Postal-Ballot-Notice-dated-07-Jan-2021-Intimation-to-BSE-NSE.pdf`,
      },
      {
        date: "12-Jan-2021",
        title: "PRAXIS Postal Ballot Notice dated 07-Jan-2021",
        url: `${B}/2020-21/PRAXIS-Postal-Ballot-Notice-dated-07-Jan-2021.pdf`,
      },
    ],
  },
];

function YearTable({ fy, rows }: { fy: string; rows: Row[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-semibold text-brown-deep">{fy}</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-cream-deep bg-card shadow-soft">
        <table className="w-full min-w-[36rem] text-sm">
          <thead className="bg-cream-deep/60 text-left text-xs font-semibold uppercase tracking-wider text-brown-deep">
            <tr>
              <th scope="col" className="whitespace-nowrap px-5 py-3">
                Date
              </th>
              <th scope="col" className="px-5 py-3">
                Title
              </th>
              <th scope="col" className="px-5 py-3 text-right">
                Download
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-deep">
            {rows.map((r, i) => (
              <tr key={i} className="hover:bg-cream-deep/30">
                <td className="whitespace-nowrap px-5 py-3 text-warm-gray">{r.date}</td>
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
      eyebrow="Communications"
      title="Postal Ballot"
      intro={
        <p>
          Postal Ballot notices, stock exchange intimations, newspaper publications and scrutinizer
          reports issued by Praxis Home Retail Limited.
        </p>
      }
    >
      {years.map((y) => (
        <YearTable key={y.fy} fy={y.fy} rows={y.rows} />
      ))}
    </PageShell>
  );
}
