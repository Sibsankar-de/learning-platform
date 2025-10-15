"use client";

// Heatmap.tsx
import React, { useContext, useMemo, useState } from "react";
import {
    parseISO,
    format,
    eachDayOfInterval,
    startOfYear,
    endOfYear,
    startOfWeek,
    endOfWeek,
    isWithinInterval,
} from "date-fns";
import { cn } from "./ui/utils";
import { Button } from "./ui/Button";
import { Tooltip } from "react-tooltip";
import AuthContext from "@/contexts/authcontext";
import { formatDateStr } from "@/lib/utils/formatDate";
import { Loader } from "./ui/loader";

type Props = {
    data: Record<string, any>[];         // list of { date: ISOString, value: number }
    year?: number;
    weekStart?: 0 | 1;
    onYearChange?: (year: number) => void;
    isMapLoading?: boolean;
};

const DEFAULTS = { cellSize: 12, gap: 4, labelWidth: 44, monthLabelHeight: 20 };

export const Heatmap: React.FC<Props> = ({
    data,
    year = new Date().getFullYear(),
    weekStart = 0,
    onYearChange,
    isMapLoading = false
}) => {
    const { user } = useContext(AuthContext)!;
    // Build value map (sum duplicates if any)
    const valueMap = useMemo(() => {
        const m = new Map<string, number>();
        for (const d of data) {
            try {
                const parsed = parseISO(d.date);
                const iso = format(parsed, "yyyy-MM-dd");
                m.set(iso, (m.get(iso) ?? 0) + (d.value ?? 0));
            } catch {
                console.log("invalid");

                // ignore invalid date strings
            }
        }
        return m;
    }, [data]);

    // year state
    const [showYear, setShowYear] = useState(year);

    // Year bounds and calendar bounds (include partial weeks so columns are full weeks)
    const yearStart = startOfYear(new Date(showYear, 0, 1));
    const yearEnd = endOfYear(new Date(showYear, 11, 31));
    const calendarStart = startOfWeek(yearStart, { weekStartsOn: weekStart });
    const calendarEnd = endOfWeek(yearEnd, { weekStartsOn: weekStart });

    // All days from calendarStart -> calendarEnd (this includes out-of-year days which we'll render as empty)
    const allDays = useMemo(
        () =>
            eachDayOfInterval({
                start: calendarStart,
                end: calendarEnd,
            }),
        [calendarStart, calendarEnd]
    );

    // Chunk into weeks (each week is an array of 7 items, either Date or null if outside target year)
    const weeks = useMemo(() => {
        const out: (Date | null)[][] = [];
        for (let i = 0; i < allDays.length; i += 7) {
            const slice = allDays.slice(i, i + 7).map((d) =>
                isWithinInterval(d, { start: yearStart, end: yearEnd }) ? d : null
            );
            out.push(slice);
        }
        return out;
    }, [allDays, yearStart, yearEnd]);

    // Compute month labels: show month at the first week where the month first appears (within-year day)
    const monthLabels = useMemo(() => {
        const map = new Map<number, string>();
        let prev = "";
        weeks.forEach((week, idx) => {
            const firstInWeek = week.find((d) => d !== null) as Date | undefined;
            if (!firstInWeek) return;
            const m = format(firstInWeek, "MMM");
            if (m !== prev) {
                map.set(idx, m);
                prev = m;
            }
        });
        return map;
    }, [weeks]);

    // color scale (0,1,2,3+). Adjust colors to taste.
    const getColor = (v: number) => {
        if (v === 0) return 'bg-gray-500';
        if (v === 1) return "bg-green-800";
        if (v === 2) return "bg-green-600";
        if (v === 4) return "bg-green-500";
        return "bg-green-300";
    };

    // weekday label rows we want: Mon (1), Wed (3), Sat (6) => these indexes correspond to JS getDay (0=Sun..6=Sat)
    const weekdayLabels: { name: string; dayIndex: number }[] = [
        { name: "Mon", dayIndex: 1 },
        { name: "Wed", dayIndex: 3 },
        { name: "Sat", dayIndex: 6 },
    ];

    return (
        <div className="grid grid-cols-[auto_1fr_auto] w-full border-1 border-border p-6 max-lg:px-4 gap-3 rounded-md relative overflow-hidden">
            {/* Left weekday label column (absolute positioned labels for precise alignment) */}
            <div className="grid grid-rows-3 h-full pt-10 pb-5 text-sm text-[var(--text-light)]">
                {/* Leave top space for month labels */}
                {weekdayLabels.map((lbl) => {
                    return (
                        <div key={lbl.name} className="justify-self-end">
                            {lbl.name}
                        </div>
                    );
                })}
            </div>

            {/* Right — month labels + weeks */}
            <div className="w-full overflow-x-auto pb-2">
                <div className="w-fit relative">
                    {/* month labels row */}
                    <div className="flex justify-between pl-7 mb-2 text-sm text-[var(--text-light)]">
                        {weeks.map((_, wi) => (
                            <div key={wi}>
                                {monthLabels.get(wi) ?? ""}
                            </div>
                        ))}
                    </div>

                    {/* weeks grid */}
                    <div className="flex gap-1">
                        {weeks.map((week, wi) => (
                            <div key={wi} className="flex flex-col gap-1">
                                {week.map((day, row) => {
                                    if (!day) {
                                        // No box for dates outside the given year; render an invisible spacer to keep row alignment
                                        return (
                                            <div key={row} className="w-[10px] h-[10px] rounded-[2px] bg-transparent" />
                                        );
                                    }

                                    const iso = format(day, "yyyy-MM-dd");
                                    const val = valueMap.get(iso) ?? 0;
                                    return (
                                        <div
                                            key={row}
                                            className={cn("w-[10px] h-[10px] rounded-[2px] transition-transform duration-200", getColor(val), val !== 0 && 'hover:scale-120')}
                                            data-tooltip-id="heatmap-tip"
                                            data-tooltip-content={`${val} activites on ${formatDateStr(day).dateStr}`}
                                        />
                                    );
                                })}
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-3 items-center text-sm justify-end mt-2">
                        <p>Low</p>
                        <div className="flex gap-1">
                            {[0, 1, 2, 4, 5].map((num, index) => (
                                <div key={index} className={cn("w-[10px] h-[10px] rounded-[2px]", getColor(num))} />
                            ))}
                        </div>
                        <p>High</p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-1 pt-5 sticky right-1">
                {Array(3).fill(0).map((_, index) => {
                    const optYear = year - index;
                    const userYear = formatDateStr(user?.createdAt)?.year;
                    return (
                        optYear >= userYear &&
                        <Button
                            key={index}
                            className="py-2 px-6 rounded-md text-sm"
                            variant={showYear === optYear ? "primary" : 'outline'}
                            onClick={() => {
                                if (showYear !== optYear) {
                                    setShowYear(optYear);
                                    onYearChange?.(optYear);
                                }
                            }}
                        >
                            {optYear}
                        </Button>
                    )
                })}
            </div>

            {/* loading box */}
            {isMapLoading &&
                <div className="flex items-center justify-center gap-2 bg-black/20 backdrop-blur-[5px] absolute w-full h-full">
                    <Loader size={15} />
                    <span>Checking your activities...</span>
                </div>
            }
            <Tooltip
                id="heatmap-tip"
                place="top"
            />
        </div>
    );
};
