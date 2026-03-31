"use client";

import { useState } from "react";
import { MessageSquare, FileText } from "lucide-react";
import ChatPanel from "@/components/chat/ChatPanel";
import InsuranceForm from "@/components/form/InsuranceForm";
import StudentInsuranceForm from "@/components/form/StudentInsuranceForm";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/context/LanguageContext";

export default function SplitView() {
  const { t } = useTranslation();
  const { selectedContract } = useApp();
  const [mobileTab, setMobileTab] = useState("form");

  const isStudentForm = selectedContract?.type === "student_health";

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Mobile tab bar */}
      <div className="flex md:hidden border-b border-gray-200 bg-white">
        <button
          onClick={() => setMobileTab("form")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${mobileTab === "form"
              ? "text-primary-600 border-b-2 border-primary-600"
              : "text-gray-500 hover:text-gray-700"
            }`}
        >
          <FileText className="w-4 h-4" />
          {t("nav.form")}
        </button>
        <button
          onClick={() => setMobileTab("chat")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${mobileTab === "chat"
              ? "text-primary-600 border-b-2 border-primary-600"
              : "text-gray-500 hover:text-gray-700"
            }`}
        >
          <MessageSquare className="w-4 h-4" />
          {t("nav.chat")}
        </button>
      </div>

      {/* Desktop split view */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left: Chat */}
        <div
          className={`w-full md:w-1/2 lg:w-3/5 md:border-r border-gray-200 ${mobileTab === "chat" ? "flex" : "hidden md:flex"
            } flex-col`}
        >
          <ChatPanel compact />
        </div>

        {/* Right: Form */}
        <div
          className={`w-full md:w-1/2 lg:w-2/5 ${mobileTab === "form" ? "flex" : "hidden md:flex"
            } flex-col`}
        >
          {isStudentForm ? <StudentInsuranceForm /> : <InsuranceForm />}
        </div>
      </div>
    </div>
  );
}
