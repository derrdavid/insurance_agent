"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Mic, PhoneCall } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);
  const { t } = useTranslation();

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = Math.min(el.scrollHeight, 120) + "px";
    }
  }, [value]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white">
      {/* Call Agent banner */}
      <div className="px-4 pt-2">
        <button
          type="button"
          disabled
          className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium cursor-not-allowed hover:bg-amber-100 transition-colors"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
          </span>
          <PhoneCall className="w-3.5 h-3.5" />
          {t("chat.call_agent_soon")}
        </button>
      </div>

      {/* Input area */}
      <form onSubmit={handleSubmit} className="px-4 py-3">
        <div className="flex items-end gap-2 max-w-3xl mx-auto">
          {/* Voice icon (greyed out) */}
          <button
            type="button"
            disabled
            className="p-2 rounded-lg text-gray-300 cursor-not-allowed"
            title={t("chat.voice_coming_soon")}
          >
            <Mic className="w-5 h-5" />
          </button>

          {/* Text input */}
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t("chat.placeholder")}
              rows={1}
              className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent focus:bg-white transition-colors"
              disabled={disabled}
            />
          </div>

          {/* Send button */}
          <button
            type="submit"
            disabled={!value.trim() || disabled}
            className="p-2.5 rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
