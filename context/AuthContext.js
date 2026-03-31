"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Restore session on mount
    useEffect(() => {
        const saved = sessionStorage.getItem("ainsurance_user");
        if (saved) {
            try {
                setUser(JSON.parse(saved));
            } catch {
                sessionStorage.removeItem("ainsurance_user");
            }
        }
        setIsLoading(false);
    }, []);

    const login = useCallback(async (kvNummer, password) => {
        const response = await fetch("/api/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ kvNummer, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Login fehlgeschlagen");
        }

        setUser(data.user);
        sessionStorage.setItem("ainsurance_user", JSON.stringify(data.user));
        return data.user;
    }, []);

    const logout = useCallback(() => {
        setUser(null);
        sessionStorage.removeItem("ainsurance_user");
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoggedIn: !!user,
                isLoading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
