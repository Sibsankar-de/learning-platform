"use client";

import React from 'react';
import { cn } from './utils';

type ToggleButtonProps = {
    checked: boolean;
    onChange: (checked: boolean) => void;
}

export const ToggleButton = ({ checked, onChange }: ToggleButtonProps) => {
    return (
        <div>
            <button
                onClick={() => onChange(!checked)}
                className={cn('flex items-center justify-start w-10 h-6 rounded-full bg-[var(--card)] cursor-pointer relative transition-colors duration-300 p-1', checked ? "bg-[var(--primary)]" : "bg-gray-400")}
            >
                <span className={cn('inline-block w-4.5 h-4.5 bg-white rounded-full transform transition-transform duration-300', checked ? "translate-x-3.5" : "translate-x-0")}>

                </span>
            </button>
        </div>
    )
}
