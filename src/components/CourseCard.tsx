"use client"

import clsx from 'clsx'
import React from 'react'
import { Button } from './ui/Button'
import { CalendarDays, CirclePlay, Dot, ShieldCheck, SkipForward } from "lucide-react";
import { useRouter } from 'next/navigation'


type Course = {
    id: number,
    title: string,
    thumbnail: string,
    startDate: string,
    progress: number
    isCompleted: boolean
}

export const CourseCard = ({ id, title, thumbnail, startDate, progress, isCompleted = progress === 100 }: Course) => {

    const router = useRouter()
    return (
        <div className={clsx("bg-[var(--card)] flex items-center gap-4 rounded-lg p-4 w-full", "hover: shadow-md hover:brightness-110")}>
            {/* thumbnail */}
            <div className="w-28 h-21 rounded-md overflow-hidden flex-shrink-0">
                <img
                    src={thumbnail}
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className={clsx("flex flex-col justify-center gap-1 w-full")}>
                <div className={clsx("flex justify-between items-center max-sm:flex-col max-sm:items-start gap-2")}>
                    <div>
                        <h3 className='text-lg font-semibold line-clamp-2'>{title}</h3>
                        <div className='flex items-center text-gray-400'>
                            <div className="text-sm text-gray-400 flex gap-2 items-center">
                                <CalendarDays size={"1em"} />
                                <span>{startDate}</span>
                            </div>
                            <Dot className='max-sm:hidden'/>
                            <div className='flex items-center gap-2 text-sm text-gray-400 line-clamp-1 max-sm:hidden'>
                                {/* next topicName */}
                                <SkipForward size={15} />
                                <span>Next Topic Title</span>
                            </div>
                        </div>
                    </div>
                    {/* Continue Learning or view certificate */}
                    <div>
                        {!isCompleted ?
                            (<Button onClick={() => router.push(`/course/${title}`)}>
                                <CirclePlay />
                                <span >Continue</span>
                            </Button>)
                            : <Button>
                                <ShieldCheck />
                                <span >View Certificate</span>
                            </Button>}
                    </div>
                </div>
                {/* Progress Bar */}
                <div className="w-full mt-2">
                    <div className="flex justify-between item-center m-2  ">
                        <p className="text-sm text-right mt-1 text-[var(--primary)]">Progress</p>
                        <div className="text-sm text-right mt-1 text-[var(--primary)]">{progress}% completed</div>
                    </div>
                    <div className="w-full h-2 bg-gray-300 rounded-full">
                        <div
                            className="h-2 bg-[var(--primary)] rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

            </div>
        </div >
    )
}
