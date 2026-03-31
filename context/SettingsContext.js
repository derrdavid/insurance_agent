"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

const SettingsContext = createContext();

const STORAGE_KEY = "ainsurance_settings";

// Environment variable defaults (set in .env.local)
const envDefaults = {
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || "",
  webhookUrl: process.env.NEXT_PUBLIC_WEBHOOK_URL || "",
  systemPrompt: process.env.NEXT_PUBLIC_SYSTEM_PROMPT || "",
};

const defaultSettings = {
  apiKey: "",
  webhookUrl: "",
  systemPrompt: "",
};

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(defaultSettings);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setSettings({ ...defaultSettings, ...parsed });
      }
    } catch (e) {
      console.error("Failed to load settings:", e);
    }
  }, []);

  // Resolve effective settings: in-app values take priority, env vars as fallback
  const effectiveSettings = {
    apiKey: settings.apiKey || envDefaults.apiKey,
    webhookUrl: settings.webhookUrl || envDefaults.webhookUrl,
    systemPrompt: settings.systemPrompt || envDefaults.systemPrompt,
  };

  const updateSettings = useCallback((newSettings) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save settings:", e);
      }
      return updated;
    });
  }, []);

  const hasApiConfig = Boolean(effectiveSettings.apiKey || effectiveSettings.webhookUrl);

  return (
    <SettingsContext.Provider value={{ settings: effectiveSettings, rawSettings: settings, updateSettings, hasApiConfig, mounted }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}
