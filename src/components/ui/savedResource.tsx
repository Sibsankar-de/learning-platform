"use client"

import React from 'react'
import { PrimaryCard } from './card'
import { Bookmark, Clock, FileText } from 'lucide-react'
import { Play } from 'lucide-react'
import { Button } from './Button'
import { cn } from './utils'

export const SavedResourceItem = ({ data }: { data: Record<string, any> }) => {
    return (
        <PrimaryCard className='border-2 border-[var(--secondary)] flex flex-col justify-center gap-6 !rounded-lg '>
            {/* heading and course */}
            <div>
                <h3 className='text-xl font-semibold'>{data.title}</h3>
                <p className='text-[var(--primary)] '>{data.course}</p>
            </div>
            {/* category and savded date */}
            <div className='flex justify-between items-center ' >
                <div className='flex items-center justify-center border-1 border-[var(--secondary)] text-sm px-3 py-1 rounded-md '>
                    <span>{data.category}</span>
                </div>
                <div className='bg-[#6a2c9185] !text-white text-sm rounded-md px-3 py-1 flex items-center justify-center' >
                    saved {data.saveDate}
                </div>
            </div>
            {/* button options */}
            <div className='flex justify-between items-center gap-3 mt-auto'>
                <div className='w-full'>
                    <Button className='w-full flex items-center justify-center h-10 !rounded-md'>
                        <FileText size={20} />
                        <span className='ml-2'>Access</span>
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

 