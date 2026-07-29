import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/hometown-logo.png";

const linkClass =
  "relative hover:text-primary transition after:absolute after:left-0 after:-bottom-1.5 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full";

const investorGroups: { heading: string; items: { to: string; label: string; hash?: string }[] }[] =
  [
    {
      heading: "About & Governance",
      items: [
        { to: "/investors/details-of-business", label: "Details of Business" },
        { to: "/investors/policies", label: "Memorandum & Articles of Association" },
        { to: "/investors/policies", label: "Policies" },
        { to: "/investors/committees", label: "Composition of Committees" },
        { to: "/investors/regulation-46", label: "Disclosure under Reg. 46 — SEBI LODR" },
        { to: "/investors/regulation-30", label: "Regulation 30" },
        { to: "/investors/kmp", label: "Contact Details of KMP" },
        { to: "/investors/shareholder-contact", label: "Shareholder Contact" },
        { to: "/investors/scheme-of-arrangement", label: "Scheme of Arrangement" },
        { to: "/investors/unclaimed-suspense", label: "Unclaimed Suspense Account" },
      ],
    },
    {
      heading: "Filings & Financials",
      items: [
        { to: "/investors/annual-reports", label: "Annual Reports & Returns" },
        { to: "/investors/filings-governance", label: "Integrated Filings (Governance)" },
        { to: "/investors/filings-financials", label: "Integrated Filings (Financials)" },
        { to: "/investors/financial-information", label: "Financial Information" },
        { to: "/investors/financial-information", label: "Shareholding Pattern" },
        { to: "/investors/subsidiary-financials", label: "Subsidiary Financials" },
        { to: "/investors/secretarial-compliance", label: "Secretarial Compliance Report" },
        { to: "/investors/advertisements", label: "Advertisements in Newspaper" },
      ],
    },
    {
      heading: "Fund Raising & Communications",
      items: [
        { to: "/investors/fund-raising", label: "Fund Raising" },
        { to: "/investors/egm-2023", label: "Preferential Issue / EGM 2023" },
        { to: "/investors/egm-2024", label: "Preferential Issue / EGM 2024" },
        { to: "/investors/egm-2025", label: "Preferential Issue / EGM 2025" },
        { to: "/investors/rights-issue", label: "Rights Issue" },
        { to: "/investors/statutory-communications", label: "Other Statutory Communications" },
        { to: "/investors/notice-of-meeting", label: "Notice of Meeting" },
        { to: "/investors/postal-ballot", label: "Postal Ballot" },

        { to: "/investors/grievance", label: "Investor Grievance" },
        { to: "/investors/analyst-calls", label: "Analyst Call Recording & Transcript" },
        { to: "/investors/related-party", label: "Related Party Disclosure" },
      ],
    },
  ];

const whoWeAreItems: { to: string; label: string; desc: string }[] = [
  { to: "/about", label: "About Us", desc: "The story of HomeTown and Praxis Home Retail" },
  { to: "/values", label: "HomeTown Values", desc: "How we work, engage and decide" },
  { to: "/leadership", label: "Leadership", desc: "Board of Directors and senior leaders" },
];

