"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

const AppContext = createContext();

export function AppProvider({ children }) {
  const { user, isLoggedIn } = useAuth();
  const [currentView, setCurrentView] = useState("landing");
  const [messages, setMessages] = useState([]);
  const [selectedContract, setSelectedContract] = useState(null);
  const [contracts, setContracts] = useState([]);
  const [mails, setMails] = useState([]);
  const [timelineEvents, setTimelineEvents] = useState([]);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [studentFormData, setStudentFormData] = useState({});
  const [isEscalated, setIsEscalated] = useState(false);

  // Load user data from API when logged in
  useEffect(() => {
    if (isLoggedIn && user?.kvNummer) {
      setDataLoaded(false);
      fetch(`/api/user-data?kvNummer=${encodeURIComponent(user.kvNummer)}`)
        .then((res) => res.json())
        .then((data) => {
          setContracts(data.contracts || []);
          setMails(data.mails || []);
          setTimelineEvents(data.timeline || []);
          setDataLoaded(true);
        })
        .catch((err) => {
          console.error("Failed to load user data:", err);
          setDataLoaded(true);
        });
    } else {
      // Reset when logged out
      setContracts([]);
      setMails([]);
      setTimelineEvents([]);
      setMessages([]);
      setSelectedContract(null);
      setCurrentView("landing");
      setDataLoaded(false);
    }
  }, [isLoggedIn, user?.kvNummer]);

  const navigateTo = useCallback((view) => {
    setCurrentView(view);
  }, []);

  const selectContract = useCallback((contract) => {
    setSelectedContract(contract);
  }, []);

  const addMessage = useCallback((message) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        timestamp: new Date().toISOString(),
        ...message,
      },
    ]);
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  const updateStudentForm = useCallback((field, value) => {
    setStudentFormData((prev) => ({
      ...prev,
      [field]: value,
      _lastUpdated: field,
    }));
    // Clear highlight after animation
    setTimeout(() => {
      setStudentFormData((prev) => ({
        ...prev,
        _lastUpdated: null,
      }));
    }, 2000);
  }, []);

  const escalateToHuman = useCallback(() => {
    setIsEscalated(true);
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentView,
        navigateTo,
        messages,
        addMessage,
        clearMessages,
        selectedContract,
        selectContract,
        contracts,
        mails,
        timelineEvents,
        dataLoaded,
        studentFormData,
        updateStudentForm,
        isEscalated,
        escalateToHuman,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
