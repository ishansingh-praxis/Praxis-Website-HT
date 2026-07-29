import { Download } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

const items = [
  {
    date: "16 Mar 2020",
    title: "Newspaper Advt. for transfer of equity shares to Unclaimed Suspense Account",
    href: "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Unclaimed-Suspense-Account/Newspaper_Advt_for_transfer_of_equity_shares_to_Unclaimed_Suspense_Account.pdf",
  },
  {
    date: "16 Mar 2020",
    title: "Praxis list of shares to be transferred to Unclaimed Suspense Account",
    href: "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Unclaimed-Suspense-Account/Praxis_List_of_shares_to_be_transferred_to_Unclaimed_Suspense_Account.pdf",
  },
];

export function Page() {
  return (
    <PageShell
      eyebrow="Investors"
      title="Unclaimed Suspense Account"
      intro={
        <p>
          Statutory disclosures regarding the transfer of equity shares to the Unclaimed Suspense
          Account.
        </p>
      }
    >
      <h2 className="font-display text-xl font-semibold text-brown-deep">2019-20</h2>
      <ul className="mt-4 divide-y divide-cream-deep overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft">
        {items.map((it) => (
          <li key={it.title}>
            <a
              href={it.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-cream-deep/50"
            >
              <span className="flex-1">
                <span className="mr-3 inline-block rounded bg-cream-deep px-2 py-0.5 text-xs font-semibold text-brown-deep">
                  {it.date}
                </span>
                <span className="text-sm text-foreground/85 group-hover:text-primary md:text-base">
                  {it.title}
                </span>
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
