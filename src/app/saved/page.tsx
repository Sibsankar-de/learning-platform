"use client"

import { ProtectedRoute } from '@/components/RouteMiddlewares'
import { Button } from '@/components/ui/Button'
import { SavedLectureItem } from '@/components/ui/savedLecture'
import { SavedQuizItem } from '@/components/ui/savedQuiz'
import { SavedResourceItem } from '@/components/ui/savedResource'
import Toggle from '@/components/ui/toggle'
import { cn } from '@/components/ui/utils'
import { Bookmark, BookOpen, CirclePlay, Eye, LibraryBig, NotebookPen, PencilLine } from 'lucide-react'
import { Play } from 'lucide-react'
import React, { useEffect, useState } from 'react'

export default function SavedPage() {
    const savedLectures = [
        {
            type: 'lecture',
            title: 'Introduction to React',
            course: 'Full-Stack web development with React',
            duration: '120 minutes',
            saveDate: '2024-01-15',
            progress: 50,
        },
        {
            type: 'lecture',
            title: 'Introduction to React',
            course: 'Full-Stack web development with React',
            duration: '70 minutes',
            saveDate: '2024-11-15',
            progress: 70,
        },
        {
            type: 'lecture',
            title: 'Introduction to React',
            course: 'Full-Stack web development with React',
            duration: '120 minutes',
            saveDate: '2024-01-15',
            progress: 50,
        },
        {
            type: 'lecture',
            title: 'Introduction to React',
            course: 'Full-Stack web development with React',
            duration: '120 minutes',
            saveDate: '2024-01-15',
            progress: 50,
        }
    ]
    const savedQuizes = [
        {
            type: 'quiz',
            title: 'Quiz-1',
            course: 'Full-Stack web development with React',
            duration: '15 minutes',
            question: 10,
            saveDate: "2025-8-10",
            level: "Intermidiate",
            attempts: 0,
            bestScore: 70,
        },
        {
            type: 'quiz',
            title: 'Quiz-2',
            course: 'Full-Stack web development with React',
            duration: '15 minutes',
            question: 10,
            saveDate: "2025-8-10",
            level: "Beginner",
            attempts: 1,
            bestScore: 90,
        }
    ]
    const savedResources = [
        {
            type: "resource",
            title: 'React Cheat Sheet',
            course: 'Full-Stack web development with React',
            category: "PDF Guide",
            saveDate: "2024-11-25"
        },
        {
            type: "resource",
            title: 'JavaScript Basics',
            course: 'Full-Stack web development with React',
            category: 'GitHub Page',
            saveDate: "2025-12-8"
        }
    ];


    const options = [
        { key: "lecture", value: "Lectures" },
        { key: "quiz", value: "Quiz" },
        { key: "resource", value: "Resources" }
    ];

    const [activeTab, setActiveTab] = useState<string>(options[0].key);

    // render options
    const [renderList, setRenderList] = useState<Record<string, any>[]>([]);

    useEffect(() => {
        switch (activeTab) {
            case 'lecture':
                setRenderList(savedLectures);
                break;
            case 'quiz':
                setRenderList(savedQuizes);
                break;
            case 'resource':
                setRenderList(savedResources);
                break;

            default:
                break;
        }
    }, [activeTab]);

    return (
        <ProtectedRoute>
            <div className='page-container container'>
                <div className="mb-8 px-4 sm:px-6">
                    <h1 className="text-3xl sm:text-3xl md:text-4xl mb-2">
                        Saved Contents
                    </h1>
                    <p className="text-md sm:text-base md:text-md mb-6 !text-[var(--primary)]">
                        Access your saved lectures, quizzes, and resources
                    </p>
                </div>
                <Toggle activeTab={activeTab} tabList={options} onToggle={(tab) => setActiveTab(tab)} className='sticky top-[62px] w-full sm:w-[80%] md:w-[60%] lg:w-[50%] my-4 ' />
                <div className='grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 justify-around gap-4'>
                    {renderList.map((item, index) => (
                        <React.Fragment key={index}>
                            {item.type === "lecture" && <SavedLectureItem data={item} />}
                            {item.type === "quiz" && <SavedQuizItem data={item} />}
                            {item.type === "resource" && <SavedResourceItem data={item} />}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </ProtectedRoute>
    )
}

const SaveTab = ({ type, content, className = "" }: { type: string, content: Record<string, any>, className?: string }) => {

    // icons
    const icons: Record<string, any> = {
        lecture: [<BookOpen size={30} className='text-[var(--tertiary)]' />, <Play />],
        quiz: [<NotebookPen size={30} className='text-[var(--tertiary)]' />, <PencilLine />],
        resource: [<LibraryBig size={30} className='text-[var(--tertiary)]' />, <Eye />]
    };

    return (
        <div className={cn('flex justify-between items-center bg-[var(--card)] border-2 border-[var(--secondary)] rounded-md p-4 hover:brightness-90 transition-all duration-200', className)}>
            {/* description */}
            <div className='flex items-center gap-4'>
                <div>
                    {icons[type][0]}
                </div>
                <div>
                    <h3 className='font-semibold text-[var(--primary)]'>{content.title}</h3>
                    <p>{content.course}</p>
                </div>
            </div>
            {/* buttons and option */}
            <div className='flex items-center gap-2'>
                <Button variant='outline' className='w-10 h-10 !p-1 flex justify-center items-center'>
                    {icons[type][1]}
                </Button>
                <div className='text-[var(--primary)] '>
                    <Bookmark fill='var(--primary)' size={30} />
                </div>
            </div>
        </div>
    )
}