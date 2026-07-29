import { Download } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

const BASE =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/policies";

const policies: { label: string; href: string }[] = [
  {
    label: "Terms and Condition of Appointment of Independent Directors",
    href: `${BASE}/2.Terms_and_conditions_of_appointment_of_ID_Final.pdf`,
  },
  {
    label: "Code of Conduct for Directors and Senior Management",
    href: `${BASE}/Code-of-Conduct.pdf`,
  },
  {
    label: "Vigil Mechanism and Whistle Blower Policy",
    href: `${BASE}/Vigil-Mechanism-and-Whistle-Blower-Policy.pdf`,
  },
  {
    label: "Remuneration Policy / Criteria for making payments to Non-Executive Directors",
    href: `${BASE}/RemunerationPolicy.pdf`,
  },
  {
    label: "Policy on Dealing with Related Party Transactions",
    href: `${BASE}/Policy_of-Dealing-with-Related-Party-Transactions.pdf`,
  },
  {
    label: "Policy on determining Material Subsidiary",
    href: `${BASE}/9.Policy_for_determining_Material_Subsidiary.pdf`,
  },
  {
    label: "Independent Director Familiarization Program",
    href: `${BASE}/IndependentDirectorsFamiliarizationProgramme.pdf`,
  },
  {
    label: "Policy for determining Materiality of Events or Information",
    href: `${BASE}/Policyfordeterminingmaterialityofeventsorinformation.pdf`,
  },
  { label: "Corporate Social Responsibility Policy", href: `${BASE}/6.CSR_Policy.pdf` },
  { label: "Archival Policy", href: `${BASE}/7.Archival_Policy_FInal.pdf` },
  {
    label: "Policy on Preservation of Documents",
    href: `${BASE}/12-Policy-on-Preservation-of-Documents.pdf`,
  },
  {
    label:
      "Code of Practices and Procedures for Fair Disclosure of Unpublished Price Sensitive Information",
    href: `${BASE}/Praxis_Code-of-Practices-and-Procedures-for-Fair-Disclosure-of-Unpublished-Price-Sensitive-Information.pdf`,
  },
  { label: "Memorandum of Association and Articles of Association", href: `${BASE}/MOA-AOA.pdf` },
  { label: "ESOP – 2021", href: `${BASE}/ESOP-2021.pdf` },
  { label: "ESOP – 2024", href: `${BASE}/ESOP-2024.pdf` },
];

export function PoliciesPage() {
  return (
    <PageShell
      eyebrow="Governance"
      title="Policies"
      intro={
        <p>
          Downloadable corporate, governance and compliance policies of Praxis Home Retail Limited.
        </p>
      }
    >
      <ol className="divide-y divide-cream-deep overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft">
        {policies.map((p, i) => (
          <li key={p.label}>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-cream-deep/50"
            >
              <span className="text-sm text-foreground/85 group-hover:text-primary md:text-base">
                <span className="mr-2 font-semibold text-primary">{i + 1}.</span>
                {p.label}
              </span>
              <span className="inline-flex flex-none items-center gap-1 text-xs font-semibold text-primary">
                <Download className="h-4 w-4" /> Download
              </span>
            </a>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
