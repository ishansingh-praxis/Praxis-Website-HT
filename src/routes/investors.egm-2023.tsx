import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

const BASE =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Fund-Raising/EGM2023";

const docs: { title: string; file: string }[] = [
  {
    title: "Notice of Extra Ordinary General Meeting – Saturday July 22, 2023",
    file: "Notice_of-Extra_Ordinary_General_Meeting_22.07.2023.pdf",
  },
  {
    title: "Stock Exchange Intimation for Notice of Extraordinary General Meeting",
    file: "SEIntimationEGMNotice.pdf",
  },
  {
    title: "Newspaper Advertisement for Notice of Extraordinary General Meeting",
    file: "SEIntimationEGMNewspaperAdvertisement.pdf",
  },
  {
    title: "Corrigendum to the Notice of Extraordinary General Meeting",
    file: "Corrigendum-to-the-EGM-Notice.pdf",
  },
  {
    title: "Updated Notice of Extraordinary General Meeting",
    file: "EGM-Notice-Jul-22-2023-updated-170723.pdf",
  },
  {
    title: "Stock Exchange Intimation for Corrigendum to Notice of Extraordinary General Meeting",
    file: "SEintimationCorrigendumNoticeEGM17072023.pdf",
  },
  {
    title: "Valuation Report",
    file: "Signed-VR-to-determine-the-Fair-Value-as-well-as-Floor-Price-of-PHRL-as-per-ICDR-Reg.pdf",
  },
  {
    title: "Addendum to the Valuation Report",
    file: "Addendum-to-VR-to-determine-the-Fair-Value-as-well-as-Floor-Price-of-PHRL-as-per-ICDR-Reg-Final.pdf",
  },
  { title: "Certificate of Compliance", file: "PCS-EGM-Certificate.pdf" },
  {
    title: "Newspaper Advertisement for Corrigendum to Notice of Extraordinary General Meeting",
    file: "SEintimationnespaperAdvertismentCorrigendum.pdf",
  },
  {
    title: "Proceeding Voting Results and Scrutinizer Report of Extraordinary General Meeting",
    file: "SEIntimationProceedings.pdf",
  },
  {
    title:
      "Outcome of Committee of Directors Meeting dated August 03, 2023 – Allotment of Equity Share Warrants",
    file: "OutcomeofCODforAllotment_Signed.pdf",
  },
  { title: "Transcript of EGM", file: "Transcript_of_Extraordinary_General_Meeting.pdf" },
];

export function Page() {
  return (
    <PageShell eyebrow="Investors · EGM" title="Preferential Issue / EGM 2023">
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
