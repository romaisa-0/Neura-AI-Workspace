const categories = [
  { value: "all", label: "All memories" },
  { value: "preference", label: "Preferences" },
  { value: "goal", label: "Goals" },
  { value: "project", label: "Projects" },
  { value: "fact", label: "Facts" },
  { value: "other", label: "Other" },
];

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function MemoryFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  pinnedOnly,
  onPinnedChange,
  visibleCount,
  totalCount,
}) {
  return (
    <section className="rounded-[28px] border border-white/70 bg-white/75 p-4 shadow-[0_24px_80px_-35px_rgba(79,70,229,0.35)] backdrop-blur-2xl">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="relative flex-1">
          <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
            <SearchIcon />
          </div>

          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search your cognitive memory..."
            className="h-12 w-full rounded-2xl border border-slate-200/80 bg-slate-50/80 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100"
          />
        </div>

        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="h-12 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100"
        >
          {categories.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => onPinnedChange(!pinnedOnly)}
          className={`flex h-12 items-center justify-center gap-2 rounded-2xl border px-5 text-sm font-semibold transition ${
            pinnedOnly
              ? "border-violet-200 bg-violet-600 text-white shadow-lg shadow-violet-200"
              : "border-slate-200 bg-slate-50 text-slate-600 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
          }`}
        >
          <span>{pinnedOnly ? "★" : "☆"}</span>
          Pinned only
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-slate-500">
        <p>
          Showing{" "}
          <span className="font-semibold text-slate-800">{visibleCount}</span> of{" "}
          <span className="font-semibold text-slate-800">{totalCount}</span>{" "}
          memories
        </p>

        <p className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
          Cognitive memory is live
        </p>
      </div>
    </section>
  );
}