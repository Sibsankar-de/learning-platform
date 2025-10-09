"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const useNavigation = () => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    // add params to url without re-renders
    const addParam = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams ? searchParams.toString() : "");
        params.set(key, value);

        // Update URL without rerender
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    };

    return { addParam };
}