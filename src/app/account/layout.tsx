import React from 'react'
import {
    Brain,
    Zap,
    Sparkles,
    Cpu,
    BookMarked,
    GraduationCap,
} from "lucide-react";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen grid-bg-2 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full animate-slow-pulse" />
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/20 rounded-full animate-slow-pulse" style={{ animationDelay: "2s" }} />

                {/* Floating icons */}
                <div className="absolute top-1/4 left-1/4 text-primary/30 animate-slow-bounce">
                    <Brain className="w-10 h-10" />
                </div>
                <div className="absolute top-1/3 right-1/4 text-primary/30 animate-slow-bounce" style={{ animationDelay: "1s" }}>
                    <Zap className="w-8 h-8" />
                </div>
                <div className="absolute bottom-1/3 left-1/3 text-primary/30 animate-slow-bounce" style={{ animationDelay: "2s" }}>
                    <Sparkles className="w-7 h-7" />
                </div>
                <div className="absolute bottom-1/4 right-1/3 text-primary/30 animate-slow-bounce" style={{ animationDelay: "3s" }}>
                    <Cpu className="w-10 h-10" />
                </div>
                <div className="absolute top-1/2 left-1/6 text-primary/30 animate-slow-bounce" style={{ animationDelay: "4s" }}>
                    <BookMarked className="w-8 h-8" />
                </div>
                <div className="absolute top-2/3 right-1/6 text-primary/30 animate-slow-bounce" style={{ animationDelay: "5s" }}>
                    <GraduationCap className="w-10 h-10" />
                </div>
            </div>

            {/* Main content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center p-4">

                <div className="w-full max-w-md">
                    {children}
                </div>
            </div>
        </div>
    )
}
