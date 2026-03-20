import { CrmShell } from "@/components/crm/shell";

const services = [
  "Mirror Booth",
  "360° Photobooth",
  "Dancing on Clouds",
  "Spotlight",
  "Sparks Machine",
  "DJ & MC Services",
  "Exotic Car Rental",
];

export default function ServicesPage() {
  return (
    <CrmShell
      title="Services"
      subtitle="This will become the service catalog used when building quotes and bookings."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <div key={service} className="glass rounded-[28px] p-5">
            <h3 className="text-base font-semibold text-slate-900">{service}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Placeholder card for service details and future pricing.
            </p>
          </div>
        ))}
      </div>
    </CrmShell>
  );
}
