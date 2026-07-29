import { Link } from "react-router-dom";
import { ArrowRight, FileText, ExternalLink, Scale } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

const sebiCircularUrl =
  "https://www.sebi.gov.in/legal/circulars/nov-2021/common-and-simplified-norms-for-processing-investor-s-service-request-by-rtas-and-norms-for-furnishing-pan-kyc-details-and-nomination_53787.html";
const odrCircularUrl =
  "https://www.sebi.gov.in/legal/circulars/jul-2023/online-resolution-of-disputes-in-the-indian-securities-market_74794.html";
const odrPortalUrl = "https://smartodr.in/login";

const shareholderDocs = [
  "Permanent Account Number (PAN).",
  'Nomination (for all eligible folios) in Form No. SH-13 or a declaration to "Opt-Out" in Form No. ISR-3. Any cancellation or change in nomination shall be provided in Form No. SH-14.',
  "Contact details including postal address with PIN code, mobile number and email address.",
  "Bank account details including bank name and branch, bank account number and IFSC.",
  "Specimen signature.",
];

const norms = [
  "Common and simplified norms for processing any service request from the holder, pertaining to the captioned items, by the RTAs.",
  "Electronic interface for processing investor's queries, complaints and service requests.",
  "Mandatory furnishing of PAN, KYC details and Nomination by holders of physical securities.",
  "Freezing of folios without valid PAN, KYC details and Nomination.",
  "Compulsory linking of PAN and Aadhaar by all holders of physical securities.",
];

const forms = [
  {
    name: "Form No. ISR-1",
    desc: "Request for registering PAN, KYC details or changes / updation thereof",
  },
  { name: "Form No. ISR-2", desc: "Confirmation of signature of securities holder by the Banker" },
  {
    name: "Form No. ISR-3",
    desc: "Declaration form for opting-out of nomination by holders of physical securities in listed companies",
  },
  { name: "Form No. SH-13", desc: "Nomination form" },
  { name: "Form No. SH-14", desc: "Cancellation or variation of nomination" },
];

const subItems: { label: string; to?: string }[] = [
  { label: "Unclaimed Suspense Account", to: "/investors/unclaimed-suspense" },
  { label: "Financial Results" },
  { label: "Annual Reports and Returns" },
  { label: "Others" },
];

export function Page() {
  return (
    <PageShell
      eyebrow="Investors"
      title="Investor Grievance"
      intro={
        <p>
          For any investor complaints or queries, please contact the Company Secretary at the
          details provided on the Investor Relations hub. Below you will find the SEBI-mandated KYC
          and nomination information for holders of physical securities, downloadable forms, and
          details of the SMART ODR portal for online dispute resolution.
        </p>
      }
    >
      {/* Contact CTA */}
      <div className="rounded-2xl border border-cream-deep bg-card p-6 shadow-soft md:p-8">
        <Link
          to="/investors/shareholder-contact"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition"
        >
          View investor contact details <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* SEBI KYC / Nomination */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-brown-deep md:text-3xl">
          Mandatory furnishing of KYC details and nomination by holders of physical securities
        </h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/85 md:text-base">
          <p>
            Securities and Exchange Board of India (&ldquo;SEBI&rdquo;) vide its circular No.
            SEBI/HO/MIRSD/MIRSD_RTAMB/P/CIR/2021/655 dated November 3, 2021 prescribed certain
            mandatory provisions with regard to &ldquo;Common and Simplified Norms for processing
            investor&rsquo;s request by Registrar and Transfer Agents (&ldquo;RTAs&rdquo;) and norms
            for furnishing PAN, KYC details and Nomination (&ldquo;SEBI Circular&rdquo;), where the
            shares are held in physical form&rdquo;.
          </p>
          <p>
            <a
              href={sebiCircularUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
            >
              Click here for SEBI Circular <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </p>
          <p>
            SEBI Circular prescribes the following norms, in case the shares are held in physical
            form:
          </p>
        </div>

        <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-foreground/85 md:text-base">
          {norms.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ol>

        <p className="mt-6 text-sm leading-relaxed text-foreground/85 md:text-base">
          Shareholders of the Company holding shares in physical form shall provide the following
          documents / details to the RTA of the Company:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-foreground/85 md:text-base">
          {shareholderDocs.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ol>

        <p className="mt-6 text-sm leading-relaxed text-foreground/85 md:text-base">
          Please provide the above documents / details to the RTA of the Company at the address
          mentioned on the Investor Relations hub along with basic details like name of the
          shareholder, folio number, certificate number and distinctive numbers.
        </p>
      </section>

      {/* Forms */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-brown-deep md:text-3xl">
          Downloadable Forms
        </h2>
        <p className="mt-2 text-sm text-foreground/80 md:text-base">
          As required under the SEBI Circular, the following forms are available for download:
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {forms.map((f) => (
            <a
              key={f.name}
              href="#"
              className="group flex items-start gap-4 rounded-2xl border border-cream-deep bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-warm"
            >
              <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-accent text-primary">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-brown-deep group-hover:text-primary">
                  {f.name}
                </p>
                <p className="mt-1 text-xs text-warm-gray">{f.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SMART ODR */}
      <section className="mt-12 rounded-2xl border border-cream-deep bg-cream-deep/40 p-6 md:p-8">
        <div className="flex items-center gap-2 text-primary">
          <Scale className="h-5 w-5" />
          <p className="text-xs font-semibold uppercase tracking-[0.3em]">SMART ODR</p>
        </div>
        <h2 className="font-display mt-2 text-2xl font-semibold text-brown-deep md:text-3xl">
          Online Dispute Resolution (ODR) Portal
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground/85 md:text-base">
          For escalation of the matter, the investor can initiate dispute resolution through the
          Online Dispute Resolution (ODR) Portal by clicking on the following link:{" "}
          <a
            href={odrPortalUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-primary hover:underline"
          >
            {odrPortalUrl}
          </a>
          . For more information on Online Resolution of Disputes in the Indian Securities Market,
          please refer to the{" "}
          <a
            href={odrCircularUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-primary hover:underline"
          >
            SEBI circular on Online Dispute Resolution
          </a>
          .
        </p>
        <a
          href={odrPortalUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90"
        >
          Visit SMART ODR Portal <ExternalLink className="h-4 w-4" />
        </a>
      </section>

      {/* Rights Issue link */}
      <section className="mt-12 rounded-2xl border border-cream-deep bg-card p-6 shadow-soft md:p-8">
        <h2 className="font-display text-xl font-semibold text-brown-deep md:text-2xl">
          Rights Issue
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground/85 md:text-base">
          To access the Rights Issue offer documents, please review and accept the legal disclaimer
          on the Rights Issue page.
        </p>
        <Link
          to="/investors/rights-issue"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition"
        >
          Go to Rights Issue disclaimer <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Related disclosures */}
      <h2 className="font-display mt-12 text-2xl font-semibold text-brown-deep md:text-3xl">
        Related Disclosures
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {subItems.map((i) => {
          const inner = (
            <>
              <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-accent text-primary">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-brown-deep group-hover:text-primary">
                  {i.label}
                </p>
                <p className="mt-1 text-xs text-warm-gray">View / Download document</p>
              </div>
            </>
          );
          const cls =
            "group flex items-start gap-4 rounded-2xl border border-cream-deep bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-warm";
          return i.to ? (
            <Link key={i.label} to={i.to} className={cls}>
              {inner}
            </Link>
          ) : (
            <a key={i.label} href="#" className={cls}>
              {inner}
            </a>
          );
        })}
      </div>
    </PageShell>
  );
}
