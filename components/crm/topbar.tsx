import { MobileMenu } from "./mobile-menu";

export function Topbar() {
  return (
    <header className="sticky top-0 z-20 px-4 pt-4 md:px-6">
      <div className="glass-strong mx-auto mt-2 flex max-w-7xl items-center justify-between gap-3 rounded-[28px] px-4 py-4 md:px-5">
        <div className="flex items-center gap-3">
          <MobileMenu />

          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500 md:text-xs">
              TechCorner CRM
            </p>
            <h2 className="mt-1 text-base font-semibold text-slate-900 md:text-lg">
              Minimal Event Operations
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="rounded-2xl bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:bg-slate-800 md:px-4 md:py-2">
            New Booking
          </button>
        </div>
      </div>
    </header>
  );
}
