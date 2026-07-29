import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const COUNTRIES = [
  "Australia",
  "Bahrain",
  "Belgium",
  "Bermuda",
  "Canada",
  "Cayman Islands",
  "China",
  "Dubai International Financial Centre",
  "European Economic Area and the United Kingdom",
  "Hong Kong",
  "India",
  "Indonesia",
  "Ireland",
  "Japan",
  "Kenya",
  "Kuwait",
  "Luxembourg",
  "Malaysia",
  "Mauritius",
  "New Zealand",
  "Norway",
  "Oman",
  "Qatar",
  "Saudi Arabia",
  "Singapore",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "Sweden",
  "Switzerland",
  "Taiwan",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Others",
];

const paragraphs = [
  `The following disclaimer applies to the Rights Issue documents of Praxis Home Retail Limited (the "Company", and such Rights Issue documents, the "Documents" and each, a "Documents") hosted on this website in connection with the Company's issue of Equity Shares on a rights basis (the "Issue" and the "Rights Equity Shares", respectively). The Documents have been made available on this website in electronic form solely to comply with the provisions of the Securities and Exchange Board of India (Issue of Capital and Disclosure Requirements) Regulations, 2018, as amended. You are advised to read this disclaimer carefully before reading, accessing or making any other use of the Documents. By accessing the Documents, you agree to follow the following terms and conditions, including any modifications to them from time to time.`,
  `References to the Company herein include its affiliates and associates, which are consolidated in its accounts.`,
  `The contents of the Documents are for your information only. No part of the contents herein shall be copied or duplicated in any form by any means or redistributed. Neither the Company, nor any of its representatives or agents are soliciting any action based on any of the information contained on this website, including the Documents, and such information should not be construed as an offer, or invitation or offer to sell or the solicitation of any offer to buy or subscribe for or purchase any security. Neither the Company, nor any of its representatives or agents represents that the contents of the Documents are accurate or complete. The information contained in the Documents may not be updated since its original publication date and may not reflect the latest updates.`,
  `The information on this website and the Rights Issue Documents are not intended for distribution to, or use by, any person or entity in any jurisdiction or country where (a) distribution or use of such information would be contrary to law or regulation; or (b) the Company or any of its affiliates would by virtue of such distribution become subject to new or additional registration requirements. Residents of countries where the distribution of the information on this website and the Documents is not permitted are not authorized to download the Documents. In addition, the information in this portion of our website, including the documents, is not for publication or distribution, directly or indirectly, in or into the United States (as defined below) and is not intended to be viewed by any person in the United States. By downloading the Documents, you shall be deemed to represent and warrant that you are not in the United States or in a jurisdiction where the distribution of the Rights Issue documents is not permitted. If you download the Documents, you agree not to forward, deliver or distribute it, in whole or in part, to any other person.`,
  `The Rights Entitlements and the Rights Equity Shares have not been and will not be registered under the United Securities Act, 1933, as amended ("Securities Act"), or any U.S. state securities laws and may not be offered, sold, resold or otherwise transferred within the United States of America or the territories or possessions thereof ("United States" or "U.S.") or to, or for the account or benefit of, "U.S. persons" (as defined in Regulation S under the Securities Act ("Regulation S"), except in a transaction exempt from the registration requirements of the Securities Act. The Rights Entitlements and Rights Equity Shares referred to in the Letter of Offer are being offered in India and in jurisdictions where such offer and sale of the Rights Equity Shares and/ or Rights Entitlements are permitted under laws of such jurisdictions, but not in the United States. The offering to which the Letter of Offer, and Abridged Letter of Offer relates is not, and under no circumstances is to be construed as an offering of any securities or rights for sale in the United States or as a solicitation therein of an offer to buy any of the said securities or rights.`,
  `The Documents do not constitute, and may not be used in connection with, an offer or solicitation in any place where offers or solicitations are not permitted by law. If you have gained access to this website and the Documents contrary to any of the restrictions herein, you are not authorized and will not be able to purchase any of the securities described in the Documents.`,
  `Any potential investor should note that investment in the Rights Equity Shares involves a high degree of risk. For details, potential investors should refer to the Letter of Offer issued by the Company in connection with the Issue, including the section titled "Risk Factors".`,
  `Neither the Company, nor any of its representatives or agents accept any liability whatsoever, direct or indirect, that may arise from the use of the information contained on this website or the Documents. Nothing on this website or in the Documents constitutes a recommendation by the Company or its representatives or agents to subscribe to or buy or sell any securities.`,
  `The Company has taken all necessary steps to ensure that the contents of the Document as appearing on this website are identical to the Document filed with the relevant regulatory authorities in India. However, you are reminded that documents transmitted in electronic form may be altered or changed during the process of transmission and consequently neither the Company, nor any of its representatives or agents accept any liability or responsibility whatsoever in respect of alterations or changes which have taken place during the course of transmission of electronic data. None of the Company, its representatives or its agents will be responsible for any loss or damage that could result from interception and interpretation by any third parties of any information being made available to you through this website.`,
  `Neither the Company, nor any of its representatives or agents will be liable or have any responsibility of any kind for any loss or damage that you incur in the event of any failure or disruption of this website, or resulting from the act or omission of any other party involved in producing or hosting this website or the data contained therein available to you, or from any other cause relating to your access to, inability to access or use of the website or these materials.`,
  `IF YOU ARE NOT PERMITTED TO VIEW MATERIALS ON THIS WEBSITE OR ARE IN ANY DOUBT AS TO WHETHER YOU ARE PERMITTED TO VIEW THESE MATERIALS, PLEASE EXIT THIS WEBPAGE.`,
  `Please note that the Offer Documents used for subscription to the Issue in contravention of the above will be rejected with no recourse to the Company or its representatives or agents.`,
];

