import { CrmShell } from "@/components/crm/shell";

const leads = [
  {
    name: "Jessica Martinez",
    phone: "(813) 555-0112",
    source: "Referral",
    eventDate: "May 03, 2026",
    status: "New Lead",
  },
  {
    name: "Anthony Perez",
    phone: "(813) 555-0198",
    source: "Instagram",
    eventDate: "May 18, 2026",
    status: "Quote Needed",
  },
];

export default function LeadsPage() {
  return (
    <CrmShell
      title="Leads"
      subtitle="Manual lead intake for referrals, calls, Instagram, and direct inquiries."
    >
      <div className="glass rounded-[30px] p-5 md:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Lead List</h3>
          <button className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 sm:w-auto sm:px-4 sm:py-2">
            Add Lead
          </button>
        </div>

        <div className="mt-5 overflow-x-auto md:mt-6">
          <table className="min-w-[700px] text-left text-sm">
            <thead className="text-slate-500">
              <tr className="border-b border-slate-200/70">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium">Source</th>
                <th className="px-4 py-3 font-medium">Event Date</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.name} className="border-b border-slate-100 text-slate-800">
                  <td className="px-4 py-4 font-medium text-slate-900">{lead.name}</td>
                  <td className="px-4 py-4">{lead.phone}</td>
                  <td className="px-4 py-4">{lead.source}</td>
                  <td className="px-4 py-4">{lead.eventDate}</td>
                  <td className="px-4 py-4">{lead.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </CrmShell>
  );
}
