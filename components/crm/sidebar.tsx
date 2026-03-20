"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Sparkles,
  CalendarDays,
  FileText,
  CreditCard,
  ScrollText,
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

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="glass-strong hidden w-72 shrink-0 border-r border-white/50 xl:sticky xl:top-0 xl:my-3 xl:ml-3 xl:flex xl:h-[calc(100vh-24px)] xl:flex-col xl:rounded-[28px]">
      <div className="border-b border-slate-200/60 px-6 py-6">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-slate-500">
          TechCorner
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          CRM
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Simple booking workflow for event businesses.
        </p>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-white/85 text-slate-950 shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
                  : "text-slate-700 hover:bg-white/65 hover:text-slate-950"
              }`}
            >
              <span
                className={`rounded-xl p-2 transition ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "bg-white/65 text-slate-700 group-hover:bg-white group-hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-200/60 p-4">
        <div className="glass rounded-3xl p-4">
          <p className="text-sm font-semibold text-slate-900">TechCorner CRM</p>
          <p className="mt-1 text-xs leading-5 text-slate-600">
            Lead → Quote → Payment → Contract → Calendar
          </p>
        </div>
      </div>
    </aside>
  );
}
