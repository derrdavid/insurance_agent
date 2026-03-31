"use client";

import { useState } from "react";
import { Mail, ArrowLeft, Clock, User, Bot } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/context/LanguageContext";

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString([], {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

function formatTime(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function MailProtocols() {
    const { mails } = useApp();
    const { t } = useTranslation();
    const [selectedMail, setSelectedMail] = useState(null);

    // Detail view of a mail thread
    if (selectedMail) {
        return (
            <div className="flex flex-col h-full">
                {/* Thread header */}
                <div className="px-4 py-3 border-b border-gray-200 bg-white">
                    <button
                        onClick={() => setSelectedMail(null)}
                        className="flex items-center gap-1.5 text-xs text-primary-600 hover:text-primary-700 mb-2 transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        {t("protocols.back")}
                    </button>
                    <h3 className="text-sm font-semibold text-gray-800 leading-snug">
                        {selectedMail.subject}
                    </h3>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                        {formatDate(selectedMail.date)}
                    </p>
                </div>

                {/* Thread messages */}
                <div className="flex-1 overflow-y-auto chat-scroll p-3 space-y-3">
                    {selectedMail.thread.map((msg) => {
                        const isAgent = msg.from.includes("ainsurance");
                        return (
                            <div key={msg.id} className="fade-in">
                                {/* Sender info */}
                                <div className="flex items-center gap-2 mb-1.5">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isAgent ? "bg-primary-100" : "bg-gray-100"
                                        }`}>
                                        {isAgent ? (
                                            <Bot className="w-3.5 h-3.5 text-primary-600" />
                                        ) : (
                                            <User className="w-3.5 h-3.5 text-gray-500" />
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-medium text-gray-700">
                                            {isAgent ? t("protocols.agent") : t("protocols.customer")}
                                        </span>
                                        <span className="text-[10px] text-gray-400">
                                            {formatDate(msg.date)} · {formatTime(msg.date)}
                                        </span>
                                    </div>
                                </div>

                                {/* Email body */}
                                <div className={`ml-8 rounded-xl px-3.5 py-3 text-[13px] leading-relaxed ${isAgent
                                        ? "bg-primary-50/70 text-gray-700 border border-primary-100"
                                        : "bg-gray-50 text-gray-700 border border-gray-100"
                                    }`}>
                                    {msg.body.split("\n").map((line, i) => (
                                        <p key={i} className={line === "" ? "h-3" : ""}>
                                            {line}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    }

    // Mail list view
    return (
        <div className="flex flex-col h-full">
            {/* Mail Header */}
            <div className="px-4 py-3 border-b border-gray-200 bg-white">
                <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary-600" />
                    <h3 className="text-sm font-semibold text-gray-700">{t("protocols.title")}</h3>
                    <span className="ml-auto bg-primary-100 text-primary-700 text-xs font-medium px-2 py-0.5 rounded-full">
                        {mails.length}
                    </span>
                </div>
            </div>

            {/* Mail List */}
            <div className="flex-1 overflow-y-auto chat-scroll">
                {mails.length === 0 ? (
                    <div className="flex items-center justify-center h-full p-8">
                        <p className="text-sm text-gray-400 text-center">{t("protocols.no_mails")}</p>
                    </div>
                ) : (
                    mails.map((mail) => {
                        const hasUnread = mail.status === "unread";
                        return (
                            <button
                                key={mail.id}
                                onClick={() => setSelectedMail(mail)}
                                className={`w-full text-left px-4 py-3 border-b border-gray-100 transition-all hover:bg-white group ${hasUnread ? "bg-blue-50/40" : ""
                                    }`}
                            >
                                <div className="flex items-start gap-2.5">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${hasUnread ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-500"
                                        }`}>
                                        <Mail className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-1">
                                            <p className={`text-sm truncate ${hasUnread ? "font-semibold text-gray-900" : "font-medium text-gray-700"}`}>
                                                {mail.subject}
                                            </p>
                                        </div>
                                        <p className="text-[11px] text-gray-400 mt-0.5">
                                            {mail.from}
                                        </p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] text-gray-400 flex items-center gap-1">
                                                <Clock className="w-2.5 h-2.5" />
                                                {formatDate(mail.date)}
                                            </span>
                                            <span className="text-[10px] text-gray-400">
                                                {mail.thread.length} {mail.thread.length === 1 ? "message" : "messages"}
                                            </span>
                                            {hasUnread && (
                                                <span className="w-2 h-2 rounded-full bg-blue-500" />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </button>
                        );
                    })
                )}
            </div>

            {/* Mail Footer */}
            <div className="px-4 py-3 border-t border-gray-200 bg-white">
                <p className="text-[11px] text-gray-400 text-center">
                    {t("protocols.hint")}
                </p>
            </div>
        </div>
    );
}
