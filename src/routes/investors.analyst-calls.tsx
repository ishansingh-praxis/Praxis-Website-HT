import { PageShell } from "@/components/site/PageShell";

export function Page() {
  return (
    <PageShell
      eyebrow="Investors"
      title="Analyst Call Recording & Transcript"
      intro={
        <p>
          Audio recordings and transcripts of analyst / institutional investor calls will be
          published here as and when applicable.
        </p>
      }
    >
      <div className="rounded-2xl border border-dashed border-cream-deep bg-cream/50 p-10 text-center">
        <p className="text-sm text-foreground/70">
          No recordings or transcripts are available at this time.
        </p>
      </div>
    </PageShell>
  );
}
