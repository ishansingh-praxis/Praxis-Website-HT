import { Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Row = { title: string; url: string };

const BASE =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Praxis%20BSE-NSE%20Listing%20Approval";

const rightsIssue: Row[] = [
  {
    title: "19 Oct 2021 NSE Trading Approval for 4,35,99,433 Equity Shares issued on Rights Basis",
    url: `${BASE}/Rights-Issue/19_Oct_2021_NSE_Trading_Approval_for_4%2C35%2C99%2C433_Equity_Shares_issued_on_Rights_Basis.pdf`,
  },
  {
    title: "19 Oct 2021 BSE Trading Approval for 4,35,99,433 Equity Shares issued on Rights Basis",
    url: `${BASE}/Rights-Issue/19_Oct_2021_BSE_Trading_Approval_for_4%2C35%2C99%2C433_Equity_Shares_issued_on_Rights_Basis.pdf`,
  },
  {
    title: "Praxis Rights Issue In-Principle Approval NSE",
    url: `${BASE}/Rights-Issue/Praxis_Rights_Issue_In-Principal_Approval_NSE.pdf`,
  },
  {
    title: "Praxis Rights Issue In-Principle Approval BSE",
    url: `${BASE}/Rights-Issue/Praxis_Rights_Issue_In-Principal_Approval_BSE.pdf`,
  },
  {
    title: "Praxis Rights Issue Trading Approval NSE",
    url: `${BASE}/Rights-Issue/Praxis_Rights_Issue_Trading_Approval_NSE.pdf`,
  },
  {
    title: "Praxis Rights Issue Trading Approval BSE",
    url: `${BASE}/Rights-Issue/Praxis_Rights_Issue_Trading_Approval_BSE.pdf`,
  },
];

const ccd: Row[] = [
  {
    title:
      "05 Jul 2021 NSE Trading Approval for 13,25,471 equity shares issued to the Promoters on conversion of 1405 CCDs",
    url: `${BASE}/CCD/05_Jul_2021_NSE_Trading_Approval_for_13_Lakh_25_Thousand_4_Hundred_and_71_equity_shares_issued_to_the_Promoters_on_conversion_of_1405_CCDs.pdf`,
  },
  {
    title:
      "05 Jul 2021 BSE Trading Approval for 13,25,471 equity shares issued to the Promoters on conversion of 1405 CCDs",
    url: `${BASE}/CCD/05%20Jul_2021_BSE_Trading_Approval_for_13_Lakh_25_Thousand_4_Hundred_and_71_equity_shares_issued_to_the_Promoters_on_conversion_of_1405_CCDs.pdf`,
  },
  {
    title:
      "04 Mar 2021 NSE Trading Approval for 27,50,000 equity shares issued to the Promoters on conversion of 2915 CCDs",
    url: `${BASE}/CCD/04_Mar_2021_NSE_Trading_Approval_for_27_Lakh_50_Thousand_equity_shares_issued_to_the_Promoters_on_conversion_of_2915_CCDs_%E2%80%93_Kindly_attach_the_pdf_named_NSE.pdf`,
  },
  {
    title:
      "04 Mar 2021 BSE Trading Approval for 27,50,000 equity shares issued to the Promoters on conversion of 2915 CCDs",
    url: `${BASE}/CCD/04_Mar_2021_BSE_Trading_Approval_for_27_Lakh_50_Thousand_equity_shares_issued_to_the_Promoters_on_conversion_of_2915_CCDs_%E2%80%93_Kindly_attach_the_pdf_named_BSE.pdf`,
  },
  {
    title:
      "04 Aug 2020 NSE Trading Approval for 30 Lakh equity shares issued to the Promoters on conversion of 3180 CCDs",
    url: `${BASE}/CCD/04-Aug-2020_NSE_Trading-Approval-for-30-Lakh-equity-shares-issued-to-the-Promoters-on-conversion-of-3180-CCDs.pdf`,
  },
  {
    title:
      "04 Aug 2020 BSE Trading Approval for 30 Lakh equity shares issued to the Promoters on conversion of 3180 CCDs",
    url: `${BASE}/CCD/04-Aug-2020-BSE-Trading-Approval-for-30-Lakh-equity-shares-issued-to-the-Promoters-on-conversion-of-3180-CCDs.pdf`,
  },
];

const listing: Row[] = [
  {
    title: "Praxis Listing Approval BSE",
    url: `${BASE}/Listing-Approval/Praxis_Listing%20Approval_BSE.pdf`,
  },
  {
    title: "Praxis Listing Approval NSE",
    url: `${BASE}/Listing-Approval/Praxis_Listing%20Approval_NSE.pdf`,
  },
  {
    title: "Praxis Pre-listing Shareholding Pattern as on 19-Jan-2018",
    url: `${BASE}/Listing-Approval/Praxis-Shareholding-Pattern-as-on-19-Jan-2018.pdf`,
  },
];

function Section({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-semibold text-brown-deep">{title}</h2>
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
      title="Praxis BSE-NSE Listing Approval"
      intro={
        <p>
          Stock exchange approvals for the Rights Issue, CCD conversions and the initial listing of
          Praxis Home Retail Limited.
        </p>
      }
    >
      <Section title="Rights Issue" rows={rightsIssue} />
      <Section title="CCD" rows={ccd} />
      <Section title="Listing Approval" rows={listing} />
    </PageShell>
  );
}
