import { useCallback, useEffect, useRef, useState } from "react";

import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import Composer from "../components/think/Composer";
import ThinkingStream from "../components/think/ThinkingStream";
import useChat from "../hooks/useChat";
import useVoiceAgent from "../hooks/useVoiceAgent";

export default function ThinkPage() {
  const {
    messages,
    isLoading,
    error,
    sendMessage,
    retrievedMemories,
    memorySaved,
  } = useChat();

  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const spokenMessageIdRef = useRef("");

  const handleVoiceTranscript = useCallback((transcript) => {
    setVoiceTranscript(transcript);

    window.setTimeout(() => {
      setVoiceTranscript("");
    }, 150);
  }, []);

  const {
    isSupported,
    isListening,
    isSpeaking,
    interimTranscript,
    voiceError,
    toggleListening,
    speak,
    stopSpeaking,
  } = useVoiceAgent({
    onTranscript: handleVoiceTranscript,
  });

  const hasMessages = messages.length > 0;

  useEffect(() => {
    if (!voiceEnabled || isLoading || messages.length === 0) return;

    const latestMessage = messages[messages.length - 1];

    if (
      latestMessage.role !== "assistant" ||
      latestMessage.id === spokenMessageIdRef.current
    ) {
      return;
    }

    spokenMessageIdRef.current = latestMessage.id;
    speak(latestMessage.content);
  }, [messages, isLoading, voiceEnabled, speak]);

  useEffect(() => {
    if (!voiceEnabled) {
      stopSpeaking();
    }
  }, [voiceEnabled, stopSpeaking]);

  return (
    <WorkspaceLayout
      memories={retrievedMemories}
      memorySaved={memorySaved}
    >
      <main className="min-h-[calc(100vh-64px)] bg-[#f7f7f5]">
        <div className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-4xl flex-col px-4 sm:px-6">
          {!hasMessages && (
            <section className="flex flex-1 flex-col items-center justify-center pb-20 pt-16 text-center">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-semibold text-slate-800 shadow-sm">
                N
              </div>

              <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                What would you like to work through?
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-500 sm:text-[15px]">
                Neura uses your memories, projects and previous decisions to
                help you continue without starting over.
              </p>

              <div className="mt-8 grid w-full max-w-2xl gap-3 sm:grid-cols-2">
                {[
                  "Continue my latest project",
                  "Summarize what I decided earlier",
                  "Help me think through a problem",
                  "Find relevant memories",
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-4 text-left text-sm text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </section>
          )}

          {hasMessages && (
            <div className="flex-1 pb-40 pt-8">
              <ThinkingStream
                messages={messages}
                isLoading={isLoading}
              />

              {error && (
                <div className="mx-auto mt-4 max-w-3xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}
            </div>
          )}

          <div className="sticky bottom-0 z-20 mt-auto bg-gradient-to-t from-[#f7f7f5] via-[#f7f7f5] to-transparent pb-5 pt-8">
            <Composer
              onSend={sendMessage}
              isLoading={isLoading}
              voiceTranscript={voiceTranscript}
              interimTranscript={interimTranscript}
              isListening={isListening}
              isSpeaking={isSpeaking}
              voiceSupported={isSupported}
              voiceEnabled={voiceEnabled}
              voiceError={voiceError}
              onVoiceEnabledChange={setVoiceEnabled}
              onToggleListening={toggleListening}
              onStopSpeaking={stopSpeaking}
            />
          </div>
        </div>
      </main>
    </WorkspaceLayout>
  );
}