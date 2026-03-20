import { CrmShell } from "@/components/crm/shell";

export default function PaymentsPage() {
  return (
    <CrmShell
      title="Payments"
      subtitle="Manual Zelle deposits and balances will be tracked here."
    >
      <div className="glass rounded-[32px] p-10 text-center">
        <h3 className="text-lg font-semibold text-slate-900">Payments Module</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Deposits, full payments, and remaining balances will be tracked here.
        </p>
      </div>
    </CrmShell>
  );
}