export function RightsIssueDisclaimer({ heading }: { heading: string }) {
  const [agreed, setAgreed] = useState(false);
  const [country, setCountry] = useState("");
  const [pin, setPin] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!agreed) return toast.error("Please agree to the disclaimer.");
    if (!country) return toast.error("Please select your country.");
    if (country !== "India")
      return toast.error("Access is restricted to residents of India from within India.");
    if (!/^\d{6}$/.test(pin)) return toast.error("Enter a valid 6-digit PIN code.");
    toast.success("Access granted. Offer Documents will be available shortly.");
  }

  return (
    <section className="rounded-2xl border border-cream-deep bg-card p-6 shadow-soft md:p-8">
      <h2 className="font-display text-2xl font-semibold text-brown-deep md:text-3xl">{heading}</h2>
      <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-primary">
        IMPORTANT: You must read and agree with the terms and conditions of the following disclaimer
        before continuing
      </p>
      <div className="mt-5 max-h-96 space-y-3 overflow-y-auto rounded-xl border border-cream-deep bg-cream-deep/40 p-5 text-sm leading-relaxed text-foreground/80">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
        <label className="flex items-start gap-3 text-sm text-foreground/85">
          <Checkbox checked={agreed} onCheckedChange={(v) => setAgreed(!!v)} />
          <span>
            I have read the Legal Disclaimer and am entitled to receive information contained in
            this web site.
          </span>
        </label>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-brown">
            Please select the country you are currently located in *
          </label>
          <Select value={country} onValueChange={setCountry}>
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {COUNTRIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="rounded-xl border border-cream-deep bg-cream-deep/40 p-4 text-sm text-foreground/80">
          <p>
            Due to legal restrictions, access to this website is only available to residents of
            India from within India. In order to access this website, you must provide the postcode
            for your primary residential address within India. By proceeding, you represent and
            warrant:
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>that you are a resident of India, accessing this website from within India; and</li>
            <li>
              that the postcode provided by you below for your primary residence in India is true
              and accurate.
            </li>
          </ol>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-brown">
            The postcode for my primary residence in India is
          </label>
          <Input
            className="mt-1.5"
            placeholder="e.g. 400060"
            maxLength={6}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
          />
        </div>
        <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
          Submit
        </Button>
      </form>
    </section>
  );
}
