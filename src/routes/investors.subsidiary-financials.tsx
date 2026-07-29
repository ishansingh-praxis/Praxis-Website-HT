import { FileText } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

export function Page() {
  return (
    <PageShell
      eyebrow="Financials"
      title="Subsidiary Financials"
      intro={
        <p>Financial statements of subsidiaries will be published here as and when applicable.</p>
      }
    >
      <div className="rounded-2xl border border-dashed border-cream-deep bg-cream/50 p-10 text-center">
        <FileText className="mx-auto h-8 w-8 text-warm-gray" />
        <p className="mt-3 text-sm text-foreground/70">No documents available at this time.</p>
      </div>
    </PageShell>
  );
}
