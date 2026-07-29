import { PageShell } from "@/components/site/PageShell";

type Row = { name: string; position: string; category: string };
const audit: Row[] = [
  { name: "Mr. Ravi Venkatraman", position: "Chairperson", category: "Independent Director" },
  { name: "Ms. Anou Singhvi", position: "Member", category: "Independent Director" },
  {
    name: "Ms. Lynette Monteiro",
    position: "Member",
    category: "Non-Executive, Non-Independent Director",
  },
];
const nrc: Row[] = [
  { name: "Ms. Anou Singhvi", position: "Chairperson", category: "Independent Director" },
  { name: "Mr. Ravi Venkatraman", position: "Member", category: "Independent Director" },
  {
    name: "Ms. Lynette Monteiro",
    position: "Member",
    category: "Non-Executive, Non-Independent Director",
  },
];
const src: Row[] = [
  {
    name: "Ms. Lynette Monteiro",
    position: "Chairperson",
    category: "Non-Executive, Non-Independent Director",
  },
  { name: "Ms. Anou Singhvi", position: "Member", category: "Independent Director" },
  { name: "Mr. Shashwat Nigam", position: "Member", category: "CEO & Whole-time Director" },
];

function Table({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-semibold text-brown-deep md:text-3xl">{title}</h2>
      <div className="mt-4 overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream-deep text-brown-deep">
            <tr>
              <th className="px-5 py-3 font-semibold">Name of the Member</th>
              <th className="px-5 py-3 font-semibold">Position Held</th>
              <th className="px-5 py-3 font-semibold">Category</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-t border-cream-deep">
                <td className="px-5 py-3 font-medium text-brown-deep">{r.name}</td>
                <td className="px-5 py-3 text-foreground/80">{r.position}</td>
                <td className="px-5 py-3 text-foreground/80">{r.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function CommitteesPage() {
  return (
    <PageShell
      eyebrow="Investors · Governance"
      title="Corporate Governance"
      intro={
        <p className="italic">
          “We strive to ensure corporate governance and build a long standing relationship with our
          stakeholders, and in this pursuit always adhere to our values and culture.”
        </p>
      }
    >
      <h2 className="font-display text-3xl font-semibold text-brown-deep md:text-4xl">
        Board Committees
      </h2>
      <Table title="Audit Committee" rows={audit} />
      <Table title="Nomination and Remuneration Committee" rows={nrc} />
      <Table title="Stakeholders Relationship Committee" rows={src} />
    </PageShell>
  );
}
