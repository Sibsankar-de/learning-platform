"use client"

import React from 'react'
import { PrimaryCard } from './card'
import { Bookmark, CircleCheckBig, CircleQuestionMark, Clock, FileQuestionMark } from 'lucide-react'
import { Button } from './Button'
import { cn } from './utils'

export const SavedQuizItem = ({ data }: { data: Record<string, any> }) => {

    // Difficulty level color
    const bgColor: Record<string, any> = {
        Beginner: "#43da3f",
        Intermidiate: "#e1ab1b",
        Advanced: "#e11b1b"
    }

    return (

        <PrimaryCard className='border-2 border-[var(--secondary)] flex flex-col justify-center gap-4 !rounded-lg '>
            {/* heading and course */}
            <div>
                <h3 className='text-xl font-semibold'>{data.title}</h3>
                <p className='text-[var(--primary)] '>{data.course}</p>
            </div>
            {/* questions and duration */}
            <div className='flex justify-between items-center ' >
                <div className='flex items-center !text-[var(--primary)] '>
                    <CircleQuestionMark strokeWidth={1.75} size={15} className='mr-1' />
                    <span>{data.question} questions</span>
                </div>
                <div className='flex items-center !text-[var(--primary)] '>
                    <Clock size={15} className='mr-1' />
                    <span>{data.duration}</span>
                </div>
            </div>
            {/* Difficulty level and saved date */}
            <div className='flex justify-between items-center'>
                <div className={cn(`!text-white text-sm rounded-md px-3 py-1 flex items-center justify-center`)} style={{ backgroundColor: bgColor[data.level] }} >
                    {data.level}
                </div>
                <div className='bg-[#6a2c9185] !text-white text-sm rounded-md px-3 py-1 flex items-center justify-center' >
                    saved {data.saveDate}
                </div>
            </div>
            {/* Quiz results */}

            <div className={cn('flex items-center gap-1.5', data.attempts === 0 && 'hidden')}>
                <div className='text-green-400  '>
                    <CircleCheckBig size={15} />
                </div>
                <p>
                    Best Score: {data.bestScore}%
                </p>
                <p className='text-[var(--primary)] '>
                    ({data.attempts} attempts)
                </p>
            </div>
            {/* button options */}
            <div className='flex justify-between items-center gap-3 mt-auto'>
                <div className='w-full'>
                    <Button className='w-full flex items-center justify-center h-10 !rounded-md'>
                        <FileQuestionMark size={20} />
                        <span className='ml-2'>{data.attempts > 0 ? "Retake" : "Attempt"}</span>
                    </Button>
                </div>
                <div>
                    <Button variant='outline' className='w-10 h-10 !p-1 flex justify-center items-center'>
                        <Bookmark strokeWidth={1.5} size={20} />
                    </Button>
                </div>
            </div>
        </PrimaryCard>
    )
}

