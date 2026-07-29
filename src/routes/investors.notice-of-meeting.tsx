import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { date: string; title: string; url: string };
const B =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/notice-of-meeting";

const years: { fy: string; rows: Row[] }[] = [
  {
    fy: "2026-27",
    rows: [
      {
        date: "04-May-2026",
        title: "Notice of Board Meeting - 04 May 2026",
        url: `${B}/2026-27/NoticeBoardMeeting09May2026.pdf`,
      },
      {
        date: "08-May-2026",
        title: "Cancellation of BM - 08 May 2026",
        url: `${B}/2026-27/CancellationofBM08May2026.pdf`,
      },
      {
        date: "25-May-2026",
        title: "Notice of Board Meeting - 25 May 2026",
        url: `${B}/2026-27/NoticeofBoardMeeting25May2026.pdf`,
      },
    ],
  },
  {
    fy: "2025-26",
    rows: [
      {
        date: "12-May-2025",
        title: "Notice of Board Meeting - 12 May 2025",
        url: `${B}/2025-26/NoticeBoardMeeting12May2025.pdf`,
      },
      {
        date: "14-Aug-2025",
        title: "Notice of Board Meeting - 14 August 2025",
        url: `${B}/2025-26/NoticeofBoardMeeting.pdf`,
      },
      {
        date: "13-Nov-2025",
        title: "Notice of Board Meeting - 13 November 2025",
        url: `${B}/2025-26/NoticeBoardMeeting-13-November-2025.pdf`,
      },
      {
        date: "14-Nov-2025",
        title: "Notice of Board Meeting - 14 November 2025",
        url: `${B}/2025-26/NoticeBoardMeeting-14-November-2025.pdf`,
      },
      {
        date: "30-Jan-2026",
        title: "Notice of Board Meeting - 30 January 2026",
        url: `${B}/2025-26/NoticeBoardMeeting-30-jan-2026.pdf`,
      },
    ],
  },
  {
    fy: "2024-25",
    rows: [
      {
        date: "11-Nov-2024",
        title: "Intimation of Board Meeting - 11 November 2024",
        url: `${B}/2024-25/Intimation-of-BoardMeeting-11-November-2024.pdf`,
      },
      {
        date: "12-Feb-2025",
        title: "Notice of Board Meeting - 12 February 2025",
        url: `${B}/2024-25/NoticeofBoardMeeting-12February2025.pdf`,
      },
      {
        date: "13-March-2025",
        title: "Meeting of Committee of Directors - 13 March 2025",
        url: `${B}/2024-25/MeetingCommitteeDirectors.pdf`,
      },
    ],
  },
  {
    fy: "2023-24",
    rows: [
      {
        date: "19-May-2023",
        title:
          "Intimation dated 19.05.2023 for Committee of Directors Meeting to be held on 24.05.2023",
        url: `${B}/2022-23/SEIntimationREG29_CODMeeting_19.05.2023.pdf`,
      },
      {
        date: "19-May-2023",
        title: "Intimation dated 19.05.2023 for Board Meeting to be held on 27.05.2023",
        url: `${B}/2022-23/SEIntimationReg29_BM_19.05.2023.pdf`,
      },
      {
        date: "19-June-2023",
        title: "Intimation dated 19.06.2023 for Board Meeting to be held on 22.06.2023",
        url: `${B}/2022-23/SEintimationReg29_BM_19.06.2023.pdf`,
      },
      {
        date: "30-July-2023",
        title: "Intimation dated 30.07.2023 for Board Meeting to be held on 07.08.2023",
        url: `${B}/2022-23/SEIntimation_Reg29_BM_30.07.2023.pdf`,
      },
      {
        date: "25-Oct-2023",
        title: "Intimation dated 25.10.2023 for Board Meeting to be held on 03.11.2023",
        url: `${B}/2022-23/SEIntimationReg29_BM_25.10.2023.pdf`,
      },
      {
        date: "27-Jan-2024",
        title: "Intimation dated 27.01.2024 for Board Meeting to be held on 06.02.2024",
        url: `${B}/2022-23/SEIntimationReg29_BM_270123SIGNED.pdf`,
      },
      {
        date: "26-March-2024",
        title: "Intimation dated 26.03.2024 for Board Meeting to be held on 29.03.2024",
        url: `${B}/2022-23/SEIntimationReg29_BM_26032024.pdf`,
      },
      {
        date: "13-May-2024",
        title: "Intimation dated 13.05.2024 for Board Meeting to be held on 21.05.2024",
        url: `${B}/2022-23/SEIntimationReg29BM21052024.pdf`,
      },
      {
        date: "17-May-2024",
        title:
          "Intimation dated 17.05.2024 for rescheduling of Board Meeting to be held on 21.05.2024",
        url: `${B}/2022-23/SEIntimationReg29BM23052024%20(1).pdf`,
      },
      {
        date: "21-May-2024",
        title:
          "Intimation of Board Meeting under Regulation 29 of the SEBI (LODR) Regulations, 2015",
        url: `${B}/2022-23/SEIntimationReg29BM21052024.pdf`,
      },
      {
        date: "23-May-2024",
        title:
          "Intimation for rescheduling of Board Meeting under Regulation 29 of the SEBI (LODR) Regulations, 2015",
        url: `${B}/2022-23/SEIntimationReg29BM21052024%20(1).pdf`,
      },
    ],
  },
  {
    fy: "2022-23",
    rows: [
      {
        date: "28-Jan-2023",
        title: "PRAXIS BM 06-Feb-2023 Intimation dated 28-01-2023 to BSE-NSE",
        url: `${B}/PRAXIS_BM_06-Feb-2023_Intimation_dated_28-01-2023_to_BSE-NSE.pdf`,
      },
      {
        date: "17-Oct-2022",
        title: "PRAXIS BM 03-Nov-2022 Intimation dated 17-10-2022 to BSE-NSE (Re-scheduled)",
        url: `${B}/PRAXIS_BM_03-Nov-2022_Intimation_dated_17-10-2022_to_BSE-NSE.pdf`,
      },
      {
        date: "15-Oct-2022",
        title: "PRAXIS BM 22-Oct-2022 Intimation dated 15-10-2022 to BSE-NSE",
        url: `${B}/PRAXIS_BM_22-Oct-2022_Intimation_dated_15-10-2022_to_BSE-NSE.pdf`,
      },
      {
        date: "27-Jul-2022",
        title: "PRAXIS BM 05-Aug-2022 Intimation dated 27-07-2022 to BSE-NSE",
        url: `${B}/PRAXIS_BM_05-Aug-2022_Intimation_dated_27-07-2022_to_BSE-NSE.pdf`,
      },
      {
        date: "06-May-2022",
        title: "PRAXIS BM 14-May-2022 Intimation dated 06-05-2022 to BSE-NSE",
        url: `${B}/PRAXIS_BM_14-May-2022_Intimation_dated_06-05-2022_to_BSE-NSE.pdf`,
      },
    ],
  },
  {
    fy: "2021-22",
    rows: [
      {
        date: "20-Jan-2022",
        title: "PRAXIS BM 27-Jan-2022 Intimation to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_BM_27-Jan-2022_Intimation_to_BSE-NSE.pdf`,
      },
      {
        date: "19-Oct-2021",
        title: "PRAXIS BM 27-Oct-2021 Intimation to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_BM_27-Oct-2021_Intimation_to_BSE-NSE.pdf`,
      },
      {
        date: "30-Aug-2021",
        title: "PRAXIS BM 02-Sep-2021 Intimation to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_BM_02-Sep-2021_Intimation_to_BSE-NSE.pdf`,
      },
      {
        date: "02-Aug-2021",
        title: "PRAXIS BM 09-Aug-2021 Intimation to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_BM_09-Aug-2021_Intimation_to_BSE-NSE.pdf`,
      },
      {
        date: "21-Jun-2021",
        title: "PRAXIS BM 30-Jun-2021 Intimation to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_BM_30-Jun-2021_Intimation_to_BSE-NSE.pdf`,
      },
    ],
  },
  {
    fy: "2020-21",
    rows: [
      {
        date: "21-Jan-2021",
        title: "PRAXIS BM 29-Jan-2021 Intimation to BSE-NSE",
        url: `${B}/2020-21/PRAXIS-BM-29-Jan-2021-Intimation-to-BSE-NSE.pdf`,
      },
      {
        date: "19-Oct-2020",
        title: "PRAXIS BM 27-Oct-2020 Intimation to BSE-NSE",
        url: `${B}/2020-21/PRAXIS-BM-27-Oct-2020-Intimation-to-BSE-NSE.pdf`,
      },
      {
        date: "01-Sep-2020",
        title: "PRAXIS BM 10-Sep-2020 Intimation to BSE-NSE",
        url: `${B}/2020-21/PRAXIS-BM-10-Sep-2020-Intimation-to-BSE-NSE.pdf`,
      },
    ],
  },
  {
    fy: "2019-20",
    rows: [
      {
        date: "21-Jun-2020",
        title: "PRAXIS BM 29-Jun-2020 Intimation to BSE-NSE",
        url: `${B}/2019-20/PRAXIS-BM-29-Jun-2020-Intimation-to-BSE-NSE.pdf`,
      },
      {
        date: "29-Jan-2020",
        title: "PRAXIS BM 07-Feb-2020 Intimation to BSE-NSE",
        url: `${B}/2019-20/PRAXIS-BM-07-Feb-2020-Intimation-to-BSE-NSE.pdf`,
      },
      {
        date: "31-Oct-2019",
        title: "PRAXIS BM Intimation dated 07-11-2019 to BSE-NSE",
        url: `${B}/2019-20/PRAXIS-BM-Intimation-dated-31-10-2019-to-BSE-NSE.pdf`,
      },
      {
        date: "02-Aug-2019",
        title: "Further announcement dated 07-Aug-2019 to BSE – NSE",
        url: `${B}/2019-20/Further-announcement-dated-07-Aug-2019-to-BSE%E2%80%93NSE.pdf`,
      },
      {
        date: "30-July-2019",
        title: "PRAXIS BM Intimation dated 07-08-2019 to BSE NSE",
        url: `${B}/2019-20/PRAXIS_BM_Intimation_dated_30-07-2019_to_BSE-NSE.pdf`,
      },
      {
        date: "14-May-2019",
        title: "PRAXIS BM Intimation dated 23-05-2019 to BSE-NSE",
        url: `${B}/2019-20/PRAXIS_BM_Intimation_dated_14-05-2019_to_BSE-NSE.pdf`,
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
      title="Notice of Meeting"
      intro={
        <p>
          Prior intimation of Board and Committee Meetings filed with BSE and NSE under Regulation
          29 of the SEBI (LODR) Regulations, 2015.
        </p>
      }
    >
      {years.map((y) => (
        <YearTable key={y.fy} fy={y.fy} rows={y.rows} />
      ))}
    </PageShell>
  );
}
