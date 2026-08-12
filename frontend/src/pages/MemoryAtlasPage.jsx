import { useCallback, useEffect, useMemo, useState } from "react";

import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import MemoryCard from "../components/memory/MemoryCard";
import MemoryFilters from "../components/memory/MemoryFilters";
import {
  deleteMemory,
  getMemories,
} from "../services/memoryApi";

function BrainIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path
        d="M9.5 4.5A3.5 3.5 0 0 0 6 8v.25A3.75 3.75 0 0 0 5.5 15 3.5 3.5 0 0 0 9 19.5c1.2 0 2.26-.6 2.9-1.52M14.5 4.5A3.5 3.5 0 0 1 18 8v.25a3.75 3.75 0 0 1 .5 6.75 3.5 3.5 0 0 1-3.5 4.5c-1.2 0-2.26-.6-2.9-1.52M12 4v16M8.5 9.5c.8.1 1.5.5 2 1.2m5-1.2c-.8.1-1.5.5-2 1.2M8.5 15c.8-.1 1.5-.5 2-1.2m5 1.2c-.8-.1-1.5-.5-2-1.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MemorySkeleton() {
  return (
    <div className="animate-pulse rounded-[28px] border border-white/80 bg-white/75 p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-slate-200" />
          <div>
            <div className="h-4 w-24 rounded-full bg-slate-200" />
            <div className="mt-2 h-3 w-16 rounded-full bg-slate-100" />
          </div>
        </div>
        <div className="h-12 w-20 rounded-2xl bg-slate-100" />
      </div>

      <div className="mt-6 h-5 w-4/5 rounded-full bg-slate-200" />
      <div className="mt-3 h-4 w-full rounded-full bg-slate-100" />
      <div className="mt-2 h-4 w-2/3 rounded-full bg-slate-100" />
      <div className="mt-6 h-1.5 w-full rounded-full bg-slate-100" />
    </div>
  );
}

export default function MemoryAtlasPage() {
  const [memories, setMemories] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [pinnedOnly, setPinnedOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");

  const loadMemories = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMemories({
        limit: 100,
        offset: 0,
      });

      setMemories(response.memories || []);
      setTotal(response.total || 0);
    } catch (requestError) {
      setError(
        requestError.message ||
          "Neura could not load your memories.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMemories();
  }, [loadMemories]);

  const filteredMemories = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return memories.filter((memory) => {
      const matchesSearch =
        !normalizedSearch ||
        memory.content?.toLowerCase().includes(normalizedSearch) ||
        memory.summary?.toLowerCase().includes(normalizedSearch) ||
        memory.source?.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        category === "all" || memory.category === category;

      const matchesPinned =
        !pinnedOnly || memory.is_pinned === true;

      return matchesSearch && matchesCategory && matchesPinned;
    });
  }, [memories, search, category, pinnedOnly]);

  const pinnedCount = useMemo(
    () => memories.filter((memory) => memory.is_pinned).length,
    [memories],
  );

  const averageImportance = useMemo(() => {
    if (!memories.length) return 0;

    const totalImportance = memories.reduce(
      (sum, memory) => sum + Number(memory.importance || 0),
      0,
    );

    return Math.round(
      (totalImportance / memories.length) * 100,
    );
  }, [memories]);

  async function handleDelete(memory) {
    const confirmed = window.confirm(
      `Delete this memory?\n\n"${memory.summary || memory.content}"`,
    );

    if (!confirmed) return;

    try {
      setDeletingId(memory.id);
      setError("");

      await deleteMemory(memory.id);

      setMemories((currentMemories) =>
        currentMemories.filter(
          (currentMemory) => currentMemory.id !== memory.id,
        ),
      );

      setTotal((currentTotal) =>
        Math.max(0, currentTotal - 1),
      );
    } catch (requestError) {
      setError(
        requestError.message || "Could not delete this memory.",
      );
    } finally {
      setDeletingId("");
    }
  }

  return (
    <WorkspaceLayout showMemoryPulse={false}>
      <main className="relative min-h-full overflow-hidden bg-slate-50 px-5 py-7 sm:px-8 lg:px-10">
        <div className="pointer-events-none absolute -left-36 -top-36 h-96 w-96 rounded-full bg-violet-300/25 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-cyan-200/25 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px]">
          <section className="relative overflow-hidden rounded-[34px] border border-white/80 bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 px-6 py-7 text-white shadow-[0_35px_100px_-45px_rgba(67,56,202,0.8)] sm:px-8 sm:py-9">
            <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" />
            <div className="absolute bottom-0 left-1/3 h-44 w-44 rounded-full bg-cyan-400/15 blur-3xl" />

            <div className="relative flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100 backdrop-blur-xl">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
                  Cognitive memory system active
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-violet-100 backdrop-blur-xl">
                    <BrainIcon />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-300">
                      Neura Intelligence
                    </p>
                    <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                      Memory Atlas
                    </h1>
                  </div>
                </div>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                  Explore the preferences, goals, projects and facts
                  that shape Neura&apos;s understanding of you.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="min-w-24 rounded-2xl border border-white/10 bg-white/[0.08] p-4 backdrop-blur-xl">
                  <p className="text-2xl font-bold">{total}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">
                    Memories
                  </p>
                </div>

                <div className="min-w-24 rounded-2xl border border-white/10 bg-white/[0.08] p-4 backdrop-blur-xl">
                  <p className="text-2xl font-bold">{pinnedCount}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">
                    Pinned
                  </p>
                </div>

                <div className="min-w-24 rounded-2xl border border-white/10 bg-white/[0.08] p-4 backdrop-blur-xl">
                  <p className="text-2xl font-bold">
                    {averageImportance}%
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">
                    Relevance
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-6">
            <MemoryFilters
              search={search}
              onSearchChange={setSearch}
              category={category}
              onCategoryChange={setCategory}
              pinnedOnly={pinnedOnly}
              onPinnedChange={setPinnedOnly}
              visibleCount={filteredMemories.length}
              totalCount={total}
            />
          </div>

          {error && (
            <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
              <p>{error}</p>

              <button
                type="button"
                onClick={loadMemories}
                className="shrink-0 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white"
              >
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <section className="mt-6 grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <MemorySkeleton key={index} />
              ))}
            </section>
          ) : filteredMemories.length > 0 ? (
            <section className="mt-6 grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
              {filteredMemories.map((memory) => (
                <MemoryCard
                  key={memory.id}
                  memory={memory}
                  onDelete={handleDelete}
                  isDeleting={deletingId === memory.id}
                />
              ))}
            </section>
          ) : (
            <section className="mt-6 flex min-h-[360px] items-center justify-center rounded-[30px] border border-dashed border-slate-300 bg-white/70 px-6 text-center backdrop-blur-xl">
              <div>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-violet-100 text-violet-700">
                  <BrainIcon />
                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-900">
                  No matching memories
                </h2>

                <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                  Change your search or filters to explore another
                  part of Neura&apos;s memory.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setCategory("all");
                    setPinnedOnly(false);
                  }}
                  className="mt-5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  Clear filters
                </button>
              </div>
            </section>
          )}
        </div>
      </main>
    </WorkspaceLayout>
  );
}