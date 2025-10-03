import { ProtectedRoute } from '@/components/RouteMiddlewares'
import { TestSeriesProvider } from '@/contexts/testSeriesContext'
import React from 'react'

export default function TestSerieslayout({ children }: { children: React.ReactNode }) {
    return (
        <ProtectedRoute>
            <TestSeriesProvider>
                {children}
            </TestSeriesProvider>
        </ProtectedRoute>
    )
}
