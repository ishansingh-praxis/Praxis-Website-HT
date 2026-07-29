import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StoresSection } from "@/components/site/StoresSection";

export function StoresPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />
      <section className="bg-gradient-to-b from-cream-deep to-cream py-16">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Find a Store
          </p>
          <h1 className="font-display mt-3 text-5xl font-bold text-brown-deep md:text-6xl">
            HomeTown Stores
          </h1>
          <p className="mt-5 text-lg text-foreground/85">
            13 large-format stores. 7 states. One vision.
          </p>
        </div>
      </section>
      <StoresSection />
      <Footer />
    </div>
  );
}
