import { CrmShell } from "@/components/crm/shell";

const events = [
  { date: "Apr 12", title: "Lopez Wedding", detail: "DJ + Sparks + Clouds" },
  { date: "Apr 19", title: "Ramirez Birthday", detail: "Mirror Booth" },
  { date: "Apr 27", title: "Cruz Corporate Event", detail: "360 Booth + Spotlight" },
];

export default function CalendarPage() {
  return (
    <CrmShell
      title="Calendar"
      subtitle="Upcoming events will live here once bookings are confirmed."
    >
      <div className="glass rounded-[32px] p-6">
        <h3 className="text-lg font-semibold text-slate-900">Upcoming Events</h3>
        <div className="mt-6 space-y-4">
          {events.map((event) => (
            <div
              key={`${event.date}-${event.title}`}
              className="rounded-[24px] border border-white/70 bg-white/40 p-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-slate-900">{event.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{event.detail}</p>
                </div>
                <div className="text-sm font-medium text-slate-700">{event.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </CrmShell>
  );
}
