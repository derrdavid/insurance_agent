"use client";

import { Clock, Mail, MessageSquare, FileText, ClipboardList } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/context/LanguageContext";

const typeConfig = {
    email: {
        icon: Mail,
        color: "bg-blue-50 text-blue-600",
        dotColor: "bg-blue-500",
        labelKey: "timeline.type_email",
    },
    chat: {
        icon: MessageSquare,
        color: "bg-emerald-50 text-emerald-600",
        dotColor: "bg-emerald-500",
        labelKey: "timeline.type_chat",
    },
    document: {
        icon: FileText,
        color: "bg-amber-50 text-amber-600",
        dotColor: "bg-amber-500",
        labelKey: "timeline.type_document",
    },
    application: {
        icon: ClipboardList,
        color: "bg-purple-50 text-purple-600",
        dotColor: "bg-purple-500",
        labelKey: "timeline.type_application",
    },
};

const statusConfig = {
    read: "timeline.status_read",
    unread: "timeline.status_unread",
    completed: "timeline.status_completed",
    pending: "timeline.status_pending",
    processed: "timeline.status_processed",
};

function formatDate(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } else if (diffDays === 1) {
        return "Yesterday";
    } else if (diffDays < 7) {
        return date.toLocaleDateString([], { weekday: "short" });
    }
    return date.toLocaleDateString([], { month: "short", day: "numeric" });
}

export default function UnifiedTimeline() {
    const { timelineEvents } = useApp();
    const { t } = useTranslation();

    return (
        <div className="flex flex-col h-full">
            {/* Timeline Header */}
            <div className="px-4 py-3 border-b border-gray-200 bg-white">
                <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary-600" />
                    <h3 className="text-sm font-semibold text-gray-700">{t("timeline.title")}</h3>
                    <span className="ml-auto bg-primary-100 text-primary-700 text-xs font-medium px-2 py-0.5 rounded-full">
                        {timelineEvents.length}
                    </span>
                </div>
            </div>

            {/* Timeline Feed */}
            <div className="flex-1 overflow-y-auto chat-scroll">
                {timelineEvents.length === 0 ? (
                    <div className="flex items-center justify-center h-full p-8">
                        <p className="text-sm text-gray-400 text-center">{t("timeline.empty")}</p>
                    </div>
                ) : (
                    <div className="relative">
                        {/* Vertical timeline line */}
                        <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-100" />

                        {timelineEvents.map((event, index) => {
                            const config = typeConfig[event.type] || typeConfig.email;
                            const IconComponent = config.icon;
                            const isUnread = event.status === "unread";

                            return (
                                <div
                                    key={event.id}
                                    className={`relative px-4 py-3 border-b border-gray-50 hover:bg-gray-50/50 transition-colors cursor-pointer ${isUnread ? "bg-blue-50/30" : ""
                                        }`}
                                >
                                    <div className="flex gap-3 pl-5">
                                        {/* Type icon with timeline dot */}
                                        <div className="relative shrink-0">
                                            <div className={`absolute -left-[25px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${config.dotColor}`} />
                                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${config.color}`}>
                                                <IconComponent className="w-4 h-4" />
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-2">
                                                <p className={`text-sm truncate ${isUnread ? "font-semibold text-gray-900" : "font-medium text-gray-700"}`}>
                                                    {event.title}
                                                </p>
                                                <span className="text-[10px] text-gray-400 shrink-0 mt-0.5">
                                                    {formatDate(event.date)}
                                                </span>
                                            </div>

                                            <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                                                {event.preview}
                                            </p>

                                            {/* Status badge */}
                                            <div className="flex items-center gap-1.5 mt-1.5">
                                                <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${config.color}`}>
                                                    {t(config.labelKey)}
                                                </span>
                                                {event.status && statusConfig[event.status] && (
                                                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${event.status === "unread"
                                                            ? "bg-blue-100 text-blue-700 font-semibold"
                                                            : event.status === "pending"
                                                                ? "bg-amber-100 text-amber-700"
                                                                : "bg-gray-100 text-gray-500"
                                                        }`}>
                                                        {t(statusConfig[event.status])}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Timeline Footer */}
            <div className="px-4 py-3 border-t border-gray-200 bg-white">
                <p className="text-[11px] text-gray-400 text-center">
                    {t("timeline.hint")}
                </p>
            </div>
        </div>
    );
}
