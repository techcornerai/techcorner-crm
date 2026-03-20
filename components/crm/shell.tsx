import { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

type CrmShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function CrmShell({ title, subtitle, children }: CrmShellProps) {
  return (
    <div className="min-h-screen text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />

          <main className="flex-1 px-4 pb-10 pt-6 md:px-6 md:py-8">
            <div className="mx-auto max-w-7xl">
              <div className="mb-6 md:mb-8">
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                  {title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  {subtitle}
                </p>
              </div>

              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
