import { Building2, Mail, Phone, Globe } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

export function Page() {
  return (
    <PageShell
      eyebrow="Investors"
      title="Shareholder Contact"
      intro={
        <p>
          Investors Contact — please reach out to the following authorised personnel for shareholder
          queries and correspondence.
        </p>
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-cream-deep bg-cream-deep/40 p-6">
          <div className="flex items-center gap-2 text-primary">
            <Building2 className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-wider">
              Company Secretary &amp; Compliance Officer
            </p>
          </div>
          <address className="mt-3 not-italic text-sm leading-relaxed text-foreground/80">
            2nd Floor, Knowledge House,
            <br />
            Shyam Nagar, Off Jogeshwari-Vikhroli Link Road,
            <br />
            Near Talav, Jogeshwari (East),
            <br />
            Mumbai – 400060, Maharashtra
          </address>
          <p className="mt-3 flex items-center gap-2 text-sm text-foreground/85">
            <Phone className="h-4 w-4 text-primary" /> +91 22 4518 4399
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-foreground/85">
            <Mail className="h-4 w-4 text-primary" /> investorrelations@praxisretail.in
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-foreground/85">
            <Globe className="h-4 w-4 text-primary" /> www.praxisretail.in
          </p>
        </div>
        <div className="rounded-2xl border border-cream-deep bg-cream-deep/40 p-6">
          <div className="flex items-center gap-2 text-primary">
            <Building2 className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-wider">
              Registrar &amp; Transfer Agent
            </p>
          </div>
          <p className="mt-3 font-display text-lg font-semibold text-brown-deep">
            MUFG Intime India Private Limited
          </p>
          <p className="text-xs italic text-warm-gray">
            (formerly Link Intime India Private Limited)
          </p>
          <address className="mt-2 not-italic text-sm leading-relaxed text-foreground/80">
            C-101, 1st Floor, 247 Park, LBS Marg, Surya Nagar,
            <br />
            Gandhi Nagar, Vikhroli (West), Mumbai – 400083,
            <br />
            Maharashtra, India
          </address>
          <p className="mt-3 flex items-center gap-2 text-sm text-foreground/85">
            <Phone className="h-4 w-4 text-primary" /> 810 811 4949
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-foreground/85">
            <Mail className="h-4 w-4 text-primary" /> rnt.helpdesk@in.mpms.mufg.com
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-foreground/85">
            <Globe className="h-4 w-4 text-primary" /> https://in.mpms.mufg.com
          </p>
        </div>
      </div>
    </PageShell>
  );
}
