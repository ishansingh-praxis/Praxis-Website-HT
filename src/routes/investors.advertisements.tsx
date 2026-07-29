import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { date: string; title: string; url: string };
const B =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Advertisement-in-Newspaper";

const years: { fy: string; rows: Row[] }[] = [
  {
    fy: "2026-27",
    rows: [
      {
        date: "29-April-2026",
        title:
          "Newspaper publication for opening of special window for transfer and dematerialization of physical securities",
        url: `${B}/2026-27/SE_Letter_relodgement.pdf`,
      },
      {
        date: "31-May-2026",
        title: "Newspaper publication for Audited Financial Result",
        url: `${B}/2026-27/NewspaperpublicationforAuditedFinancialResult.pdf`,
      },
    ],
  },
  {
    fy: "2025-26",
    rows: [
      {
        date: "04-Aug-2025",
        title: "Newspaper publication for Right Issue",
        url: `${B}/2025-26/NewspaperpublicationforRightIssue.pdf`,
      },
      {
        date: "16-Aug-2025",
        title: "Newspaper Publication - Q1",
        url: `${B}/2025-26/NewspaperPublication-Q1-16-08-2025.pdf`,
      },
      {
        date: "17-Nov-2025",
        title: "Newspaper Publication - Q2",
        url: `${B}/2025-26/NewspaperPublication-Q2-17-11-2025.pdf`,
      },
      {
        date: "30-Jan-2026",
        title: "Newspaper Publication - Q3",
        url: `${B}/2025-26/NewspaperPublication-Q3-30-01-2026.pdf`,
      },
    ],
  },
  {
    fy: "2024-25",
    rows: [
      {
        date: "31-July-2024",
        title: "Newspaper Advertisement of Postal Ballot",
        url: `${B}/2024-25/NewspaperAdvertisement_ofPostalBallot.pdf`,
      },
      {
        date: "30-Sept-2024",
        title: "Newspaper Publication - Q2 FY 25",
        url: `${B}/2024-25/NewspaperPublication-Q2FY25.pdf`,
      },
      {
        date: "14-Nov-2024",
        title: "Newspaper Advertisement of Postal Ballot - 14-11-2024",
        url: `${B}/2024-25/NewspaperAdvertisementofPostalBallot-14-11-2024.pdf`,
      },
      {
        date: "14-Feb-2025",
        title: "Newspaper Publication - Q3 FY 25",
        url: `${B}/2024-25/NewspaperPublication-Q3FY25.pdf`,
      },
      {
        date: "14-May-2025",
        title: "Newspaper Publication - FY-25",
        url: `${B}/2024-25/NewspaperPublication-FY-25.pdf`,
      },
    ],
  },
  {
    fy: "2023-24",
    rows: [
      {
        date: "08-August-2023",
        title: "Financial Results for the first quarter ended June 30, 2023",
        url: `${B}/2023-24/SEIntimationNewspaperAdvertisement.pdf`,
      },
      {
        date: "04-November-2023",
        title: "Financial Results for the second quarter ended September 30, 2023",
        url: `${B}/2023-24/SEIntimationNewspaperAdvertisement_signed.pdf`,
      },
      {
        date: "07-February-2024",
        title: "Financial Results for the third quarter ended December 31, 2023",
        url: `${B}/2023-24/SEIntimation_NewspaperPublicationFinalSigned.pdf`,
      },
    ],
  },
  {
    fy: "2022-23",
    rows: [
      {
        date: "28-May-2023",
        title: "4th Quarter ended 31st March 2023 results published in newspapers",
        url: `${B}/2022-23/SEintimationFINAL.pdf`,
      },
      {
        date: "07-Feb-2023",
        title: "3rd Quarter ended 31-Dec-2022 Results Published in Newspapers",
        url: `${B}/2022-23/PRAXIS_3rd_Quarter_ended_31-Dec-2022_Results_Published_in_Newspapers.pdf`,
      },
      {
        date: "29-Jan-2023",
        title: "Notice of Board Meeting 06-Feb-2023 Published in Newspapers",
        url: `${B}/2022-23/PRAXIS_Notice_of_Board_Meeting_06-Feb-2023_Published_in_Newspapers.pdf`,
      },
      {
        date: "04-Nov-2022",
        title: "2nd Quarter ended 30-Sep-2022 Results Published in Newspapers",
        url: `${B}/2022-23/PRAXIS_2nd_Quarter_ended_30-Sep-2022_Results_Published_in_Newspapers.pdf`,
      },
      {
        date: "18-Oct-2022",
        title: "Notice of Board Meeting 03-Nov-2022 Published in Newspapers",
        url: `${B}/2022-23/PRAXIS_Notice_of_Board_Meeting_03-Nov-2022_Published_in_Newspapers.pdf`,
      },
      {
        date: "16-Oct-2022",
        title: "Notice of Board Meeting 22-Oct-2022 Published in Newspapers",
        url: `${B}/2022-23/PRAXIS_Notice_of_Board_Meeting_22-Oct-2022_Published_in_Newspapers.pdf`,
      },
      {
        date: "06-Aug-2022",
        title: "1st Quarter ended 30-Jun-2022 Published in Newspapers",
        url: `${B}/2022-23/PRAXIS_1st_Quarter_ended_30-Jun-2022_Published_in_Newspapers.pdf`,
      },
      {
        date: "28-Jul-2022",
        title: "Notice of Board Meeting 05-Aug-2022 Published in Newspapers",
        url: `${B}/2022-23/PRAXIS_Notice_of_Board_Meeting_05-Aug-2022_Published_in_Newspapers.pdf`,
      },
      {
        date: "26-Jul-2022",
        title: "Notice of 11th AGM Published in Newspapers",
        url: `${B}/2022-23/PRAXIS_Notice_of_11th_AGM_Published_in_Newspapers.pdf`,
      },
      {
        date: "15-May-2022",
        title: "4th Quarter & Year ended 31-Mar-2022 Results published in Newspapers",
        url: `${B}/2022-23/PRAXIS_4th_Quarter%26Year_ended_31-Mar-2022_Results_published_in_Newspapers.pdf`,
      },
      {
        date: "07-May-2022",
        title: "Notice of Board Meeting 14-May-2022 Published in Newspapers",
        url: `${B}/2022-23/Notice_of_Board_Meeting_14-May-2022_Published_in_Newspapers.pdf`,
      },
    ],
  },
  {
    fy: "2021-22",
    rows: [
      {
        date: "28-Jan-2022",
        title: "3rd Quarter ended 31-Dec-2021 Results published in Newspapers",
        url: `${B}/2021-22/PRAXIS_3rd_Quarter_ended_31-Dec-2021_Results_published_in_Newspapers.pdf`,
      },
      {
        date: "21-Jan-2022",
        title: "Notice of Board Meeting 27-Jan-2022 published in Newspapers",
        url: `${B}/2021-22/Notice_of_Board_Meeting_27-Jan-2022_published_in_Newspapers.pdf`,
      },
      {
        date: "28-Oct-2021",
        title: "2nd Quarter ended 30-Sep-2021 Results published in Newspapers",
        url: `${B}/2021-22/PRAXIS_2nd_Quarter_ended_30-Sep-2021_Results_published_in_Newspapers.pdf`,
      },
      {
        date: "21-Oct-2021",
        title: "Newspaper Publication of Basis of Allotment – Rights Issue",
        url: `${B}/2021-22/PRAXIS_Newspaper_Publication_of_Basis_of_Allotment%E2%80%93Rights_Issue.pdf`,
      },
      {
        date: "20-Oct-2021",
        title: "Notice of Board Meeting 27-Oct-2021 published in Newspapers",
        url: `${B}/2021-22/Notice_of_Board_Meeting_27-Oct-2021_published_in_Newspapers.pdf`,
      },
      {
        date: "18-Sep-2021",
        title: "Pre-Issue Advertisement in Newspaper - Rights Issue",
        url: `${B}/2021-22/PRAXIS_Pre-Issue_Advertisement_in_Newspaper-Rights_Issue.pdf`,
      },
      {
        date: "01-Sep-2021",
        title: "Notice of 10th AGM Published in Newspapers",
        url: `${B}/2021-22/PRAXIS_Notice_of_10th_AGM_Published_in_Newspapers1.pdf`,
      },
      {
        date: "10-Aug-2021",
        title: "1st Quarter ended 30-Jun-2021 Results published in Newspapers",
        url: `${B}/2021-22/Notice_of_Board_Meeting_30-Jun-2021_published_in_Newspapers.pdf`,
      },
      {
        date: "03-Aug-2021",
        title: "Notice of Board Meeting 09-Aug-2021 published in Newspapers",
        url: `${B}/2021-22/Notice_of_Board_Meeting_09-Aug-2021_published_in_Newspapers.pdf`,
      },
      {
        date: "30-Jun-2021",
        title: "4th Quarter & Year ended 31-Mar-2021 Results published in Newspapers",
        url: `${B}/2021-22/4th_Quarter_%26_Year_ended_31-Mar-2021_Results_published_in_Newspapers.pdf`,
      },
      {
        date: "22-Jun-2021",
        title: "Notice of Board Meeting 30-Jun-2021 published in Newspapers",
        url: `${B}/2021-22/Notice_of_Board_Meeting_30-Jun-2021_published_in_Newspapers.pdf`,
      },
    ],
  },
  {
    fy: "2020-21",
    rows: [
      {
        date: "30-Jan-2021",
        title: "3rd Quarter ended 31-Dec-2020 Results published in Newspapers",
        url: `${B}/2020-21/PRAXIS-3rd-Quarter-ended-31-Dec-2020-Results-published-in-Newspapers.pdf`,
      },
      {
        date: "22-Jan-2021",
        title: "Notice of Board Meeting 29-Jan-2021 published in Newspapers",
        url: `${B}/2020-21/Notice-of-Board-Meeting-29-Jan-2021-published-in-Newspapers.pdf`,
      },
      {
        date: "28-Oct-2020",
        title: "2nd Quarter ended 30-Sep-2020 Results published in Newspapers",
        url: `${B}/2020-21/PRAXIS-2nd-Quarter-ended-30-Sep-2020-Results-published-in-Newspapers.pdf`,
      },
      {
        date: "19-Oct-2020",
        title: "Notice of Board Meeting 27-Oct-2020 published in Newspapers",
        url: `${B}/2020-21/Notice-of-Board-Meeting-27-Oct-2020-published-in-Newspapers.pdf`,
      },
      {
        date: "10-Sep-2020",
        title: "1st Quarter ended 30-Jun-2020 Results published in Newspapers",
        url: `${B}/2020-21/PRAXIS-1st-Quarter-ended-30-Jun-2020-Results-published-in-Newspapers.pdf`,
      },
      {
        date: "05-Sep-2020",
        title: "Notice of 9th AGM Published in Newspapers",
        url: `${B}/2020-21/PRAXIS-Notice-of-9th-AGM-Published-in-Newspapers.pdf`,
      },
      {
        date: "02-Sep-2020",
        title: "Notice of Board Meeting 10-Sep-2020 published in Newspapers",
        url: `${B}/2020-21/Notice-of-Board-Meeting-10-Sep-2020-published-in-Newspapers.pdf`,
      },
    ],
  },
  {
    fy: "2019-20",
    rows: [
      {
        date: "29-Jun-2020",
        title: "4th Quarter & Year ended 31-Mar-2020 Results published in Newspapers",
        url: `${B}/2019-20/4th-Quarter-%26-Year-ended-31-Mar-2020-Results.pdf`,
      },
      {
        date: "21-Jun-2020",
        title: "Notice of Board Meeting 29-Jun-2020 published in Newspapers",
        url: `${B}/2019-20/Notice-of-Board-Meeting-29-Jun-2020-published-in-Newspapers.pdf`,
      },
      {
        date: "07-Feb-2020",
        title: "3rd Quarter ended 31-Dec-2019 Results published in Newspapers",
        url: `${B}/2019-20/3rd-Quarter-ended-31-Dec-2019-Results-published-in-Newspapers.pdf`,
      },
      {
        date: "29-Jan-2020",
        title: "Notice of Board Meeting 7th Feb 2020 published in Newspapers",
        url: `${B}/2019-20/Notice-of-Board-Meeting-7th-Feb-2020-published-in-Newspapers.pdf`,
      },
      {
        date: "07-Nov-2019",
        title: "2nd Quarter ended 30-Sep-2019 Results published in Newspapers",
        url: `${B}/2019-20/2nd-Quarter-ended-30-Sep-2019-Results-published-in-Newspapers.pdf`,
      },
      {
        date: "31-Oct-2019",
        title: "Notice of Board Meeting 7th Nov 2019 Published in Newspapers",
        url: `${B}/2019-20/Notice-of-Board-Meeting-7th-Nov-2019-Published-in-Newspapers.pdf`,
      },
      {
        date: "07-Oct-2019",
        title: "Notice of EGM - 30-Oct-2019 Published in Newspapers",
        url: `${B}/2019-20/PRAXIS-Notice-of-EGM-30-Oct-2019-Published-in-Newspapers.pdf`,
      },
      {
        date: "28-Aug-2019",
        title: "Notice of 8th AGM Published in Newspapers",
        url: `${B}/2019-20/PRAXIS_Notice_of_8th_AGM_Published_in_Newspapers.pdf`,
      },
      {
        date: "07-Aug-2019",
        title: "1st Quarter ended 30-Jun-2019 Results published in Newspapers",
        url: `${B}/2019-20/1st-Quarter-ended-30-Jun-2019-Results-published-in-Newspapers.pdf`,
      },
      {
        date: "30-Jul-2019",
        title: "Notice of Board Meeting 7th August 2019 Published in Newspapers",
        url: `${B}/2019-20/Notice-of-Board-Meeting-7th-August-2019-Published-in-Newspapers.pdf`,
      },
      {
        date: "23-May-2019",
        title: "4th Quarter & Year ended 31-Mar-2019 Results published in Newspapers",
        url: `${B}/2019-20/4th-Quarter-%26-Year-ended-31-March-2019-Results-published-in-Newspapers.pdf`,
      },
      {
        date: "14-May-2019",
        title: "Notice of Board Meeting 23rd May 2019 Published in Newspapers",
        url: `${B}/2019-20/Notice-of-Board-Meeting-23rd-May-2019-Published-in-Newspapers.pdf`,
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
              <th scope="col" className="px-5 py-3 whitespace-nowrap">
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
      title="Advertisements in Newspaper"
      intro={
        <p>
          Newspaper advertisements published under Regulation 47(1) of the SEBI (LODR) Regulations,
          2015.
        </p>
      }
    >
      {years.map((y) => (
        <YearTable key={y.fy} fy={y.fy} rows={y.rows} />
      ))}
    </PageShell>
  );
}
