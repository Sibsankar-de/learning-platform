"use client";

import { useRouter } from 'next/navigation';
import React, { createContext, useState } from 'react'

interface AuthContextType {
    user: Record<string, any> | null;
    setUser: (user: Record<string, any> | null) => void;
    isAuthenticated: boolean | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const [user, setUser] = useState<Record<string, any> | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // handle login
    const useLogin = (userData: Record<string, any>, redirectUri: string) => {
        if (!userData?.email || !userData.password) return;
        
    }
    return (
        <AuthContext.Provider value={{ user, setUser, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    )
}
