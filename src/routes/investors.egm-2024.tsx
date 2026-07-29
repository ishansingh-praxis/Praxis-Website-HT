import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

const BASE =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Fund-Raising/EGM2024";

const docs: { title: string; file: string }[] = [
  {
    title: "Notice of Extra Ordinary General Meeting – Saturday, April 27, 2024",
    file: "PraxisNoticeOfEGMDated27April2024.pdf",
  },
  { title: "PCS Certificate of Compliance", file: "PCS_EGM_Certificate.pdf" },
  {
    title: "Stock Exchange Intimation for Notice of Extraordinary General Meeting",
    file: "SEIntimationEGMNotice.pdf",
  },
  {
    title: "Newspaper Advertisement for Notice of Extraordinary General Meeting",
    file: "SEIntimationEGMNewspaperAdvertisement.pdf",
  },
  {
    title: "Proceeding Voting Results and Scrutinizer Report of Extraordinary General Meeting",
    file: "SEIntimationEGMproceedingsvotingresultsignedFinal.pdf",
  },
  {
    title:
      "Outcome of Committee of Directors Meeting dated May 09, 2024 – Allotment of Convertible Share Warrants",
    file: "OutcomeofCODforAllotment.pdf",
  },
  {
    title:
      "Transcript of Extraordinary General Meeting of Praxis Home Retail Limited held on April 27, 2024",
    file: "Transcript_PraxisEGMDated27April2024.pdf",
  },
];

export function Page() {
  return (
    <PageShell eyebrow="Investors · EGM" title="Preferential Issue / EGM 2024">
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
