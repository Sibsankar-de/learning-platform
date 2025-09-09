"use client";

import AuthContext from "@/contexts/authcontext";
import { useContext } from "react";

export const AuthenticatedContainer = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated } = useContext(AuthContext)!;

    if (!isAuthenticated) return null;
    return children;
} 