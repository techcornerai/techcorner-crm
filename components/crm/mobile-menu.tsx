"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Sparkles,
  CalendarDays,
  FileText,
  CreditCard,
  ScrollText,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/bookings", label: "Bookings", icon: Briefcase },
  { href: "/services", label: "Services", icon: Sparkles },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/quotes", label: "Quotes", icon: FileText },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/contracts", label: "Contracts", icon: ScrollText },
];

export function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/75 text-slate-900 shadow-[0_8px_24px_rgba(15,23,42,0.06)] backdrop-blur md:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close menu overlay"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px]"
          />

          <div className="absolute left-0 top-0 h-full w-[84%] max-w-[320px] border-r border-white/60 bg-white/78 p-4 shadow-[0_24px_60px_rgba(15,23,42,0.18)] backdrop-blur-2xl">
            <div className="flex items-start justify-between rounded-[28px] border border-white/70 bg-white/70 p-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-slate-500">
                  TechCorner
                </p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900">
                  CRM
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Event workflow on the go.
                </p>
              </div>

              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/70 bg-white/80 text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-4 space-y-2">
              {navItems.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href;

                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-[22px] px-4 py-3.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-slate-900 text-white shadow-[0_10px_24px_rgba(15,23,42,0.14)]"
                        : "bg-white/60 text-slate-800 hover:bg-white"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-white/80 text-slate-800"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 rounded-[24px] border border-white/70 bg-white/65 p-4">
              <p className="text-sm font-semibold text-slate-900">TechCorner CRM</p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Lead → Quote → Payment → Contract → Calendar
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
