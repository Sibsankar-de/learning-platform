import { TestQuizProvider } from '@/contexts/quizContext'
import React from 'react'

export default function TestQuizLayout({ children }: { children: React.ReactNode }) {
    return (
        <TestQuizProvider>
            {children}
        </TestQuizProvider>
    )
}
