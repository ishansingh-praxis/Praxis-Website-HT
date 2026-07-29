import { Download } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

const items = [
  {
    title: "NCLT Order and Scheme Dated 10-11-2017",
    href: "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Scheme-of-Arrangement/NCLT_Order_and_Scheme.pdf",
  },
  {
    title: "Advertisements",
    href: "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Scheme-of-Arrangement/Advertisements.zip",
  },
];

export function Page() {
  return (
    <PageShell
      eyebrow="Investors · Corporate Governance"
      title="Scheme of Arrangement"
      intro={<p>NCLT Order, Scheme of Arrangement and related public advertisements.</p>}
    >
      <ul className="divide-y divide-cream-deep overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft">
        {items.map((it) => (
          <li key={it.title}>
            <a
              href={it.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-cream-deep/50"
            >
              <span className="text-sm text-foreground/85 group-hover:text-primary md:text-base">
                {it.title}
              </span>
              <span className="inline-flex flex-none items-center gap-1 text-xs font-semibold text-primary">
                <Download className="h-4 w-4" /> Download
              </span>
            </a>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
