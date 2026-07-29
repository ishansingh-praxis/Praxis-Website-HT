import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { title: string; url: string };

const BASE =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Annual-Reports-and-Returns";

const groups: { year: string; rows: Row[] }[] = [
  {
    year: "2025-26",
    rows: [{ title: "Annual Return 2025", url: `${BASE}/2025-26/DraftAnnualReturn2025.pdf` }],
  },
  {
    year: "2024-25",
    rows: [
      { title: "PHRL 14th AGM Notice FY 2024-25", url: `${BASE}/2024-25/PHRLAGMNotice.pdf` },
      { title: "Annual Report 2024-25", url: `${BASE}/2024-25/Annual-Report-2025.pdf` },
      { title: "Newspaper Notice — 14th AGM", url: `${BASE}/2024-25/NewspaperNotice-14thAGM.pdf` },
      {
        title: "Voting Results and Scrutinizer Results — 14th AGM",
        url: `${BASE}/2024-25/VotingresultsAndScrutinerResults-14thAGM.pdf`,
      },
    ],
  },
  {
    year: "2023-24",
    rows: [
      {
        title: "Annual Report 2023-24",
        url: "https://www.praxisretail.in/assets/download/PraxisAnnualReport/AnnualReport202324.pdf",
      },
      { title: "Notice of 13th AGM 2023-24", url: `${BASE}/2023-24/NoticeOf13thAGM-2024.pdf` },
      { title: "Draft Annual Return 2024", url: `${BASE}/2023-24/AnnualReturn-2023-24.pdf` },
      {
        title: "Disclosure On ESOP — FY 2023-24",
        url: `${BASE}/2023-24/DisclosureOnESOP-FY2023-24.pdf`,
      },
      { title: "Newspaper Notice — 13th AGM", url: `${BASE}/2023-24/NewspaperNotice13thAGM.pdf` },
      {
        title: "Corrigendum To 13th AGM Notice",
        url: `${BASE}/2023-24/CorrigendumTo13thAGMNotice.pdf`,
      },
      {
        title: "Voting Results and Scrutinizer Report — 13th AGM",
        url: `${BASE}/2023-24/VotingResultsandScrutinizerReport-13thAGM.pdf`,
      },
    ],
  },
  {
    year: "2022-23",
    rows: [
      {
        title: "Annual Report 2022-23",
        url: `${BASE}/2022-23/PraxisAR2023_06092023_compressed.pdf`,
      },
      { title: "Notice of 12th AGM 2022-23", url: `${BASE}/2022-23/12th_AGM_Notice_06092023.pdf` },
      {
        title: "Draft Form MGT-7 2022-23",
        url: `${BASE}/2022-23/FormMGT_7_2022-23_WebsiteUpload.pdf`,
      },
      {
        title: "Transcript of 12th Annual General Meeting",
        url: `${BASE}/2022-23/Transcript_of_12th_AGM.pdf`,
      },
      { title: "ESOP Disclosure 2022-23", url: `${BASE}/2022-23/ESOPAnnexureBoardsReport2023.pdf` },
      {
        title: "Business Responsibility and Sustainability Report",
        url: `${BASE}/2022-23/BusinessResponsibilityandSustainabilityReport.pdf`,
      },
    ],
  },
  {
    year: "2021-22",
    rows: [
      {
        title: "PRAXIS Transcript of 11th AGM — 19-Aug-2022",
        url: `${BASE}/2021-22/PRAXIS_Transcript_of_11th_AGM%E2%80%9319-Aug-2022.pdf`,
      },
      {
        title: "PRAXIS Annual Report 2021-22",
        url: `${BASE}/2021-22/PRAXIS_Annual_Report_2021-22.pdf`,
      },
      {
        title: "PRAXIS 11th AGM Notice 2021-22",
        url: `${BASE}/2021-22/PRAXIS_11th_AGM_Notice_2021-22.pdf`,
      },
      {
        title: "PRAXIS ESOP Disclosure 2021-22",
        url: `${BASE}/2021-22/PRAXIS_ESOP_Disclosure_2021-22.pdf`,
      },
      {
        title: "PRAXIS Form MGT-7 2021-22",
        url: `${BASE}/2021-22/Final_Signed_Form_MGT-7_2021-22.pdf`,
      },
    ],
  },
  {
    year: "2020-21",
    rows: [
      {
        title: "PRAXIS Transcript of 10th AGM — 24-Sep-2021",
        url: `${BASE}/2020-21/PRAXIS_Transcript_of_10th_AGM%E2%80%9324-Sep-2021.pdf`,
      },
      {
        title: "PRAXIS Annual Report 2020-21",
        url: `${BASE}/2020-21/PRAXIS_Annual_Report_2020-21.pdf`,
      },
      {
        title: "PRAXIS 10th AGM Notice 2020-21",
        url: `${BASE}/2020-21/PRAXIS_10th_AGM_Notice_2020-21.pdf`,
      },
      {
        title: "PRAXIS ESOP Disclosure 2020-21",
        url: `${BASE}/2020-21/PRAXIS_ESOP_Disclosure_2020-21.pdf`,
      },
      {
        title: "PRAXIS Form MGT-7 2020-21",
        url: "https://praxisretail.in/assets/download/PRAXIS_Form_MGT-7_2020-21.pdf",
      },
    ],
  },
  {
    year: "2019-20",
    rows: [
      {
        title: "PRAXIS Annual Report 2019-20",
        url: `${BASE}/2019-20/PRAXIS-Annual-Report-2019-20.pdf`,
      },
      {
        title: "PRAXIS 9th AGM Notice 2019-20",
        url: `${BASE}/2019-20/PRAXIS-9th-AGM-Notice-2019-20.pdf`,
      },
      {
        title: "PRAXIS ESOP Disclosure 2019-20",
        url: `${BASE}/2019-20/PRAXIS-ESOP-Disclosure-2019-20.pdf`,
      },
      {
        title: "PRAXIS Draft Form MGT-7 2019-20",
        url: `${BASE}/2019-20/PRAXIS-DRAFT-Form-MGT-7-2019-20.pdf`,
      },
    ],
  },
  {
    year: "2018-19",
    rows: [
      {
        title: "PRAXIS Annual Report 2018-19",
        url: `${BASE}/2018-19/PRAXIS_8th_AGM_Notice_2018_19.pdf`,
      },
      {
        title: "PRAXIS 8th AGM Notice 2018-19",
        url: `${BASE}/2018-19/PRAXIS_8th_AGM_Notice_2018_19.pdf`,
      },
      { title: "PRAXIS 8th AGM Proxy Form", url: `${BASE}/2018-19/PRAXIS_8th_AGM_Proxy_Form.pdf` },
      {
        title: "PRAXIS 8th AGM Attendance Slip",
        url: `${BASE}/2018-19/PRAXIS_8th_AGM_Attendance_Slip.pdf`,
      },
      {
        title: "PRAXIS ESOP Disclosure 2018-19",
        url: `${BASE}/2018-19/PRAXIS_ESOP_Disclosure_2018_19.pdf`,
      },
      {
        title: "PRAXIS Draft Form MGT-7 2018-19",
        url: `${BASE}/2018-19/PRAXIS_Draft_Form_MGT_7_2018_19.pdf`,
      },
    ],
  },
];

function YearTable({ year, rows }: { year: string; rows: Row[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-semibold text-brown-deep">FY {year}</h2>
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
      eyebrow="Investors"
      title="Annual Reports & Returns"
      intro={
        <p>
          Annual Reports, AGM notices, ESOP disclosures and statutory returns of Praxis Home Retail
          Limited by financial year.
        </p>
      }
    >
      {groups.map((g) => (
        <YearTable key={g.year} year={g.year} rows={g.rows} />
      ))}
    </PageShell>
  );
}
