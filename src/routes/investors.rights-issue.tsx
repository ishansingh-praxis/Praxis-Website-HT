import { PageShell } from "@/components/site/PageShell";
import { RightsIssueDisclaimer } from "@/components/site/RightsIssueDisclaimer";

export function Page() {
  return (
    <PageShell eyebrow="Investors" title="Rights Issue">
      <RightsIssueDisclaimer heading="Rights Issue" />
    </PageShell>
  );
}
