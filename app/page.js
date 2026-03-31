"use client";

import Header from "@/components/layout/Header";
import HeroSection from "@/components/landing/HeroSection";
import ChatPanel from "@/components/chat/ChatPanel";
import SplitView from "@/components/layout/SplitView";
import LoginScreen from "@/components/auth/LoginScreen";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/context/AuthContext";

export default function Home() {
  const { currentView } = useApp();
  const { isLoggedIn, isLoading } = useAuth();

  // Show nothing while checking session
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex gap-1">
          <span className="w-2.5 h-2.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <span className="w-2.5 h-2.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <span className="w-2.5 h-2.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    );
  }

  // Show login if not authenticated
  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {currentView === "landing" && <HeroSection />}
      {currentView === "chat" && <ChatPanel />}
      {currentView === "form" && <SplitView />}
    </div>
  );
}
