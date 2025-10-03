"use client"

import { CourseQuizProvider } from '@/contexts/quizContext';
import React from 'react'

export default function QuizLayout({ children }: { children: React.ReactNode }) {
    return (
        <CourseQuizProvider>
            {children}
        </CourseQuizProvider>
    )
};
