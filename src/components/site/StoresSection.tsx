import { useMemo, useState } from "react";
import { stores } from "@/data/stores";
import { Mail, Phone, MapPin, Navigation, Search, Building2 } from "lucide-react";

export function StoresSection() {
  const [city, setCity] = useState<string>("all");
  const [state, setState] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const cities = useMemo(() => Array.from(new Set(stores.map((s) => s.city))).sort(), []);
  const states = useMemo(() => Array.from(new Set(stores.map((s) => s.state))).sort(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stores.filter((s) => {
      if (city !== "all" && s.city !== city) return false;
      if (state !== "all" && s.state !== state) return false;
      if (q && !`${s.name} ${s.address} ${s.city} ${s.pincode}`.toLowerCase().includes(q))
        return false;
      return true;
    });
  }, [city, state, query]);

  const findNearMe = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(() => {
      // Without a geocoder, we just inform — UI cue
      alert("Location captured. Showing all 13 stores; pick the one closest to you.");
    });
  };

  const mapsLink = (s: (typeof stores)[number]) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.name}, ${s.address}, ${s.city}, ${s.state} ${s.pincode}`)}`;

  return (
    <section id="stores" className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Store Locator
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-brown-deep md:text-5xl">
            Find a store
          </h2>
          <p className="mt-3 text-foreground/75">Visit your nearest HomeTown store.</p>
        </div>

        {/* India-wide map */}
        <div className="mx-auto mb-12 max-w-5xl">
          <div className="overflow-hidden rounded-3xl border border-cream-deep bg-card shadow-soft">
            <iframe
              title="HomeTown stores across India"
              src="https://www.google.com/maps?q=HomeTown+store+India&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0"
            />
            <p className="border-t border-cream-deep bg-cream-deep/50 py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              13 stores · 7 states
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="mx-auto mb-8 grid max-w-5xl gap-3 rounded-2xl border border-cream-deep bg-card p-4 shadow-soft md:grid-cols-[1fr_1fr_1.4fr_auto]">
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-xl border border-cream-deep bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="all">All cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="rounded-xl border border-cream-deep bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="all">All states</option>
            {states.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by mall, area or pincode"
              className="w-full rounded-xl border border-cream-deep bg-background py-2.5 pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={findNearMe}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <Navigation className="h-4 w-4" /> Find Near Me
          </button>
        </div>

        <p className="mb-6 text-center text-sm text-foreground/70">
          <Building2 className="mr-1 inline h-4 w-4 text-primary" />
          {filtered.length} {filtered.length === 1 ? "store" : "stores"} found
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <article
              key={s.code}
              className="group flex flex-col overflow-hidden rounded-2xl border border-cream-deep bg-card transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-warm"
            >
              <div className="aspect-[16/10] overflow-hidden bg-cream-deep">
                {s.image ? (
                  <img
                    src={s.image}
                    alt={s.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-foreground/50">
                    Store photo coming soon
                  </div>
                )}
              </div>
              <iframe
                title={`Map of ${s.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(`${s.name}, ${s.address}, ${s.city}, ${s.state} ${s.pincode}`)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-44 w-full border-0 border-t border-cream-deep"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-brown-deep group-hover:text-primary">
                    {s.name}
                  </h3>
                  <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-brown-deep">
                    #{s.code}
                  </span>
                </div>
                <p className="mt-3 flex items-start gap-2 text-sm text-foreground/80">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    {s.address}, {s.city}, {s.state} {s.pincode}
                  </span>
                </p>
                <div className="mt-3 space-y-1.5 text-sm text-foreground/80">
                  <a
                    href={`tel:${s.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2 hover:text-primary"
                  >
                    <Phone className="h-4 w-4 text-primary" /> {s.phone}
                  </a>
                  {s.email && (
                    <a
                      href={`mailto:${s.email}`}
                      className="flex items-center gap-2 truncate hover:text-primary"
                    >
                      <Mail className="h-4 w-4 text-primary" /> {s.email}
                    </a>
                  )}
                </div>
                {s.manager && (
                  <p className="mt-2 text-xs text-warm-gray">Store Manager · {s.manager}</p>
                )}
                <a
                  href={mapsLink(s)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  <Navigation className="h-4 w-4" /> Get Directions
                </a>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-foreground/70">
            No stores match your filters. Try clearing them.
          </p>
        )}
      </div>
    </section>
  );
}
