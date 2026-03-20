import { CrmShell } from "@/components/crm/shell";

const statCards = [
  { label: "New Leads", value: "12" },
  { label: "Quotes Pending", value: "5" },
  { label: "Payments Waiting", value: "3" },
  { label: "Upcoming Events", value: "8" },
];

const upcomingBookings = [
  {
    client: "Maria Lopez",
    service: "DJ + Sparks + Clouds",
    date: "Apr 12, 2026",
    balance: "$1,200 due",
  },
  {
    client: "Carlos Ramirez",
    service: "Mirror Booth",
    date: "Apr 19, 2026",
    balance: "$400 due",
  },
  {
    client: "Samantha Cruz",
    service: "360 Booth + Spotlight",
    date: "Apr 27, 2026",
    balance: "Paid in full",
  },
];

export default function DashboardPage() {
  return (
    <CrmShell
      title="Dashboard"
      subtitle="A soft, minimal control center for leads, quotes, payments, and scheduled events."
    >
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="glass soft-ring rounded-[26px] p-5">
            <p className="text-sm font-medium text-slate-500">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
              {card.value}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-6 grid gap-6 xl:mt-8 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="glass rounded-[30px] p-5 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Upcoming Bookings
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Events and balances that need attention.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4 md:mt-6">
            {upcomingBookings.map((booking) => (
              <div
                key={`${booking.client}-${booking.date}`}
                className="rounded-[22px] border border-white/70 bg-white/40 p-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)] backdrop-blur-xl"
              >
                <div className="flex flex-col gap-3">
                  <div>
                    <p className="text-base font-semibold text-slate-900">
                      {booking.client}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {booking.service}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 text-sm">
                    <p className="text-slate-600">{booking.date}</p>
                    <p className="font-medium text-slate-800">{booking.balance}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-[30px] p-5 md:p-6">
          <h3 className="text-lg font-semibold text-slate-900">Today’s Focus</h3>
          <div className="mt-5 space-y-3 md:mt-6">
            {[
              "Follow up on 3 pending quotes",
              "Confirm deposit from Lopez wedding",
              "Send contract for Ramirez event",
              "Review next weekend schedule",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[20px] border border-white/70 bg-white/40 p-4 text-sm text-slate-700 shadow-[0_8px_24px_rgba(15,23,42,0.05)] backdrop-blur-xl"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </CrmShell>
  );
}
