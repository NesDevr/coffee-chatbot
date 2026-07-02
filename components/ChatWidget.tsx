"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

import { MessageCircle } from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi, I can help you with our menu, coffee types, roast levels, shipping, and recommendations.",
    },
  ]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, open]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = input.trim();

    if (!message) {
      return;
    }

    setInput("");
    setLoading(true);
    setMessages((current) => [...current, { role: "user", content: message }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Chat request failed");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.answer },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Something went wrong while contacting Coffee Bot.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="coffee-chat-panel"
        className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full border border-[#d8ad72]/40 bg-black/90 py-2 pl-2 pr-5 text-left shadow-2xl shadow-black/60 backdrop-blur transition hover:-translate-y-0.5 hover:border-[#f0c789] hover:bg-[#11100f]"
      >
        <span className="relative grid h-11 w-11 place-items-center rounded-full bg-[#d8ad72] text-black transition group-hover:bg-[#f0c789]">
          <MessageCircle size={21} strokeWidth={2.5} />
          <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-black bg-emerald-400" />
        </span>

        <span className="leading-tight">
          <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#d8ad72]">
            Chat with
          </span>
          <span className="block text-sm font-black text-white">
            Coffee Bot
          </span>
        </span>
      </button>

      {open && (
        <div
          id="coffee-chat-panel"
          className="fixed bottom-24 right-6 z-50 flex h-[520px] w-[360px] flex-col overflow-hidden rounded-2xl border border-[#c99845] bg-[#080808] text-white shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[#222] bg-black px-4 py-3">
            <div>
              <div className="font-bold">Coffee Bot</div>
              <div className="text-xs text-gray-400">Ask about our coffee</div>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="rounded-full px-2 py-1 text-gray-400 hover:bg-[#1a1a1a] hover:text-white"
            >
              x
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={
                  message.role === "user"
                    ? "ml-auto max-w-[85%] rounded-xl bg-[#d8ad72] p-3 text-sm text-black"
                    : "max-w-[85%] rounded-xl bg-[#151515] p-3 text-sm text-gray-200"
                }
              >
                {message.content}
              </div>
            ))}

            {loading && (
              <div className="max-w-[85%] rounded-xl bg-[#151515] p-3 text-sm text-gray-400">
                Thinking...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex gap-2 border-t border-[#222] p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask something..."
              className="flex-1 rounded-lg border border-[#333] bg-black px-3 py-2 text-sm text-white outline-none focus:border-[#c99845]"
            />

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-[#d6a85f] px-4 py-2 text-sm font-bold text-black hover:bg-[#e2b66b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
