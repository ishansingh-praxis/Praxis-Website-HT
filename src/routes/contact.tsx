import { useState } from "react";
import { z } from "zod";
import { Phone, Building2 } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import heroImg from "@/assets/dining-1.jpg";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  query: z.string().trim().min(1, "Please share your query").max(1000),
});

export function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", query: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) return toast.error(r.error.issues[0].message);
    toast.success("Thank you! Our team will get back to you shortly.");
    setForm({ name: "", phone: "", query: "" });
  }

  return (
    <PageShell
      eyebrow="Get in Touch"
      title="Contact Us"
      heroImage={heroImg}
      intro={
        <p>
          In case of any queries or information, just reach out to us. We are happy to hear from
          you.
        </p>
      }
    >
      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-cream-deep bg-card p-7 shadow-soft">
          <div className="flex items-center gap-2 text-primary">
            <Building2 className="h-5 w-5" />
            <p className="text-xs font-semibold uppercase tracking-wider">
              Registered &amp; Corporate Office
            </p>
          </div>
          <p className="mt-3 font-display text-xl font-semibold text-brown-deep">
            Praxis Home Retail Limited
          </p>
          <address className="mt-2 not-italic text-sm leading-relaxed text-foreground/85">
            2nd Floor, Knowledge House, Shyam Nagar,
            <br />
            Off Jogeshwari-Vikhroli Link Road, Near Talav,
            <br />
            Jogeshwari-East, Mumbai-400060, Maharashtra, India
          </address>
          <p className="mt-4 text-xs uppercase tracking-wider text-warm-gray">
            CIN: L52100MH2011PLC212866
          </p>
          <div className="mt-5 border-t border-cream-deep pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Connect with us
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-foreground/85">
              <Phone className="h-4 w-4 text-primary" /> 080 6925 2525
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-cream-deep bg-card p-7 shadow-soft"
        >
          <h2 className="font-display text-2xl font-semibold text-brown-deep">Enquiry Form</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-brown">
                Name
              </label>
              <Input
                className="mt-1.5"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={100}
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-brown">
                Phone Number
              </label>
              <Input
                className="mt-1.5"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                maxLength={20}
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-brown">
                Query
              </label>
              <Textarea
                className="mt-1.5 min-h-32"
                value={form.query}
                onChange={(e) => setForm({ ...form, query: e.target.value })}
                maxLength={1000}
              />
            </div>
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Submit
            </Button>
          </div>
        </form>
      </div>
    </PageShell>
  );
}
