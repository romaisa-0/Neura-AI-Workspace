import {
  Bell,
  ChevronDown,
  Mic,
  Search,
} from "lucide-react";

export default function TopBar() {
  return (
    <header className="flex h-[72px] items-center justify-between gap-6 border-b border-slate-200 bg-white px-7">
      {/* Page identity */}
      <div className="min-w-[210px]">
        <div className="flex items-center gap-2">
          <h1 className="text-base font-semibold text-slate-900">
            Neura Workspace
          </h1>

          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </div>

        <p className="mt-0.5 text-xs text-slate-500">
          Memory and agents are ready
        </p>
      </div>

      {/* Global search */}
      <div className="hidden max-w-xl flex-1 lg:block">
        <button
          type="button"
          className="flex h-10 w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 text-left transition hover:border-slate-300 hover:bg-white"
        >
          <Search size={16} className="shrink-0 text-slate-400" />

          <span className="flex-1 truncate text-sm text-slate-400">
            Search projects, memories and conversations
          </span>

          <span className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-medium text-slate-400">
            Ctrl K
          </span>
        </button>
      </div>

      {/* Actions */}
      <div className="flex min-w-fit items-center gap-3">
        <button
          type="button"
          className="hidden h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 sm:flex"
        >
          <Mic size={16} />
          Voice
        </button>

        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"
          aria-label="Notifications"
        >
          <Bell size={17} />

          <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-indigo-500" />
        </button>

        <button
          type="button"
          className="flex h-11 items-center gap-3 rounded-xl border border-transparent px-2 transition hover:border-slate-200 hover:bg-slate-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
            R
          </div>

          <div className="hidden text-left md:block">
            <p className="text-sm font-medium leading-4 text-slate-800">
              Romaisa Nisar
            </p>

            <p className="mt-1 text-[11px] leading-3 text-slate-400">
              Personal workspace
            </p>
          </div>

          <ChevronDown
            size={14}
            className="hidden text-slate-400 md:block"
          />
        </button>
      </div>
    </header>
  );
}