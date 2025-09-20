"use client";

import AuthContext from "@/contexts/authcontext"
import { useRouter } from "next/navigation";
import { useContext, useEffect } from "react"

export const HomeAuthRoute = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated } = useContext(AuthContext)!;
    const router = useRouter();

    useEffect(() => {
        // navigate to landing page
        if (!isAuthenticated) window.location.href = `${window.location.origin}/landing`;
    }, [isAuthenticated]);

    if (isAuthenticated) return children;
    return null;
}

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated } = useContext(AuthContext)!;
    const router = useRouter();

    useEffect(() => {
        // navigate to landing page
        if (!isAuthenticated) router.push('/auth/login');
    }, [isAuthenticated]);

    if (isAuthenticated) return children;
    return null;
}

export const PreAuthRoute = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated } = useContext(AuthContext)!;
    const router = useRouter();

    useEffect(() => {
        // navigate to landing page
        if (isAuthenticated) router.push('/');
    }, [isAuthenticated]);

    if (!isAuthenticated) return children;
    return null;
}