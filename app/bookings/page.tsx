import { CrmShell } from "@/components/crm/shell";

const bookings = [
  {
    client: "Maria Lopez",
    services: "DJ, Sparks, Clouds",
    eventDate: "Apr 12, 2026",
    paid: "$800",
    owed: "$1,200",
  },
  {
    client: "Carlos Ramirez",
    services: "Mirror Booth",
    eventDate: "Apr 19, 2026",
    paid: "$200",
    owed: "$400",
  },
];

export default function BookingsPage() {
  return (
    <CrmShell
      title="Bookings"
      subtitle="Each booking will hold the quote, services, payments, contract, and event details."
    >
      <div className="glass rounded-[30px] p-5 md:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Active Bookings</h3>
          <button className="w-full rounded-2xl bg-slate-900/90 px-4 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-slate-800 sm:w-auto sm:px-4 sm:py-2">
            New Booking
          </button>
        </div>

        <div className="mt-5 grid gap-4 md:mt-6">
          {bookings.map((booking) => (
            <div
              key={`${booking.client}-${booking.eventDate}`}
              className="rounded-[22px] border border-white/70 bg-white/40 p-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)] backdrop-blur-xl md:p-5"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <h4 className="text-base font-semibold text-slate-900">
                    {booking.client}
                  </h4>
                  <p className="mt-1 text-sm text-slate-600">{booking.services}</p>
                  <p className="mt-2 text-sm text-slate-500">{booking.eventDate}</p>
                </div>

                <div className="grid gap-1 text-sm">
                  <p className="text-slate-700">
                    Paid: <span className="font-medium text-slate-900">{booking.paid}</span>
                  </p>
                  <p className="text-slate-700">
                    Owed: <span className="font-medium text-slate-900">{booking.owed}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </CrmShell>
  );
}
