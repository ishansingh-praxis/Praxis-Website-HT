import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

const BASE =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Disclosure-under-Regulation-46-of-the-SEBI%20LODR";

const items: { label: string; url: string }[] = [
  { label: "Memorandum of Association and Articles of Association", url: `${BASE}/MOA-AOA.pdf` },
  {
    label: "Terms and conditions of appointment of independent directors",
    url: `${BASE}/2.Terms_and_conditions_of_appointment_of_ID_Final.pdf`,
  },
  {
    label: "Code of conduct of board of directors and senior management personnel",
    url: `${BASE}/Code-of-Conduct.pdf`,
  },
  {
    label: "Details of establishment of vigil mechanism / Whistle Blower policy",
    url: `${BASE}/Vigil-Mechanism-and-Whistle-Blower-Policy.pdf`,
  },
  {
    label: "Criteria of making payments to non-executive directors",
    url: `${BASE}/RemunerationPolicy.pdf`,
  },
  {
    label: "Policy on dealing with related party transactions",
    url: `${BASE}/Policy_of-Dealing-with-Related-Party-Transactions.pdf`,
  },
  {
    label: "Familiarization programmes for independent directors",
    url: `${BASE}/IndependentDirectorsFamiliarizationProgramme.pdf`,
  },
  {
    label: "Policy for determination of materiality",
    url: `${BASE}/Policyfordeterminingmaterialityofeventsorinformation.pdf`,
  },
  { label: "Employee Benefit Scheme Documents", url: `${BASE}/ESOP-2024.pdf` },
];

export function Page() {
  return (
    <PageShell
      eyebrow="Governance"
      title="Disclosure under Regulation 46 — SEBI LODR"
      intro={
        <p>
          Statutory disclosures made pursuant to Regulation 46 of the SEBI (Listing Obligations and
          Disclosure Requirements) Regulations, 2015.
        </p>
      }
    >
      <ol className="grid gap-3 md:grid-cols-2">
        {items.map((it, i) => (
          <li
            key={it.label}
            className="group flex items-start gap-3 rounded-2xl border border-cream-deep bg-card p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-warm"
          >
            <span className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-accent text-xs font-semibold text-primary">
              {i + 1}
            </span>
            <div className="flex-1">
              <p className="text-sm text-foreground/85">{it.label}</p>
              <div className="mt-2 flex gap-3">
                <a
                  href={it.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <Eye className="h-3.5 w-3.5" /> Preview
                </a>
                <a
                  href={it.url}
                  download
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </a>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
