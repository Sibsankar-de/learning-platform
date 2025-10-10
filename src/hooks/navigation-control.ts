"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const useNavigation = () => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    // add params to url without re-renders
    const addParam = (key: string, value: string) => {
        const pathname = window.location.pathname;
        const searchParams = new URLSearchParams(window.location.search);
        searchParams.set(key, value);

        const newUrl = `${pathname}?${searchParams.toString()}`;

        // This updates the URL in the address bar
        // Without navigation, re-render, or scroll reset
        window.history.replaceState(null, "", newUrl);
    };

    return { addParam };
}