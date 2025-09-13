"use client";

import React from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { cn } from './ui/utils';
import { VenusAndMars } from 'lucide-react';

export function GenderSelector({ gender, onChange, className }: { gender: string, onChange: (e: string) => void, className?: string }) {

    const genderOptions = [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
        { value: "other", label: "Other" }
    ];
    return (
        <Select value={gender} onValueChange={(value) => onChange(value)}>
            <SelectTrigger className={cn("h-12 bg-input-background border-border focus:border-primary", className)}>
                {gender
                    ? <SelectValue className='!bg-[var(--primary)]'>
                        {(() => {
                            const selectedGender = genderOptions.find(c => c.value === gender);
                            return selectedGender ? (
                                <div>{selectedGender.label}</div>
                            ) : null;
                        })()}
                    </SelectValue>
                    : <div className='flex items-center gap-3'>
                        <VenusAndMars className='w-4 h-4' />
                        <SelectValue placeholder="Select your gender" />
                    </div>
                }
            </SelectTrigger>
            <SelectContent>
                {genderOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                        {option.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}
