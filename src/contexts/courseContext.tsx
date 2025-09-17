"use client";

import axios from 'axios';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import React, { createContext, useEffect, useState } from 'react'

interface CourseContextInterface {
    courseData: Record<string, any> | null;
    courseMap: Record<string, any>[];
    currentContent: Record<string, any> | null;
    contentList: Record<string, any>[];
    handleCourseNavigation: (type: string) => void;
    navigationDirections: { prev: boolean, next: boolean };
    setCourseMap: (map: Record<string, any>[]) => void;
    setProgress: (p: number) => void;
    progress: number;
}

const CourseContext = createContext<CourseContextInterface | undefined>(undefined)


export const CourseProvider = ({ children }: { children: React.ReactNode }) => {

    const router = useRouter();

    // get course key
    const params = useParams();
    const courseKey = params.courseKey;
    const lectureKey = params.lectureKey;
    const quizKey = params.quizKey;

    // retrieve data
    const [courseDetails, setCourseDetails] = useState<Record<string, any> | null>(null);
    const [courseMap, setCourseMap] = useState<Record<string, any>[]>([]);
    const [progress, setProgress] = useState(0);


    // fetch course
    useEffect(() => {
        if (!courseKey) return;
        (async () => {
            try {
                await axios.get(`/api/course/get-course?courseKey=${courseKey}`)
                    .then(res => {
                        const course = res.data.data;
                        setCourseDetails(course);
                        setCourseMap(course.courseMap);
                        setProgress(course.percentCompleted);
                    });
            } catch (error) {
                router.push('/not-found');
            }
        })();
    }, [courseKey]);

    // create a content list
    const [contentList, setContentList] = useState<Record<string, any>[]>([]);
    useEffect(() => {
        if (!courseMap || courseMap?.length === 0) return;
        let list: Record<string, any>[] = [];
        courseMap.forEach(week => {
            week.topics.forEach((topic: Record<string, any>) => {
                topic.lectures.forEach((lec: Record<string, any>) => {
                    list.push({ ...lec, deadLine: week.completion_deadline })
                });
                list.push({ ...topic.quiz, deadLine: week.completion_deadline, type: 'quiz' });
            });
        });

        setContentList(list);
    }, [courseMap]);

    // set current content
    // selected content
    const [currentContent, setCurrentContent] = useState<Record<string, any> | null>(null);
    const [currentTopic, setCurrentTopic] = useState('');
    const [navigationDirections, setNavigationDirections] = useState({ prev: false, next: false });

    useEffect(() => {
        if (!contentList || contentList.length === 0 || (!lectureKey && !quizKey)) return;
        const contentIndex = contentList.findIndex(e => (e.key === lectureKey || e.key === quizKey));
        if (contentIndex !== -1) {
            let content = { ...contentList[contentIndex] };
            // set the topic and deadline
            courseMap.forEach((w: any) => {
                w.topics.forEach((t: any) => {
                    const lecInd = t.lectures.findIndex((lec: any) => lec.key === content.key)
                    if (lecInd || t.quiz.key === content.key) {
                        content.contentTopic = t.topic_title;
                        content.deadLine = w.completion_deadline;
                    }
                })
            })

            setCurrentContent(content);
            setNavigationDirections({ prev: contentIndex !== 0, next: contentIndex !== contentList.length - 1 });
        }
    }, [contentList, lectureKey, quizKey]);

    // course navigation handle -> prev and next
    const handleCourseNavigation = (type: string) => {
        if (!currentContent || contentList.length === 0) return;
        const currentContentIndex = contentList.findIndex(e => e.key === currentContent.key);
        // navigate to next or prev
        if (currentContentIndex !== -1) {
            let content;
            if (type === 'prev' && currentContentIndex !== 0) {
                content = contentList[currentContentIndex - 1];
            }
            else if (type === 'next' && currentContentIndex !== contentList.length - 1) {
                content = contentList[currentContentIndex + 1];
            }
            if (content) {
                const contentType = content?.type === 'quiz' ? 'quiz' : 'lecture';
                router.push(`/course/${courseKey}/${contentType}/${content.key}`);
            }
        }
    }
    return (
        <CourseContext.Provider value={{ courseData: courseDetails, currentContent, contentList, handleCourseNavigation, navigationDirections, setCourseMap, courseMap, setProgress, progress }}>
            {children}
        </CourseContext.Provider>
    )
};

export default CourseContext;
