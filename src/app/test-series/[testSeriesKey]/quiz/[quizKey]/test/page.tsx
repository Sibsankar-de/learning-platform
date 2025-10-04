"use client";

import { QuizAttemptComponent } from '@/components/pages/QuizAttemptPage'
import QuizContext from '@/contexts/quizContext';
import TestSeriesContext from '@/contexts/testSeriesContext';
import React, { useContext } from 'react'

export default function QuizPage() {
  // quiz context
  const { quizData, setQuizData } = useContext(QuizContext)!;
  // course context
  const { handleTestNavigation, setTestMap, setProgress } = useContext(TestSeriesContext)!;

  return (
    <div>
      <QuizAttemptComponent
        quizData={quizData}
        setQuizData={setQuizData}
        handleNavigation={handleTestNavigation}
        setNavMap={setTestMap}
        setProgress={setProgress}
        pageFor='test'
      />
    </div>
  )
}
