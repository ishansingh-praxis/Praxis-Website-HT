import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

const BASE =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Fund-Raising/EGM2025";

const docs: { title: string; file: string }[] = [
  { title: "PCS Certificate of Compliance", file: "PCSCertificateofCompliance.pdf" },
  { title: "EGM Notice", file: "EGM_Notice.pdf" },
  { title: "Stock Exchange Intimation of EGM", file: "StockExchangeIntimationOfEGM.pdf" },
  { title: "Newspapers Publication – EGM", file: "NewspapersPublication-EGM.pdf" },
  { title: "Updated Notice of EGM", file: "UpdatedNotice-of-EGM.pdf" },
  { title: "Corrigendum to EGM Notice", file: "CorrigendumtoEGM-Notice.pdf" },
  {
    title: "Scrutinizer report & voting results – EGM 13 March 2025",
    file: "ScrutinizerReprotVoting.pdf",
  },
];

export function Page() {
  return (
    <PageShell eyebrow="Investors · EGM" title="Preferential Issue / EGM 2025">
      <ol className="divide-y divide-cream-deep overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft">
        {docs.map((d, i) => {
          const url = `${BASE}/${d.file}`;
          return (
            <li
              key={d.file}
              className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="flex items-start gap-3 text-sm text-foreground/85 md:text-base">
                <span className="font-display text-primary">{String(i + 1).padStart(2, "0")}.</span>
                <span>{d.title}</span>
              </span>
              <span className="flex flex-none items-center gap-4 text-xs font-semibold">
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  <Eye className="h-4 w-4" /> Preview
                </a>
                <a
                  href={url}
                  download
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  <Download className="h-4 w-4" /> Download
                </a>
              </span>
            </li>
          );
        })}
      </ol>
    </PageShell>
  );
}
