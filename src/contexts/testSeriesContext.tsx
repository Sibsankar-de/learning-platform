"use client";

import axios from 'axios';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import React, { createContext, useEffect, useState } from 'react'

interface TestSeriesContextInterface {
    testSeriesData: Record<string, any> | null;
    testMap: Record<string, any>[];
    setTestMap: (map: Record<string, any>[]) => void;
    currentContent: Record<string, any> | null;
    contentList: Record<string, any>[];
    handleTestNavigation: (type: string) => void;
    navigationDirections: { prev: boolean, next: boolean };
    progress: number;
    setProgress: (p: number) => void;
}

const TestSeriesContext = createContext<TestSeriesContextInterface | undefined>(undefined)


export const TestSeriesProvider = ({ children }: { children: React.ReactNode }) => {

    const router = useRouter();

    // get test series key
    const params = useParams();
    const testSeriesKey = params.testSeriesKey;
    const quizKey = params.quizKey;

    // retrieve data
    const [testSeriesData, setTestSeriesData] = useState<Record<string, any> | null>(null);
    const [testMap, setTestMap] = useState<Record<string, any>[]>([]);
    const [progress, setProgress] = useState(0);


    // fetch test series
    useEffect(() => {
        if (!testSeriesKey) return;
        (async () => {
            try {
                await axios.get(`/api/test-series/get-test-series?testSeriesKey=${testSeriesKey}`)
                    .then(res => {
                        const testSeries = res.data.data;
                        setTestSeriesData(testSeries);
                        setTestMap(testSeries.testMap);
                        setProgress(testSeries.percentCompleted);
                    });
            } catch (error) {
                router.push('/not-found');
            }
        })();
    }, [testSeriesKey]);

    // create a content list
    const [contentList, setContentList] = useState<Record<string, any>[]>([]);
    useEffect(() => {
        if (!testMap || testMap?.length === 0) return;
        let list: Record<string, any>[] = [];
        testMap.forEach(topic => {
            topic.tests.forEach((test: Record<string, any>) => {
                list.push({ ...test, deadLine: topic?.completion_deadline })
            });
        });

        setContentList(list);
    }, [testMap]);

    // set current content
    // selected content
    const [currentContent, setCurrentContent] = useState<Record<string, any> | null>(null);
    const [navigationDirections, setNavigationDirections] = useState({ prev: false, next: false });

    useEffect(() => {
        if (!contentList || contentList.length === 0 || !quizKey) return;
        const contentIndex = contentList.findIndex(e => e.key === quizKey);
        if (contentIndex !== -1) {
            let content = { ...contentList[contentIndex] };
            // set the topic and deadline
            testMap.forEach((t: any) => {
                const lecInd = t.tests.findIndex((test: any) => test.key === content.key)
                if (lecInd !== -1) {
                    content.contentTopic = t.topic_title;
                    content.deadLine = t.completion_deadline;
                }
            })
            setCurrentContent(content);
            setNavigationDirections({ prev: contentIndex !== 0, next: contentIndex !== contentList.length - 1 });
        }
    }, [contentList, quizKey]);

    // test series navigation handle -> prev and next
    const handleTestNavigation = (type: string) => {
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
                router.push(`/test-series/${testSeriesKey}/quiz/${content.key}`);
            }
        }
    }
    return (
        <TestSeriesContext.Provider value={{ testSeriesData: testSeriesData, currentContent, contentList, handleTestNavigation, navigationDirections, setTestMap, testMap, setProgress, progress }}>
            {children}
        </TestSeriesContext.Provider>
    )
};

export default TestSeriesContext;
