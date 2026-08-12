import { useState } from "react";
import { sendChatMessage } from "../services/chatService.js";

export default function useChat() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [retrievedMemories, setRetrievedMemories] = useState([]);
  const [memorySaved, setMemorySaved] = useState(false);

  async function sendMessage(messageText) {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage || isLoading) return;

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedMessage,
      timestamp: new Date().toISOString(),
    };

    setMessages((currentMessages) => [
      ...currentMessages,
      userMessage,
    ]);

    setIsLoading(true);
    setError("");
    setRetrievedMemories([]);
    setMemorySaved(false);

    try {
      const data = await sendChatMessage(trimmedMessage);

      const memories =
        data.retrieved_memories ||
        data.memories ||
        data.context ||
        [];

      setRetrievedMemories(memories);
      setMemorySaved(Boolean(data.memory_saved));

      const assistantMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          data.answer ||
          data.response ||
          data.message ||
          data.content ||
          "Neura returned no response text.",
        memories,
        memorySaved: Boolean(data.memory_saved),
        timestamp: new Date().toISOString(),
      };

      setMessages((currentMessages) => [
        ...currentMessages,
        assistantMessage,
      ]);
    } catch (requestError) {
      console.error("Chat request failed:", requestError);

      setError(
        requestError.message ||
          "Unable to connect to Neura backend.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    retrievedMemories,
    memorySaved,
  };
}