"use client";

import React from 'react';
import { cn } from './utils';

type ToggleButtonProps = {
    checked: boolean;
    onChange: (checked: boolean) => void;
}

export const toggleButton = ({ checked, onChange }: ToggleButtonProps) => {
    return (
        <div>
            <button
                onClick={() => onChange(!checked)}
                className={cn('flex items-center justify-center w-10 h-6 rounded-full bg-[var(--card)] relative transition-colors duration-300', checked ? "bg-[var(--primary)]" : "bg-gray-300")}
            >
                <span className={cn('inline-block w-4 h-4 bg-white rounded-full transform transition-transform duration-300', checked ? "translate-x-4" : "translate-x-0")}>

                </span>
            </button>
        </div>
    )
}
