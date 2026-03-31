"use client";

import { useState } from "react";
import Image from "next/image";
import { Settings as SettingsIcon, LogOut, User } from "lucide-react";
import LanguageSelector from "@/components/ui/LanguageSelector";
import SettingsPanel from "@/components/settings/SettingsPanel";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/context/AuthContext";
import { useTranslation } from "@/context/LanguageContext";

export default function Header() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { currentView, navigateTo } = useApp();
  const { user, logout } = useAuth();
  const { t } = useTranslation();

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo & Brand */}
          <button
            onClick={() => navigateTo("landing")}
            className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
          >
            <Image
              src="/images/angel-logo.svg"
              alt="Ainsurance Logo"
              width={36}
              height={36}
              priority
            />
            <span className="text-xl font-bold text-primary-700 tracking-tight">
              Ainsurance
            </span>
          </button>

          {/* Right side controls */}
          <div className="flex items-center gap-2">
            {/* User info */}
            {user && (
              <div className="hidden sm:flex items-center gap-2 mr-2 px-3 py-1.5 rounded-lg bg-gray-50">
                <User className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-xs text-gray-600 font-medium">
                  {user.name}
                </span>
                <span className="text-[10px] text-gray-400 font-mono">
                  {user.kvNummer}
                </span>
              </div>
            )}

            <LanguageSelector />

            <button
              onClick={() => setSettingsOpen(true)}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-primary-600 transition-colors"
              aria-label="Settings"
            >
              <SettingsIcon className="w-5 h-5" />
            </button>

            <button
              onClick={logout}
              className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
              aria-label={t("header.logout")}
              title={t("header.logout")}
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <SettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </>
  );
}
