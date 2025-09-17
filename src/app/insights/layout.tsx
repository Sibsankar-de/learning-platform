"use client"

import { ProtectedRoute } from '@/components/RouteMiddlewares'
import React from 'react'

export default function InsightsLayout({ children }: { children: React.ReactNode }) {
    return (
        <ProtectedRoute>
            {children}
        </ProtectedRoute>
    )
}
