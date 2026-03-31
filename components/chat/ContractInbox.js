"use client";

import { Package, Shield, ChevronRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/context/LanguageContext";

export default function ContractInbox() {
  const { contracts, selectedContract, selectContract, navigateTo, addMessage } = useApp();
  const { t } = useTranslation();

  const handleSelectContract = (contract) => {
    selectContract(contract);

    if (contract.hasApplicationForm) {
      // Navigate to split view with form
      navigateTo("form");
      addMessage({
        role: "system",
        content: `🎓 ${t("hub.application_started")}: ${t(contract.titleKey)}`,
      });
    } else {
      navigateTo("chat");
      addMessage({
        role: "system",
        content: `📋 ${t("hub.contract_context")}: ${t(contract.titleKey)} – ${contract.coverageAmount}`,
      });
      addMessage({
        role: "assistant",
        content: t("hub.assistant_help")
          .replace("{type}", t(contract.titleKey)),
      });
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Hub Header */}
      <div className="px-4 py-3 border-b border-gray-200 bg-white">
        <div className="flex items-center gap-2">
          <Package className="w-4 h-4 text-primary-600" />
          <h3 className="text-sm font-semibold text-gray-700">{t("hub.title")}</h3>
          <span className="ml-auto bg-primary-100 text-primary-700 text-xs font-medium px-2 py-0.5 rounded-full">
            {contracts.length}
          </span>
        </div>
      </div>

      {/* Package Cards */}
      <div className="flex-1 overflow-y-auto chat-scroll p-3 space-y-2.5">
        {contracts.map((contract) => (
          <button
            key={contract.id}
            onClick={() => handleSelectContract(contract)}
            className={`w-full text-left rounded-xl border transition-all hover:shadow-md group relative overflow-hidden ${selectedContract?.id === contract.id
              ? "border-primary-300 bg-primary-50/50 shadow-sm"
              : "border-gray-150 bg-white hover:border-primary-200"
              }`}
          >
            {/* Status Dot for pending changes */}
            {contract.pendingChange && (
              <div className="absolute top-3 right-3 flex items-center gap-1.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
                </span>
              </div>
            )}

            <div className="p-3.5">
              {/* Icon + Type */}
              <div className="flex items-center gap-2.5 mb-2">
                <span className="text-xl">{contract.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {t(contract.titleKey)}
                  </p>
                  {contract.pendingChange && (
                    <p className="text-[10px] text-amber-600 font-medium mt-0.5 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-amber-500 inline-block" />
                      {contract.pendingChangeText || t("hub.pending_change")}
                    </p>
                  )}
                </div>
              </div>

              {/* Coverage & Premium */}
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">{t("hub.coverage")}</p>
                  <p className="text-sm font-bold text-gray-800">{contract.coverageAmount}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-primary-700">
                    {contract.monthlyPremium}
                    <span className="text-[10px] text-gray-400 font-normal">{t("hub.monthly")}</span>
                  </p>
                </div>
              </div>

              {/* Footer badges */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <div className="flex items-center gap-1.5">
                  {contract.status === "active" && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-green-50 text-green-600">
                      <Shield className="w-2.5 h-2.5" />
                      {t("hub.active")}
                    </span>
                  )}
                  {contract.status === "pending" && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-amber-50 text-amber-600">
                      ⏳ {t("hub.pending")}
                    </span>
                  )}
                  {contract.startDate && (
                    <span className="text-[10px] text-gray-400">
                      {t("hub.since")} {contract.startDate}
                    </span>
                  )}
                </div>
                {contract.hasApplicationForm ? (
                  <span className="text-[10px] font-semibold text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full group-hover:bg-primary-100 transition-colors">
                    {t("hub.fill_application")} →
                  </span>
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-primary-500 transition-colors" />
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Hub Footer */}
      <div className="px-4 py-3 border-t border-gray-200 bg-white">
        <p className="text-[11px] text-gray-400 text-center">
          {t("hub.hint")}
        </p>
      </div>
    </div>
  );
}
