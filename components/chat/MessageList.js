"use client";

import { useRef, useEffect } from "react";
import { MessageSquare } from "lucide-react";
import MessageBubble from "./MessageBubble";

export default function MessageList({ messages }) {
  const bottomRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Small delay to ensure DOM has updated
    const timer = setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);
    return () => clearTimeout(timer);
  }, [messages.length]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center text-gray-300">
          <MessageSquare className="w-10 h-10 mx-auto mb-2" />
          <p className="text-sm">No messages yet</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="flex-1 overflow-y-auto px-4 py-6 chat-scroll">
      <div className="max-w-3xl mx-auto space-y-1">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        <div ref={bottomRef} className="h-1" />
      </div>
    </div>
  );
}
