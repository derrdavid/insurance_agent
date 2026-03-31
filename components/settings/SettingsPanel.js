"use client";

import { useState } from "react";
import { X, Eye, EyeOff, Settings } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";
import { useTranslation } from "@/context/LanguageContext";

export default function SettingsPanel({ isOpen, onClose }) {
  const { settings, rawSettings, updateSettings } = useSettings();
  const { t } = useTranslation();
  const [showApiKey, setShowApiKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [localSettings, setLocalSettings] = useState({
    apiKey: rawSettings?.apiKey || "",
    webhookUrl: rawSettings?.webhookUrl || "",
    systemPrompt: rawSettings?.systemPrompt || "",
  });

  const handleSave = () => {
    updateSettings(localSettings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl z-50 slide-in flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900">{t("settings.title")}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label={t("settings.close")}
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Info notice */}
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-3">
            <p className="text-sm text-primary-800">{t("settings.info")}</p>
          </div>

          {/* Env hint */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
            <p className="text-xs text-gray-500">{t("settings.env_hint")}</p>
          </div>

          {/* API Key */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {t("settings.api_key")}
            </label>
            <div className="relative">
              <input
                type={showApiKey ? "text" : "password"}
                value={localSettings.apiKey}
                onChange={(e) =>
                  setLocalSettings((prev) => ({ ...prev, apiKey: e.target.value }))
                }
                placeholder={settings.apiKey && !localSettings.apiKey ? "••• (from .env.local)" : t("settings.api_key_placeholder")}
                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
              >
                {showApiKey ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Webhook URL */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {t("settings.webhook_url")}
            </label>
            <input
              type="text"
              value={localSettings.webhookUrl}
              onChange={(e) =>
                setLocalSettings((prev) => ({ ...prev, webhookUrl: e.target.value }))
              }
              placeholder={settings.webhookUrl && !localSettings.webhookUrl ? "(from .env.local)" : t("settings.webhook_placeholder")}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* System Prompt */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {t("settings.system_prompt")}
            </label>
            <textarea
              value={localSettings.systemPrompt}
              onChange={(e) =>
                setLocalSettings((prev) => ({ ...prev, systemPrompt: e.target.value }))
              }
              placeholder={t("settings.system_prompt_placeholder")}
              rows={5}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-y font-mono leading-relaxed"
            />
            <p className="text-[11px] text-gray-400">{t("settings.system_prompt_hint")}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleSave}
            className="w-full py-2.5 px-4 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            {saved ? t("settings.saved") : t("settings.save")}
          </button>
        </div>
      </div>
    </>
  );
}
