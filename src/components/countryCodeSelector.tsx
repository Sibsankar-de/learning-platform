"use client"

import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import countryCodes from '@/json/country-code.json';
import { cn } from './ui/utils';

export function getDialCodeAndCountryName(code: string) {
    const selectedCountry = countryCodes.find(c => c.code === code);
    return { dialCode: selectedCountry?.dial_code, countryName: selectedCountry?.name }
}

export const CountryCodeSelector = ({ countryCode, onChange, className }: { countryCode: string, onChange: (e: string) => void, className?: string }) => {
    return (
        <div>
            <Select value={countryCode} onValueChange={onChange}>
                <SelectTrigger className={cn("w-28 border border-border !h-12", className)}>
                    <SelectValue className='!bg-[var(--primary)]'>
                        {(() => {
                            const selectedCountry = countryCodes.find(c => c.code === countryCode);
                            return selectedCountry ? (
                                <div className="flex items-center gap-2">
                                    <span className="text-sm">{selectedCountry.code}</span>
                                    <span className="text-sm">{selectedCountry.dial_code}</span>
                                </div>
                            ) : null;
                        })()}
                    </SelectValue>
                </SelectTrigger>
                <SelectContent>
                    {countryCodes.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                            <div className="flex items-center gap-3">
                                <span className="text-sm">{country.code}</span>
                                <span className="text-sm">{country.dial_code}</span>
                                <span className="text-sm text-muted-foreground">{country.name}</span>
                            </div>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}
