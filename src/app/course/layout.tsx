"use client"

import { ProtectedRoute } from '@/components/RouteMiddlewares'
import { CourseProvider } from '@/contexts/courseContext'
import React from 'react'

export default function CourseBaseLayout({ children }: { children: React.ReactPortal }) {
    return (
        <ProtectedRoute>
            <CourseProvider>
                {children}
            </CourseProvider>
        </ProtectedRoute>
    )
}
