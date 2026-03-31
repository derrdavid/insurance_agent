"use client";

import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";

  if (isSystem) {
    return (
      <div className="flex justify-center my-3 fade-in">
        <div className="bg-primary-50 text-primary-700 text-xs px-4 py-1.5 rounded-full border border-primary-200 max-w-[90%] text-center">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex gap-2.5 mb-4 fade-in",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5",
          isUser
            ? "bg-primary-100 text-primary-600"
            : "bg-gray-100 text-gray-500"
        )}
      >
        {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
      </div>

      {/* Bubble */}
      <div
        className={cn(
          "max-w-[75%] px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "bg-primary-600 text-white rounded-2xl rounded-tr-md"
            : "bg-gray-50 border border-gray-200 text-gray-800 rounded-2xl rounded-tl-md"
        )}
      >
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
        <p
          className={cn(
            "text-[10px] mt-1.5 select-none",
            isUser ? "text-primary-200" : "text-gray-400"
          )}
        >
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
}
