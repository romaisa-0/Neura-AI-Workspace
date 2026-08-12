import { Mic, MicOff, Volume2, X } from "lucide-react";

export default function VoiceOrb({
  isSupported,
  isListening,
  isSpeaking,
  isThinking,
  transcript,
  error,
  onToggleListening,
  onStopSpeaking,
}) {
  const status = isListening
    ? "Listening"
    : isThinking
      ? "Thinking"
      : isSpeaking
        ? "Speaking"
        : "Voice ready";

  function handleClick() {
    if (isSpeaking) {
      onStopSpeaking();
      return;
    }

    onToggleListening();
  }

  if (!isSupported) {
    return (
      <div className="rounded-3xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-700">
        Voice recognition is not supported in this browser. Open Neura in
        Chrome or Microsoft Edge.
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/75 p-5 shadow-[0_30px_90px_-45px_rgba(79,70,229,0.55)] backdrop-blur-2xl">
      <div className="pointer-events-none absolute -left-16 -top-20 h-44 w-44 rounded-full bg-violet-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 right-0 h-44 w-44 rounded-full bg-cyan-300/25 blur-3xl" />

      <div className="relative flex flex-col items-center text-center">
        <button
          type="button"
          onClick={handleClick}
          disabled={isThinking}
          className="relative flex h-28 w-28 items-center justify-center rounded-full disabled:cursor-not-allowed"
          aria-label={
            isListening
              ? "Stop listening"
              : isSpeaking
                ? "Stop speaking"
                : "Start voice input"
          }
        >
          {(isListening || isSpeaking || isThinking) && (
            <>
              <span className="absolute inset-0 animate-ping rounded-full bg-violet-400/20" />
              <span className="absolute inset-3 animate-pulse rounded-full bg-indigo-400/20" />
            </>
          )}

          <span
            className={`absolute inset-2 rounded-full bg-gradient-to-br shadow-[0_20px_50px_-18px_rgba(79,70,229,0.8)] transition duration-500 ${
              isListening
                ? "from-fuchsia-500 via-violet-600 to-indigo-700"
                : isSpeaking
                  ? "from-cyan-400 via-blue-500 to-indigo-700"
                  : isThinking
                    ? "from-indigo-400 via-violet-600 to-fuchsia-600"
                    : "from-slate-900 via-indigo-950 to-violet-800"
            }`}
          />

          <span className="absolute inset-5 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl" />

          <span className="relative z-10 text-white">
            {isSpeaking ? (
              <X size={29} />
            ) : isListening ? (
              <MicOff size={29} />
            ) : (
              <Mic size={29} />
            )}
          </span>
        </button>

        <div className="mt-3 flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              isListening
                ? "bg-fuchsia-500 shadow-[0_0_12px_rgba(217,70,239,0.9)]"
                : isSpeaking
                  ? "bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.9)]"
                  : isThinking
                    ? "bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.9)]"
                    : "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.9)]"
            }`}
          />

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            {status}
          </p>
        </div>

        <h3 className="mt-3 text-lg font-bold text-slate-900">
          {isListening
            ? "I’m listening..."
            : isThinking
              ? "Neura is thinking..."
              : isSpeaking
                ? "Neura is responding"
                : "Talk to Neura"}
        </h3>

        <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">
          {transcript ||
            "Tap the orb and speak naturally. Your voice will become part of the current conversation."}
        </p>

        {isSpeaking && (
          <div className="mt-4 flex h-7 items-end justify-center gap-1">
            {[12, 20, 28, 17, 24, 14, 26, 18, 10].map((height, index) => (
              <span
                key={`${height}-${index}`}
                className="w-1 animate-pulse rounded-full bg-indigo-500"
                style={{
                  height: `${height}px`,
                  animationDelay: `${index * 80}ms`,
                }}
              />
            ))}
          </div>
        )}

        {error && (
          <p className="mt-4 rounded-xl bg-rose-50 px-4 py-2 text-xs font-medium text-rose-600">
            {error}
          </p>
        )}

        <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
          <Volume2 size={14} />
          Neura can read AI responses aloud
        </div>
      </div>
    </section>
  );
}