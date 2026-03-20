import { CrmShell } from "@/components/crm/shell";

export default function ContractsPage() {
  return (
    <CrmShell
      title="Contracts"
      subtitle="Contracts sent, signed, and stored will live here."
    >
      <div className="glass rounded-[32px] p-10 text-center">
        <h3 className="text-lg font-semibold text-slate-900">Contracts Module</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Sent contracts, signed agreements, and stored files will appear here.
        </p>
      </div>
    </CrmShell>
  );
}
