"use client"

import { Award, Settings, Shield, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "./ui/utils";

export const Sidebar = () => {
    const pathname = usePathname();

    const links = [
        { href: "/settings/general", label: "General", icon: <User size={20} />, desc: "Profile and personal information" },
        { href: "/settings/preferences", label: "Preferences", icon: <Settings size={20} />, desc: "Learning and display preferences" },
        { href: "/settings/security", label: "Security", icon: <Shield size={20} />, desc: "Password and authentication" },
        { href: "/settings/certificates", label: "Certificates", icon: <Award size={20} />, desc: "Manage your certificates" },
    ];

    return (
        // Sticky nav list
        <div className="sticky top-16 min-w-[25em]"> {/* top-16 keeps it below navbar height (adjust as needed) */}
            <nav className="flex flex-col space-y-2 overflow-y-auto max-h-[calc(100vh-4rem)]">
                {links.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                    >
                        <div className={cn(`w-full rounded-lg transition-all duration-200 flex items-center gap-4 bg-[var(--card)] border-2 border-[var(--secondary)] px-6 py-4 `, pathname === item.href ? "!bg-[var(--primary)] !text-white" : "text-[var(--primary)] hover:brightness-90")}>
                            <span>{item.icon}</span>
                            <div>
                                <div className={cn(pathname === item.href ? "text-white" : "text-[var(--foreground)]")}>{item.label}</div>
                                <div className="text-sm">{item.desc}</div>
                            </div>
                        </div>
                    </Link>
                ))}
            </nav>
        </div>



    );
}
