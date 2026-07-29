import { PageShell } from "@/components/site/PageShell";

export function DisclaimerPage() {
  return (
    <PageShell eyebrow="Legal" title="Disclaimer">
      <div className="space-y-5 text-sm leading-relaxed text-foreground/85 md:text-base">
        <p>
          Praxis Home Retail retains copyright on all the text, graphics and trademarks displayed on
          this site. All the text, graphics and trademarks displayed on this site are owned by
          Praxis Home Retail Limited.
        </p>
        <p>
          You may print copies of the information on this site for your personal use and store the
          files on your computer for personal use. You may not distribute text or graphics to others
          without the express written consent of Praxis Home Retail. Also, you may not, without our
          permission, copy and distribute this information on any other server, or modify or reuse
          text or graphics on this or any another system.
        </p>
        <p>
          No reproduction of any part of the site may be sold or distributed for commercial gain,
          nor shall it be modified or incorporated in any other work, publication or site, whether
          in hard copy or electronic format, including postings to any other site. Tata Sons Limited
          reserves all other rights.
        </p>
        <p>
          The information on this site has been included in good faith and is for general purposes
          only. It should not be relied upon for any specific purpose and no representation or
          warranty is given as regards its accuracy or completeness.
        </p>
      </div>
    </PageShell>
  );
}
