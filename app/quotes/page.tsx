import { CrmShell } from "@/components/crm/shell";

export default function QuotesPage() {
  return (
    <CrmShell
      title="Quotes"
      subtitle="This section will hold quote drafts, sent quotes, and accepted quotes."
    >
      <div className="glass rounded-[32px] p-10 text-center">
        <h3 className="text-lg font-semibold text-slate-900">Quotes Module</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Quote drafts, sent quotes, and accepted quotes will appear here.
        </p>
      </div>
    </CrmShell>
  );
}
