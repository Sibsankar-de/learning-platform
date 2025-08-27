"use client"

import React from 'react'
import { PrimaryCard } from './card'
import { Bookmark, Clock } from 'lucide-react'
import { Play } from 'lucide-react'
import { Button } from './Button'
import { cn } from './utils'

export const SavedLectureItem = ({ data }: { data: Record<string, any> }) => {
    return (
         <PrimaryCard className='border-2 border-[var(--secondary)] flex flex-col justify-center gap-6 !rounded-lg '>
            {/* heading and course */}
            <div>
                <h3 className='text-xl font-semibold'>{data.title}</h3>
                <p className='text-[var(--primary)] '>{data.course}</p>
            </div>
            {/* duration and savded date */}
            <div className='flex justify-between items-center ' >
                <div className='flex items-center !text-[var(--primary)] '>
                    <Clock size={15} className='mr-1' />
                    <span>{data.duration}</span>
                </div>
                <div className='bg-[#6a2c9185] !text-white text-sm rounded-md px-3 py-1 flex items-center justify-center' >
                    saved {data.saveDate}
                </div>
            </div>
            {/* Progress Bar */}
            <div className="w-full">
                <div className="flex justify-between item-center m-2  ">
                    <p className="text-sm text-right mt-1 text-[var(--primary)]">Progress</p>
                    <div className="text-sm text-right mt-1 text-[var(--primary)]">{data.progress}% completed</div>
                </div>
                <div className="w-full h-2 bg-gray-300 rounded-full">
                    <div
                        className="h-2 bg-[var(--primary)] rounded-full transition-all duration-300"
                        style={{ width: `${data.progress}%` }}
                    />
                </div>
            </div>
            {/* button options */}
            <div className='flex justify-between items-center gap-3 mt-auto'>
                <div className='w-full'>
                    <Button className='w-full flex items-center justify-center h-10 !rounded-md'>
                        <Play size={20} />
                        <span className='ml-2'>Continue</span>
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
