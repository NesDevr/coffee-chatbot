"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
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

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[520px] w-[360px] flex-col overflow-hidden rounded-2xl border border-[#c99845] bg-[#080808] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#222] bg-black px-4 py-3">
            <div>
              <div className="font-bold">Coffee Bot</div>
              <div className="text-xs text-gray-400">Ask about our coffee</div>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="rounded-full px-2 py-1 text-gray-400 hover:bg-[#1a1a1a] hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <div className="rounded-xl bg-[#151515] p-3 text-sm text-gray-200">
              Hi, I can help you with our menu, coffee types, roast levels,
              shipping, and recommendations.
            </div>
          </div>

          <form className="flex gap-2 border-t border-[#222] p-3">
            <input
              placeholder="Ask something..."
              className="flex-1 rounded-lg border border-[#333] bg-black px-3 py-2 text-sm text-white outline-none focus:border-[#c99845]"
            />

            <button
              type="submit"
              className="rounded-lg bg-[#d6a85f] px-4 py-2 text-sm font-bold text-black hover:bg-[#e2b66b]"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
