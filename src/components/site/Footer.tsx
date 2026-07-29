import { Link } from "react-router-dom";
import { Facebook, Instagram } from "lucide-react";

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.244 2H21l-6.52 7.45L22 22h-6.79l-4.66-6.1L5.2 22H2.44l6.98-7.97L2 2h6.91l4.21 5.57L18.244 2Zm-2.38 18.18h1.88L8.22 3.72H6.2l9.66 16.46Z" />
    </svg>
  );
}

function PinterestIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.42 7.62 11.18-.1-.95-.2-2.4.04-3.44.22-.93 1.4-5.94 1.4-5.94s-.36-.72-.36-1.78c0-1.66.97-2.9 2.18-2.9 1.03 0 1.52.77 1.52 1.7 0 1.04-.66 2.59-1 4.03-.28 1.21.6 2.2 1.8 2.2 2.16 0 3.82-2.28 3.82-5.57 0-2.91-2.09-4.95-5.08-4.95-3.46 0-5.49 2.6-5.49 5.28 0 1.05.4 2.17.9 2.78.1.12.11.22.08.34l-.33 1.34c-.05.21-.17.26-.39.16-1.45-.68-2.36-2.81-2.36-4.52 0-3.68 2.67-7.06 7.7-7.06 4.04 0 7.18 2.88 7.18 6.73 0 4.02-2.53 7.25-6.05 7.25-1.18 0-2.29-.61-2.67-1.34l-.73 2.78c-.27 1.03-1 2.32-1.49 3.1.45.13.93.2 1.42.2 6.63 0 12-5.37 12-12S18.63 0 12 0z" />
    </svg>
  );
}

const socials = [
  { href: "https://www.facebook.com/hometown.in/", label: "Facebook", Icon: Facebook },
  { href: "https://x.com/HomeTown_In", label: "X (Twitter)", Icon: XIcon },
  { href: "https://in.pinterest.com/hometownstore/", label: "Pinterest", Icon: PinterestIcon },
  { href: "https://www.instagram.com/hometownindia/", label: "Instagram", Icon: Instagram },
];

export function Footer() {
  return (
    <footer id="contact" className="border-t border-cream-deep bg-brown-deep text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="font-display text-2xl font-semibold">Praxis Home Retail Limited</h3>
          <p className="mt-1 text-sm text-cream/70">HomeTown — The Art of Better Living</p>
          <p className="mt-4 max-w-md text-sm text-cream/80">
            HomeTown brings home a complete world of furniture, décor, furnishings, modular kitchens
            and wardrobes — with design consultation and end-to-end interiors that make every space
            feel unmistakably yours.
          </p>

          <div className="mt-6 flex items-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition hover:border-orange-soft hover:bg-orange-soft/10 hover:text-orange-soft"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <p className="mt-6 max-w-md text-xs text-cream/60">
            <Link to="/disclaimer" className="underline hover:text-orange-soft">
              Disclaimer
            </Link>{" "}
            · Information presented on this website is for corporate communication purposes only and
            may be updated from time to time.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-orange-soft">
            Navigate
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>
              <Link to="/about" className="hover:text-primary-foreground">
                Who We Are
              </Link>
            </li>
            <li>
              <Link to="/what-we-do" className="hover:text-primary-foreground">
                What We Do
              </Link>
            </li>
            <li>
              <Link to="/investors" className="hover:text-primary-foreground">
                Investors Relations
              </Link>
            </li>
            <li>
              <Link to="/careers" className="hover:text-primary-foreground">
                Careers
              </Link>
            </li>
            <li>
              <Link to="/partners" className="hover:text-primary-foreground">
                Partners
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary-foreground">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-orange-soft">
            Reach Us
          </h4>
          <p className="mt-3 text-sm text-cream/80">care@praxisretail.in</p>
          <p className="mt-1 text-sm text-cream/80">investorrelations@praxisretail.in</p>
          <p className="mt-1 text-sm text-cream/80">+91-22-6882 4900</p>
          <address className="mt-3 not-italic text-xs leading-relaxed text-cream/60">
            Praxis Home Retail Limited
            <br />
            2nd Floor, Knowledge House, Shyam Nagar,
            <br />
            Off Jogeshwari-Vikhroli Link Road,
            <br />
            Near Talav, Jogeshwari-East,
            <br />
            Mumbai-400060, Maharashtra, India
            <br />
            CIN: L52100MH2011PLC212866
          </address>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-soft">
            Our Locations
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-cream/75">
            Aurangabad · Ahmedabad · Bhubaneswar · Guwahati · Hyderabad · Kolkata · Lucknow · Nagpur
            · Nashik · Patna · Pune · Raipur · Siliguri · Visakhapatnam
          </p>
        </div>
      </div>
      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/60">
        Copyright © 2026 Praxis Home Retail Ltd. All rights reserved.
      </div>
    </footer>
  );
}
