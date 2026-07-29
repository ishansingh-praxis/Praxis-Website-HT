import { useState } from "react";
import { z } from "zod";
import { Upload } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import heroImg from "@/assets/decor-1.jpg";

const fields: { name: string; label: string; type?: string; full?: boolean }[] = [
  { name: "supplier", label: "Name of Supplier" },
  { name: "owner", label: "Owner's Name" },
  { name: "address", label: "Address", full: true },
  { name: "office", label: "Office" },
  { name: "mobile", label: "Mobile" },
  { name: "state", label: "State" },
  { name: "tel", label: "Tel" },
  { name: "city", label: "City" },
  { name: "pincode", label: "Pincode" },
  { name: "email", label: "Email", type: "email" },
  { name: "contactName", label: "Contact Person (Name)" },
  { name: "contactMobile", label: "Mobile No." },
  { name: "designation", label: "Designation" },
  { name: "year", label: "Year of Establishment" },
  { name: "tin", label: "TIN" },
  { name: "gstin", label: "GSTIN" },
  { name: "website", label: "Website" },
  { name: "products", label: "Products", full: true },
];

const schema = z.object({
  supplier: z.string().trim().min(1, "Supplier name required").max(150),
  email: z.string().trim().email("Invalid email").max(255),
});

export function PartnersPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [companyType, setCompanyType] = useState("");
  const [industry, setIndustry] = useState("");
  const [vendorType, setVendorType] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) return toast.error(r.error.issues[0].message);
    if (!companyType || !industry || !vendorType)
      return toast.error("Please select company, industry and vendor type.");
    toast.success("Thank you! Your vendor enquiry has been received.");
    setForm({});
    setCompanyType("");
    setIndustry("");
    setVendorType("");
    setFile(null);
  }

  return (
    <PageShell
      eyebrow="Suppliers"
      title="Partners"
      heroImage={heroImg}
      intro={
        <p>
          Our suppliers are integral part of our business and our journey. They share our vision and
          values to create best in class products, made available when customers want them and
          distributed in quality time and conditions at the lowest cost. Our suppliers are industry
          experts and partner us to create great quality home products through a continuous process
          of knowledge sharing and value engineering.
        </p>
      }
    >
      <h2 className="font-display text-2xl font-semibold text-brown-deep md:text-3xl">
        Write to us
      </h2>
      <form
        onSubmit={handleSubmit}
        className="mt-6 grid gap-4 rounded-2xl border border-cream-deep bg-card p-6 shadow-soft md:grid-cols-2 md:p-8"
      >
        {fields.map((f) => (
          <div key={f.name} className={f.full ? "md:col-span-2" : ""}>
            <label className="text-xs font-semibold uppercase tracking-wider text-brown">
              {f.label}
            </label>
            <Input
              className="mt-1.5"
              type={f.type ?? "text"}
              value={form[f.name] ?? ""}
              onChange={set(f.name)}
              maxLength={300}
            />
          </div>
        ))}

        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-brown">
            Type of Company
          </label>
          <Select value={companyType} onValueChange={setCompanyType}>
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="proprietorship">Proprietorship</SelectItem>
              <SelectItem value="partnership">Partnership</SelectItem>
              <SelectItem value="private">Private Ltd.</SelectItem>
              <SelectItem value="public">Public Ltd.</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-brown">
            Type of Industry
          </label>
          <Select value={industry} onValueChange={setIndustry}>
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="small">Small Scale</SelectItem>
              <SelectItem value="large">Large Scale</SelectItem>
              <SelectItem value="government">Government</SelectItem>
              <SelectItem value="contractor">Contractor</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-brown">
            Vendor Type
          </label>
          <Select value={vendorType} onValueChange={setVendorType}>
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="manufacturer">Manufacturer</SelectItem>
              <SelectItem value="distributor">Distributor</SelectItem>
              <SelectItem value="contractor">Contractor</SelectItem>
              <SelectItem value="accessories">Accessories</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-brown">
            Upload File
          </label>
          <label className="mt-1.5 flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-cream-deep bg-cream-deep/30 px-3 text-sm text-warm-gray hover:border-primary/40 hover:text-primary">
            <Upload className="h-4 w-4" />
            <span>{file ? file.name : "Choose file"}</span>
            <input
              type="file"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
        </div>

        <div className="md:col-span-2">
          <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Submit / Write to us
          </Button>
        </div>
      </form>
    </PageShell>
  );
}
