"use client"

import axios from 'axios';
import { useParams } from 'next/navigation';
import React, { createContext, useContext, useEffect, useState } from 'react'
import CourseContext from './courseContext';

interface QuizContextInterface {
    quizData: Record<string, any> | null;
    setQuizData: (data: Record<string, any>) => void;
    isLoading: boolean;
}

const QuizContext = createContext<QuizContextInterface | undefined>(undefined);

export function QuizProvider({ children }: { children: React.ReactNode }) {
    // contexts
    const { courseData, currentContent } = useContext(CourseContext)!;

    // quiz key
    const params = useParams();
    const quizKey = params.quizKey;

    // fetch quiz data here
    const [quizData, setQuizData] = useState<Record<string, any> | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    useEffect(() => {
        if (!currentContent || !quizKey || currentContent?.key !== quizKey) return;
        (async () => {
            try {
                setIsLoading(true);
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
                await axios.post(`/api/content/quiz/create`, payLoad)
                    .then(res => {
                        const data = res.data.data;
                        setQuizData(data);
                    })
            } catch (error) {

            }
            setIsLoading(false);
        })();
    }, [quizKey, currentContent]);

    return (
        <QuizContext.Provider value={{ quizData, setQuizData, isLoading }}>
            {children}
        </QuizContext.Provider>
    )
};

export default QuizContext;
