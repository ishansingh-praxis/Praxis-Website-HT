import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export function PageShell({
  eyebrow,
  title,
  intro,
  heroImage,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  heroImage?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />
      <section className="relative overflow-hidden bg-gradient-to-b from-cream-deep to-cream py-16">
        {heroImage && (
          <div className="absolute inset-0 opacity-15">
            <img src={heroImage} alt="" className="h-full w-full object-cover" />
          </div>
        )}
        <div className="relative mx-auto max-w-5xl px-6">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display mt-3 text-4xl font-bold text-brown-deep md:text-5xl">
            {title}
          </h1>
          {intro && (
            <div className="mt-6 text-base leading-relaxed text-foreground/85 md:text-lg">
              {intro}
            </div>
          )}
        </div>
      </section>
      <main className="bg-background py-16">
        <div className="mx-auto max-w-5xl px-6">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
