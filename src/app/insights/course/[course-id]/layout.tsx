"use client"

import Toggle from '@/components/ui/toggle';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'

export default function CourseInsightLayout({ children }: { children: React.ReactNode }) {

    const [activeTab, setActiveTab] = useState('lecture')

    const insightsTab = [
        {
            key: "lecture",
            value: "Lecture Insights"
        },
        {
            key: "quiz",
            value: "Quiz Insights"
        }
    ];

    const router = useRouter();

    useEffect(() => {
        console.log(activeTab);
        
        router.push(`${activeTab}`);
    }, [activeTab]);

    return (
        <div className='container page-container'>
            <Toggle tabList={insightsTab} activeTab={activeTab} onToggle={(e) => setActiveTab(e)} />
            {children}
        </div>
    )
}
