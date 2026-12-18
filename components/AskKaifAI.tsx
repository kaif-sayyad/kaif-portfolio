"use client";

import React, { useState } from "react";
import { MessageSquare, Send, X } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export default function AskKaifAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Ask about Kaif Sayyad's verified GitHub experiments, education, skills, or LeetCode activity.",
    },
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q || loading) return;

    setError(null);
    setMessages((prev) => [...prev, { role: "user", content: q }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to answer right now.");
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.answer },
        ]);
      }
    } catch {
      setError("Network error while contacting assistant.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 no-print">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 border border-accent bg-bg-secondary px-4 py-2.5 font-mono text-xs text-accent uppercase transition-colors hover:bg-accent hover:text-bg-main"
        >
          <MessageSquare className="h-4 w-4" />
          <span>Ask Kaif AI</span>
        </button>
      ) : (
        <div className="flex w-[340px] flex-col border border-border-grid bg-bg-main sm:w-[380px]">
          <div className="flex items-center justify-between border-b border-border-grid bg-bg-surface px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-xs text-text-primary">
              <span className="inline-block h-1.5 w-1.5 bg-accent" />
              <span>ASK KAIF AI // GROUNDED RAG</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Ask Kaif AI"
              className="text-text-secondary hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto p-4 text-xs">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`border p-2.5 leading-relaxed ${
                  msg.role === "user"
                    ? "ml-6 border-accent/40 bg-bg-secondary text-text-primary"
                    : "mr-4 border-border-grid bg-bg-secondary text-text-secondary"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading ? (
              <div className="font-mono text-[11px] text-accent">
                RETRIEVING CONTEXT...
              </div>
            ) : null}
            {error ? (
              <div className="border border-red-500/40 bg-bg-secondary p-2 font-mono text-[11px] text-red-400">
                {error}
              </div>
            ) : null}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex border-t border-border-grid bg-bg-secondary"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects or skills..."
              maxLength={400}
              className="flex-1 bg-transparent px-3 py-2.5 text-xs text-text-primary placeholder:text-text-secondary focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send question"
              className="border-l border-border-grid px-3 text-accent transition-colors hover:bg-accent hover:text-bg-main disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
