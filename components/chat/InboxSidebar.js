"use client";

import { useState } from "react";
import { Package, Clock, Mail } from "lucide-react";
import ContractInbox from "./ContractInbox";
import UnifiedTimeline from "./UnifiedTimeline";
import MailProtocols from "./MailProtocols";
import { useTranslation } from "@/context/LanguageContext";

const TABS = [
  { id: "timeline", icon: Clock, labelKey: "timeline.title" },
  { id: "contracts", icon: Package, labelKey: "hub.title" },
  { id: "mails", icon: Mail, labelKey: "protocols.title" },
];

export default function InboxSidebar() {
  const [activeTab, setActiveTab] = useState("timeline");
  const { t } = useTranslation();

  return (
    <div className="w-full md:w-72 lg:w-80 border-l border-gray-200 bg-gray-50/50 flex flex-col h-full">
      {/* Tab bar */}
      <div className="flex border-b border-gray-200 bg-white shrink-0">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2.5 text-[11px] font-medium transition-colors ${activeTab === tab.id
                ? "text-primary-600 border-b-2 border-primary-500 bg-primary-50/50"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {t(tab.labelKey)}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === "timeline" && <UnifiedTimeline />}
        {activeTab === "contracts" && <ContractInbox />}
        {activeTab === "mails" && <MailProtocols />}
      </div>
    </div>
  );
}
