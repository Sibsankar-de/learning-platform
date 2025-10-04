"use client";

import { QuizAttemptComponent } from '@/components/pages/QuizAttemptPage'
import CourseContext from '@/contexts/courseContext';
import QuizContext from '@/contexts/quizContext';
import React, { useContext } from 'react'

export default function QuizPage() {
  // quiz context
  const { quizData, setQuizData } = useContext(QuizContext)!;
  // course context
  const { handleCourseNavigation, setCourseMap, setProgress } = useContext(CourseContext)!;

  return (
    <div>
      <QuizAttemptComponent
        quizData={quizData}
        setQuizData={setQuizData}
        handleNavigation={handleCourseNavigation}
        setNavMap={setCourseMap}
        setProgress={setProgress}
        pageFor='course'
      />
    </div>
  )
}
