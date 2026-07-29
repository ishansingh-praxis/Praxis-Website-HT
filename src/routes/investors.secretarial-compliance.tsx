import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { title: string; url: string };
const B =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Secretarial-Compliance-Report";

const years: { fy: string; rows: Row[] }[] = [
  {
    fy: "2025-26",
    rows: [
      {
        title: "Annual Secretarial Compliance Report 2025-26",
        url: `${B}/AnnualSecretarialComplianceReport2025-26.pdf`,
      },
    ],
  },
  {
    fy: "2024-25",
    rows: [
      {
        title: "Annual Secretarial Compliance Report 2024-25",
        url: `${B}/Annual_Secretarial_Compliance_Report_2024-25.pdf`,
      },
    ],
  },
  {
    fy: "2022-23",
    rows: [
      {
        title: "Secretarial Compliance Report",
        url: `${B}/BSENSE24AANNUALSECRETARIALCOMPLIANCEREPORT.pdf`,
      },
      {
        title: "Secretarial Compliance Report for the year ended March 31, 2024",
        url: `${B}/SEIntimationReg24AAnnualSecretarialComplianceReport.pdf`,
      },
    ],
  },
  {
    fy: "2021-22",
    rows: [
      {
        title: "Secretarial Compliance Report",
        url: `${B}/Secretarial_Compliance_Report_2122.pdf`,
      },
    ],
  },
  {
    fy: "2020-21",
    rows: [
      {
        title: "Secretarial Compliance Report",
        url: `${B}/Secretarial_Compliance_Report_2021.pdf`,
      },
    ],
  },
  {
    fy: "2019-20",
    rows: [
      {
        title: "Secretarial Compliance Report",
        url: `${B}/Secretarial_Compliance_Report_2020.pdf`,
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
      eyebrow="Governance"
      title="Secretarial Compliance Report"
      intro={
        <p>
          Annual Secretarial Compliance Reports filed with the Stock Exchanges under Regulation 24A
          of SEBI LODR.
        </p>
      }
    >
      {years.map((y) => (
        <YearTable key={y.fy} fy={y.fy} rows={y.rows} />
      ))}
    </PageShell>
  );
}
