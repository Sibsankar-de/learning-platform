"use client"

import axios from 'axios';
import { useParams } from 'next/navigation';
import React, { createContext, useContext, useEffect, useState } from 'react'
import CourseContext from './courseContext';
import TestSeriesContext from './testSeriesContext';

interface QuizContextInterface {
    quizData: Record<string, any> | null;
    setQuizData: (data: Record<string, any>) => void;
    isLoading: boolean;
    isError: boolean;
}

const QuizContext = createContext<QuizContextInterface | undefined>(undefined);

export function CourseQuizProvider({ children }: { children: React.ReactNode }) {
    // contexts
    const { courseData, currentContent } = useContext(CourseContext)!;

    // quiz key
    const params = useParams();
    const quizKey = params.quizKey;

    // fetch quiz data here
    const [quizData, setQuizData] = useState<Record<string, any> | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    // fetch quiz data when quiz key or current content changes
    useEffect(() => {
        if (!currentContent || !quizKey || currentContent?.key !== quizKey) return;
        (async () => {
            try {
                setIsLoading(true);
                setIsError(false);
                // api payloads
                const payLoad = {
                    quizKey,
                    courseId: courseData?._id,
                    quizDetails: {
                        title: currentContent?.title,
                        description: currentContent?.description,
                        completionTime: 30 * 60, // completion time to 30 mins for each quiz
                        completionDate: currentContent?.deadLine,
                        level: currentContent?.level
                    }
                }
                await axios.post(`/api/content/quiz/create?createFor=course`, payLoad)
                    .then(res => {
                        const data = res.data.data;
                        setQuizData(data);
                    })
            } catch (error) {
                setIsError(true);
            }
            setIsLoading(false);
        })();
    }, [quizKey, currentContent]);

    return (
        <QuizContext.Provider value={{ quizData, setQuizData, isLoading, isError }}>
            {children}
        </QuizContext.Provider>
    )
};

export function TestQuizProvider({ children }: { children: React.ReactNode }) {
    // contexts
    const { testSeriesData, currentContent } = useContext(TestSeriesContext)!;

    // quiz key
    const params = useParams();
    const quizKey = params.quizKey;

    // fetch quiz data here
    const [quizData, setQuizData] = useState<Record<string, any> | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    // fetch quiz data when quiz key or current content changes
    useEffect(() => {
        if (!currentContent || !quizKey || currentContent?.key !== quizKey) return;
        (async () => {
            try {
                setIsLoading(true);
                setIsError(false);
                // api payloads
                const payLoad = {
                    quizKey,
                    testSeriesId: testSeriesData?._id,
                    quizDetails: {
                        title: currentContent?.title,
                        description: currentContent?.description,
                        noOfQuestions: currentContent?.number_of_questions || 15,
                        completionDate: currentContent?.deadLine,
                        level: currentContent?.level
                    }
                }
                await axios.post(`/api/content/quiz/create?createFor=test`, payLoad)
                    .then(res => {
                        const data = res.data.data;
                        setQuizData(data);
                    })
            } catch (error) {
                setIsError(true);
            }
            setIsLoading(false);
        })();
    }, [quizKey, currentContent]);

    return (
        <QuizContext.Provider value={{ quizData, setQuizData, isLoading, isError }}>
            {children}
        </QuizContext.Provider>
    )
};

export default QuizContext;
