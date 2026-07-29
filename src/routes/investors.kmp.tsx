import { PageShell } from "@/components/site/PageShell";

const rows = [
  {
    sr: 1,
    name: "Mr. Vikash Kabra",
    designation: "Chief Financial Officer (CFO)",
    phone: "(022) 4518 4399",
    email: "vikash.kabra@praxisretail.in",
  },
  {
    sr: 2,
    name: "Ms. Charu Srivastava",
    designation: "Company Secretary",
    phone: "(022) 4518 4399",
    email: "charu.srivastava@praxisretail.in",
  },
];

export function Page() {
  return (
    <PageShell
      eyebrow="Investors · Governance"
      title="Contact Details of Key Managerial Personnel"
      intro={
        <p>
          Contact details of the Key Managerial Personnel authorised for the purpose of determining
          materiality of an event or information and making disclosures to the Stock Exchange(s)
          under Regulation 30(5) of the SEBI (Listing Obligations and Disclosure Requirements)
          Regulations, 2015 is as under:
        </p>
      }
    >
      <div className="overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream-deep text-brown-deep">
            <tr>
              <th className="px-5 py-3 font-semibold">Sr. No.</th>
              <th className="px-5 py-3 font-semibold">Name</th>
              <th className="px-5 py-3 font-semibold">Designation</th>
              <th className="px-5 py-3 font-semibold">Contact No.</th>
              <th className="px-5 py-3 font-semibold">Email ID</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.sr} className="border-t border-cream-deep">
                <td className="px-5 py-3 text-foreground/80">{r.sr}</td>
                <td className="px-5 py-3 font-medium text-brown-deep">{r.name}</td>
                <td className="px-5 py-3 text-foreground/80">{r.designation}</td>
                <td className="px-5 py-3 text-foreground/80">{r.phone}</td>
                <td className="px-5 py-3 text-primary">{r.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
