"use client";

import { ProtectedRoute } from "@/components/RouteMiddlewares";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/utils";
import { ArrowLeft, Award, Settings, Shield, User } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";


export default function SettingsLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();

    const links = [
        { href: "/settings/general", label: "General", icon: <User size={20} />, desc: "Profile and personal information" },
        { href: "/settings/preferences", label: "Preferences", icon: <Settings size={20} />, desc: "Learning and display preferences" },
        { href: "/settings/security", label: "Security", icon: <Shield size={20} />, desc: "Password and authentication" },
        { href: "/settings/certificates", label: "Certificates", icon: <Award size={20} />, desc: "Manage your certificates" },
    ];

    // set the current tab details
    const [currentTab, setCurrentTab] = useState<Record<string, any> | null>(null);
    useEffect(() => {
        const elem = links.find(e => e.href === pathname);
        if (elem) {
            setCurrentTab(elem);
        }
        else {
            setCurrentTab(null);
        }
    }, [pathname]);

    // redirect to general for large devices
    useEffect(() => {
        // if (window.innerWidth > 768)
        //     router.push('/settings/general')
    }, []);

    // set the page title
    useEffect(() => {
        document.title = "Settings | Quronest"
    }, []);

    return (
        <ProtectedRoute>
            <div className="page-container container max-lg:!max-w-[95%]">
                {/* Heading (scrolls away) */}
                <div className="mb-6">
                    <h1 className="text-4xl mb-2">Settings</h1>
                    <p className="text-md mb-6 !text-[var(--primary)]">Manage your account settings and preferences</p>
                </div>
                <div className="flex gap-12 max-lg:gap-5">
                    {/* Sidebar */}
                    <div className="md:sticky md:top-[65px] w-[25em] max-lg:w-[30vw] max-md:w-full"> {/* top-16 keeps it below navbar height (adjust as needed) */}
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
                                            <div className="text-sm line-clamp-1">{item.desc}</div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Main content */}
                    <div className="md:flex-1 max-md:absolute w-full top-[62px] left-0 max-md:bg-[var(--background)] max-md:p-3">
                        {currentTab &&
                            <div className="max-md:flex items-center gap-3 hidden mt-3 mb-5">
                                <Button variant="outline" onClick={() => router.push('/settings')}>
                                    <ArrowLeft size={20} />
                                </Button>
                                <h5 className="text-xl">{currentTab.label} settings</h5>
                            </div>
                        }
                        {children}
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
