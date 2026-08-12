const categoryStyles = {
  preference: {
    label: "Preference",
    icon: "✦",
    gradient: "from-violet-500 to-indigo-600",
    badge: "bg-violet-50 text-violet-700 ring-violet-200",
  },
  goal: {
    label: "Goal",
    icon: "◎",
    gradient: "from-fuchsia-500 to-violet-600",
    badge: "bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-200",
  },
  project: {
    label: "Project",
    icon: "⌘",
    gradient: "from-cyan-500 to-blue-600",
    badge: "bg-cyan-50 text-cyan-700 ring-cyan-200",
  },
  fact: {
    label: "Fact",
    icon: "◇",
    gradient: "from-emerald-500 to-teal-600",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  other: {
    label: "Other",
    icon: "○",
    gradient: "from-slate-500 to-slate-700",
    badge: "bg-slate-100 text-slate-700 ring-slate-200",
  },
};

function formatDate(dateValue) {
  if (!dateValue) return "Unknown date";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateValue));
}

function formatSource(source = "") {
  return source
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13M10 11v5m4-5v5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MemoryCard({
  memory,
  onDelete,
  isDeleting = false,
}) {
  const style = categoryStyles[memory.category] || categoryStyles.other;
  const importance = Math.round((memory.importance || 0) * 100);

  return (
    <article className="group relative overflow-hidden rounded-[28px] border border-white/80 bg-white/80 p-5 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.45)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_30px_80px_-35px_rgba(109,40,217,0.38)]">
      <div
        className={`absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${style.gradient} opacity-[0.08] blur-2xl transition duration-500 group-hover:scale-125 group-hover:opacity-[0.14]`}
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${style.gradient} text-lg font-semibold text-white shadow-lg`}
            >
              {style.icon}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ring-1 ring-inset ${style.badge}`}
                >
                  {style.label}
                </span>

                {memory.is_pinned && (
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-amber-700 ring-1 ring-inset ring-amber-200">
                    ★ Pinned
                  </span>
                )}
              </div>

              <p className="mt-2 text-xs text-slate-400">
                {formatDate(memory.created_at)}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-right">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
              Importance
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-800">
              {importance}%
            </p>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-base font-semibold leading-7 text-slate-900">
            {memory.summary || memory.content}
          </h3>

          {memory.summary && memory.summary !== memory.content && (
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
              {memory.content}
            </p>
          )}
        </div>

        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${style.gradient} transition-all duration-700`}
            style={{ width: `${importance}%` }}
          />
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
              Source
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-600">
              {formatSource(memory.source) || "Unknown"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onDelete(memory)}
            disabled={isDeleting}
            className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <TrashIcon />
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </article>
  );
}