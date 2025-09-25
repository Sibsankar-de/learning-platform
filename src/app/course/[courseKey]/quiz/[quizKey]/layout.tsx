"use client"

import { QuizProvider } from '@/contexts/quizContext';
import React from 'react'

export default function QuizLayout({ children }: { children: React.ReactNode }) {
    return (
        <QuizProvider>
            {children}
        </QuizProvider>
    )
};
