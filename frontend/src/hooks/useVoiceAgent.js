import { useCallback, useEffect, useRef, useState } from "react";

export default function useVoiceAgent({ onTranscript } = {}) {
  const recognitionRef = useRef(null);
  const transcriptCallbackRef = useRef(onTranscript);

  const [isSupported, setIsSupported] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState("");
  const [voiceError, setVoiceError] = useState("");

  useEffect(() => {
    transcriptCallbackRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      return undefined;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceError("");
      setInterimTranscript("");
    };

    recognition.onresult = (event) => {
      let interimText = "";
      let finalText = "";

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const transcript = result[0]?.transcript || "";

        if (result.isFinal) {
          finalText += transcript;
        } else {
          interimText += transcript;
        }
      }

      setInterimTranscript(interimText);

      if (finalText.trim()) {
        transcriptCallbackRef.current?.(finalText.trim());
        setInterimTranscript("");
      }
    };

    recognition.onerror = (event) => {
      setIsListening(false);

      const messages = {
        "not-allowed": "Microphone permission was denied.",
        "audio-capture": "No microphone was detected.",
        "no-speech": "No speech was detected. Please try again.",
        network: "Voice recognition network error.",
        aborted: "",
      };

      setVoiceError(
        messages[event.error] || "Voice recognition could not start.",
      );
    };

    recognition.onend = () => {
      setIsListening(false);
      setInterimTranscript("");
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.abort();
      window.speechSynthesis?.cancel();
    };
  }, []);

  const stopSpeaking = useCallback(() => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  }, []);

  const startListening = useCallback(() => {
    if (!recognitionRef.current || isListening) return;

    stopSpeaking();
    setVoiceError("");

    try {
      recognitionRef.current.start();
    } catch (error) {
      console.error("Voice recognition failed:", error);
      setVoiceError("Voice recognition is already active.");
    }
  }, [isListening, stopSpeaking]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  const speak = useCallback(
    (text) => {
      if (!text?.trim() || !window.speechSynthesis) return;

      stopSpeaking();

      const utterance = new SpeechSynthesisUtterance(text);

      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.volume = 1;

      const voices = window.speechSynthesis.getVoices();

      const preferredVoice =
        voices.find(
          (voice) =>
            voice.lang.startsWith("en") &&
            /female|zira|samantha|google/i.test(voice.name),
        ) ||
        voices.find((voice) => voice.lang.startsWith("en")) ||
        voices[0];

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setVoiceError("Neura could not play the voice response.");
      };

      window.speechSynthesis.speak(utterance);
    },
    [stopSpeaking],
  );

  return {
    isSupported,
    isListening,
    isSpeaking,
    interimTranscript,
    voiceError,
    startListening,
    stopListening,
    toggleListening,
    speak,
    stopSpeaking,
  };
}