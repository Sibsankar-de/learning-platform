"use client"

import { QuizProvider } from '@/contexts/quizContext';
import axios from 'axios';
import { useParams } from 'next/navigation';
import React, { createContext, useContext, useEffect, useState } from 'react'

export default function QuizLayout({ children }: { children: React.ReactNode }) {
    return (
        <QuizProvider>
            {children}
        </QuizProvider>
    )
};
