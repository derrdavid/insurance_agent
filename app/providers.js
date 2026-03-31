"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import { SettingsProvider } from "@/context/SettingsContext";
import { AppProvider } from "@/context/AppContext";
import { AuthProvider } from "@/context/AuthContext";

export function Providers({ children }) {
  return (
    <AuthProvider>
      <LanguageProvider>
        <SettingsProvider>
          <AppProvider>{children}</AppProvider>
        </SettingsProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}
