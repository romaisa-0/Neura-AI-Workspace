import {
  Brain,
  ChevronDown,
  ChevronUp,
  LoaderCircle,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

function MessageTime({ timestamp }) {
  if (!timestamp) return null;

  const time = new Date(timestamp);

  return (
    <span className="text-[11px] text-slate-400">
      {time.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}
    </span>
  );
}

function UserMessage({ content, timestamp }) {
  return (
    <div className="mb-8 flex justify-end">
      <div className="max-w-[85%] sm:max-w-[75%]">
        <div className="rounded-3xl bg-[#ececea] px-5 py-3.5">
          <p className="whitespace-pre-wrap text-[15px] leading-7 text-slate-800">
            {content}
          </p>
        </div>

        <div className="mt-1.5 flex justify-end pr-2">
          <MessageTime timestamp={timestamp} />
        </div>
      </div>
    </div>
  );
}

function MemoryReferences({ memories }) {
  const [expanded, setExpanded] = useState(false);

  if (!memories?.length) return null;

  return (
    <div className="mt-5 border-t border-slate-100 pt-4">
      <button
        type="button"
        onClick={() => setExpanded((current) => !current)}
        className="flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-slate-800"
      >
        <Brain size={14} />

        Used {memories.length}{" "}
        {memories.length === 1 ? "memory" : "memories"}

        {expanded ? (
          <ChevronUp size={14} />
        ) : (
          <ChevronDown size={14} />
        )}
      </button>

      {expanded && (
        <div className="mt-3 space-y-2">
          {memories.map((memory, index) => {
            const text =
              memory.document ||
              memory.content ||
              memory.summary ||
              "Memory reference";

            const similarity = Math.round(
              Number(memory.similarity || 0) * 100,
            );

            return (
              <div
                key={memory.memory_id ?? memory.id ?? index}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
              >
                <p className="text-sm leading-6 text-slate-600">
                  {text}
                </p>

                {similarity > 0 && (
                  <p className="mt-2 text-[11px] text-slate-400">
                    Relevance {similarity}%
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function AssistantMessage({
  content,
  memories = [],
  timestamp,
}) {
  return (
    <div className="mb-10">
      <div className="flex gap-4">
        <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700">
          N
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-900">
              Neura
            </span>

            <MessageTime timestamp={timestamp} />
          </div>

          <div className="text-[15px] leading-8 text-slate-700">
            <p className="whitespace-pre-wrap">{content}</p>
          </div>

          <MemoryReferences memories={memories} />
        </div>
      </div>
    </div>
  );
}

function ThinkingIndicator() {
  return (
    <div className="mb-10 flex gap-4">
      <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700">
        N
      </div>

      <div className="flex items-center gap-2 pt-1 text-sm text-slate-500">
        <LoaderCircle
          size={15}
          className="animate-spin"
        />
        Neura is thinking
      </div>
    </div>
  );
}

export default function ThinkingStream({
  messages,
  isLoading,
}) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return null;
  }

  return (
    <section className="mx-auto w-full max-w-3xl">
      {messages.map((message) =>
        message.role === "user" ? (
          <UserMessage
            key={message.id}
            content={message.content}
            timestamp={message.timestamp}
          />
        ) : (
          <AssistantMessage
            key={message.id}
            content={message.content}
            memories={message.memories ?? []}
            timestamp={message.timestamp}
          />
        ),
      )}

      {isLoading && <ThinkingIndicator />}

      <div ref={endRef} />
    </section>
  );
}