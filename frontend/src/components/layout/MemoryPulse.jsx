import {
  Brain,
  CheckCircle2,
  Database,
  Sparkles,
} from "lucide-react";

export default function MemoryPulse({
  memories = [],
  memorySaved = false,
}) {
  const retrievedCount = memories.length;

  const averageSimilarity =
    retrievedCount > 0
      ? Math.round(
          (memories.reduce(
            (total, memory) =>
              total + Number(memory.similarity || 0),
            0,
          ) /
            retrievedCount) *
            100,
        )
      : 0;

  return (
    <aside className="border-l border-slate-200 bg-white px-5 py-6">
      <div className="sticky top-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
            <Brain size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              Memory Pulse
            </h2>

            <p className="text-xs text-slate-500">
              Context used for this response
            </p>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between">
              <Database
                size={17}
                className="text-slate-500"
              />

              <span className="text-xl font-semibold text-slate-900">
                {retrievedCount}
              </span>
            </div>

            <p className="text-xs text-slate-500">
              Retrieved
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between">
              <Sparkles
                size={17}
                className="text-slate-500"
              />

              <span className="text-xl font-semibold text-slate-900">
                {averageSimilarity}%
              </span>
            </div>

            <p className="text-xs text-slate-500">
              Relevance
            </p>
          </div>
        </div>

        <div className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Retrieved this turn
            </h3>

            {retrievedCount > 0 && (
              <span className="rounded-full bg-violet-100 px-2.5 py-1 text-xs font-medium text-violet-700">
                {retrievedCount}
              </span>
            )}
          </div>

          {retrievedCount === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
              <Brain
                size={22}
                className="mx-auto mb-3 text-slate-400"
              />

              <p className="text-sm font-medium text-slate-600">
                No memory retrieved
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-400">
                Relevant long-term context will appear here.
              </p>
            </div>
          ) : (
            <div className="max-h-[380px] space-y-3 overflow-y-auto pr-1">
              {memories.map((memory, index) => {
                const similarity = Math.round(
                  Number(memory.similarity || 0) * 100,
                );

                return (
                  <article
                    key={memory.memory_id ?? index}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="mb-3 flex items-start gap-3">
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                        <Brain size={14} />
                      </div>

                      <p className="text-sm leading-6 text-slate-700">
                        {memory.document}
                      </p>
                    </div>

                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="text-slate-500">
                        Similarity
                      </span>

                      <span className="font-semibold text-violet-700">
                        {similarity}%
                      </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-violet-500 transition-all duration-500"
                        style={{
                          width: `${Math.min(
                            Math.max(similarity, 0),
                            100,
                          )}%`,
                        }}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <div
          className={`rounded-2xl border p-4 ${
            memorySaved
              ? "border-emerald-200 bg-emerald-50"
              : "border-amber-200 bg-amber-50"
          }`}
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              size={18}
              className={
                memorySaved
                  ? "mt-0.5 text-emerald-600"
                  : "mt-0.5 text-amber-600"
              }
            />

            <div>
              <p
                className={`text-sm font-semibold ${
                  memorySaved
                    ? "text-emerald-800"
                    : "text-amber-800"
                }`}
              >
                {memorySaved
                  ? "Saved to long-term memory"
                  : "Reflection completed"}
              </p>

              <p
                className={`mt-1 text-xs leading-5 ${
                  memorySaved
                    ? "text-emerald-700"
                    : "text-amber-700"
                }`}
              >
                {memorySaved
                  ? "Neura detected meaningful information worth remembering."
                  : "No new long-term memory was required for this turn."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}