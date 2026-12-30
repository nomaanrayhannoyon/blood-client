"use client";

import { useEffect, useRef, useState } from "react";
import { Send, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { chatbotService } from "@/services";
import type { ChatMessage } from "@/types";

const SUGGESTIONS = ["Eligibility", "Preparation", "Donation process", "Aftercare", "FAQs"];
const DISCLAIMER =
  "This assistant provides general information only. Consult healthcare professionals for personal medical advice.";

export default function ChatbotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I'm the VitalDrop Assistant. Ask me about blood donation eligibility, preparation, the process, or aftercare.",
      createdAt: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatbotService
      .getChatHistory()
      .then((res) => {
        const history = res.data.history || [];
        if (history.length > 0) {
          setMessages((prev) => [
            prev[0],
            ...history.map((item: any) => ({
              id: item.id,
              role: item.role,
              content: item.content,
              createdAt: new Date(item.createdAt),
            })),
          ]);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || sending) return;
    setInput("");
    setError(null);
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-u`, role: "user", content, createdAt: new Date() },
    ]);
    setSending(true);
    try {
      const response = await chatbotService.sendMessage(content);
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-a`,
          role: "assistant",
          content: response.data.message,
          createdAt: new Date(),
        },
      ]);
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to reach the assistant. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] max-h-[600px] bg-[var(--background)]">
      <div className="bg-[var(--deep-green)] px-4 py-3 flex items-center gap-2 text-white">
        <HeartPulse className="h-4 w-4 text-[var(--emerald-green)]" />
        <div>
          <div className="font-semibold text-sm leading-tight">VitalDrop Assistant</div>
          <div className="text-[11px] text-white/70">AI blood donation helper</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[88%] rounded-2xl px-3 py-2 text-xs whitespace-pre-line leading-relaxed ${
                message.role === "user"
                  ? "bg-[var(--emerald-green)] text-white rounded-br-sm"
                  : "bg-white text-[var(--primary-text)] border border-border/50 rounded-bl-sm"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}
        {sending && (
          <div className="text-xs text-[var(--muted-gray)]">Thinking...</div>
        )}
        {error && (
          <div className="rounded-lg bg-[var(--blood-red)]/10 p-2 text-xs text-[var(--blood-red)]">
            {error}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="px-3 pb-2 flex flex-wrap gap-1.5">
        {SUGGESTIONS.map((topic) => (
          <button
            key={topic}
            type="button"
            onClick={() => send(`Tell me about ${topic.toLowerCase()}`)}
            disabled={sending}
            className="rounded-full border border-[var(--emerald-green)]/40 bg-white px-2.5 py-1 text-[11px] text-[var(--deep-green)] hover:bg-[var(--emerald-green)]/10 transition-colors disabled:opacity-50"
          >
            {topic}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="p-3 pt-1 flex gap-2 border-t border-border/50 bg-white"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question..."
          aria-label="Message"
          className="flex-1 min-w-0 rounded-md border border-[var(--border)] px-3 py-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald-green)]"
        />
        <Button type="submit" size="sm" disabled={sending || !input.trim()} aria-label="Send">
          <Send className="h-3.5 w-3.5" />
        </Button>
      </form>
      <p className="px-3 pb-2 text-[10px] text-[var(--muted-gray)] bg-white leading-tight">
        {DISCLAIMER}
      </p>
    </div>
  );
}