export function Header() {
  const [openMenu, setOpenMenu] = useState<null | "who" | "investors">(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenMenu(null);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-cream-deep/80 bg-background/85 backdrop-blur-md">
      <div className="h-0.5 w-full bg-gradient-to-r from-primary via-orange-soft to-primary" />
      <div
        ref={rootRef}
        className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-6 md:h-16"
      >
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpenMenu(null)}>
          <img src={logo} alt="HomeTown" className="h-9 w-auto md:h-10" />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-foreground xl:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-primary font-semibold" : ""}`
            }
            onClick={() => setOpenMenu(null)}
          >
            Home
          </NavLink>

          {/* Who We Are — click dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === "who" ? null : "who"))}
              aria-expanded={openMenu === "who"}
              className={`${linkClass} inline-flex items-center gap-1`}
            >
              Who We Are{" "}
              <ChevronDown
                className={`h-3.5 w-3.5 transition ${openMenu === "who" ? "rotate-180" : ""}`}
              />
            </button>
            {openMenu === "who" && (
              <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3">
                <div className="w-[420px] overflow-hidden rounded-2xl border border-cream-deep bg-background shadow-warm">
                  <div className="flex items-center gap-2 border-b border-cream-deep bg-gradient-to-r from-primary/10 via-accent/40 to-cream px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    <Sparkles className="h-3.5 w-3.5" /> About HomeTown
                  </div>
                  <div className="grid grid-cols-1 gap-1 p-3">
                    {whoWeAreItems.map((it) => (
                      <NavLink
                        key={it.to}
                        to={it.to}
                        onClick={() => setOpenMenu(null)}
                        className={({ isActive }) =>
                          `flex flex-col rounded-lg px-3 py-2 text-sm transition hover:bg-accent hover:text-primary ${isActive ? "text-primary font-semibold" : ""}`
                        }
                      >
                        <span className="font-semibold">{it.label}</span>
                        <span className="text-[11px] text-foreground/60">{it.desc}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <NavLink
            to="/what-we-do"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-primary font-semibold" : ""}`
            }
            onClick={() => setOpenMenu(null)}
          >
            What We Do
          </NavLink>

          {/* Investor Relations — click dropdown, label navigates */}
          <div className="relative">
            <div className="inline-flex items-center">
              <NavLink
                to="/investors"
                className={({ isActive }) =>
                  `${linkClass} ${isActive ? "text-primary font-semibold" : ""}`
                }
                onClick={() => setOpenMenu(null)}
              >
                Investor Relations
              </NavLink>
              <button
                type="button"
                aria-label="Open Investor Relations menu"
                aria-expanded={openMenu === "investors"}
                onClick={() => setOpenMenu((m) => (m === "investors" ? null : "investors"))}
                className="ml-1 rounded p-1 hover:text-primary"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition ${openMenu === "investors" ? "rotate-180" : ""}`}
                />
              </button>
            </div>
            {openMenu === "investors" && (
              <div className="fixed inset-x-4 top-16 z-50 mx-auto max-w-[880px] sm:inset-x-6">
                <div className="overflow-hidden rounded-2xl border border-cream-deep bg-background shadow-warm">
                  <div className="flex items-center justify-between gap-2 border-b border-cream-deep bg-gradient-to-r from-primary/10 via-accent/40 to-cream px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    <span className="inline-flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5" /> Investor Centre
                    </span>
                    <Link
                      to="/investors"
                      onClick={() => setOpenMenu(null)}
                      className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary hover:underline"
                    >
                      View hub →
                    </Link>
                  </div>
                  <div className="grid max-h-[70vh] grid-cols-1 gap-1 overflow-y-auto p-4 sm:grid-cols-2 lg:grid-cols-3">
                    {investorGroups.map((g) => (
                      <div key={g.heading}>
                        <p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/50">
                          {g.heading}
                        </p>
                        <div className="grid gap-0.5">
                          {g.items.map((it) => (
                            <Link
                              key={it.label}
                              to={it.to}
                              onClick={() => setOpenMenu(null)}
                              className="block rounded-lg px-3 py-1.5 text-[13px] text-foreground/85 transition hover:bg-accent hover:text-primary"
                            >
                              {it.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-cream-deep bg-cream/60 px-5 py-3 text-[11px] text-foreground/70">
                    <a
                      href="https://drive.google.com/file/d/1rzIJqAm_2555puHLzJfmInoZVvIXRPtY/view?usp=sharing"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-primary hover:underline"
                    >
                      Corporate Presentation ↗
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <NavLink
            to="/careers"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-primary font-semibold" : ""}`
            }
            onClick={() => setOpenMenu(null)}
          >
            Careers
          </NavLink>
          <NavLink
            to="/partners"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-primary font-semibold" : ""}`
            }
            onClick={() => setOpenMenu(null)}
          >
            Partners
          </NavLink>
          <NavLink
            to="/stores"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-primary font-semibold" : ""}`
            }
            onClick={() => setOpenMenu(null)}
          >
            Stores
          </NavLink>
        </nav>
        <Link
          to="/contact"
          onClick={() => setOpenMenu(null)}
          className="hidden rounded-full bg-gradient-to-r from-primary to-orange-soft px-5 py-2 text-xs font-semibold text-primary-foreground shadow-warm transition hover:shadow-lg hover:scale-105 xl:inline-flex"
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
