"use client"

import { Button } from '@/components/ui/Button'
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
        },
        {
            type: 'lecture',
            title: 'Introduction to React',
            course: 'Full-Stack web development with React',
        }
    ]
    const savedQuizes = [
        {
            type: 'quiz',
            title: 'Quiz-1',
            course: 'Full-Stack web development with React',
        },
        {
            type: 'quiz',
            title: 'Quiz-2',
            course: 'Full-Stack web development with React',
        }
    ]
    const savedResources = [
        {
            type: 'resource',
            title: 'React Cheat Sheet',
            course: 'Full-Stack web development with React',
        },
        {
            type: 'resource',
            title: 'JavaScript Basics',
            course: 'Full-Stack web development with React',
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
        <div className='page-container container'>
            <Toggle activeTab={activeTab} tabList={options} onToggle={(tab) => setActiveTab(tab)} className='w-[50%] my-4'/>
            {renderList.map((item,index)=>(
                <SaveTab key={index} type={item.type} content={item} className='m-2' />
            ))}
        </div>
    )
}

const SaveTab = ({ type, content, className="" }: { type: string, content: Record<string, any>, className?:string }) => {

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
                    <Bookmark fill='var(--primary)' size={30}/>
                </div>
            </div>
        </div>
    )
}