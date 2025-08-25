"use client"

import React from 'react'
import { PrimaryCard } from './card'
import { Clock } from 'lucide-react'
import { Play } from 'lucide-react'
import { Button } from './Button'

const SavedLectures = ({ content }: { content: Record<string, any>[] }) => {
    return (
        <PrimaryCard className='border-2 border-[var(--secondary)] flex flex-col justify-center gap-4'>
            <div>
                <h3>Title</h3>
                <p className='text-[var(--primary)] '>course name is this</p>
            </div>
            <div className='flex justify-between items-center ' >
                <div>
                    <Clock size={15} className='mr-2'/>
                    <span>45 minutes</span>
                </div>
                <div className='bg-[var(--secondary)] text-white px-2 py-1' >
                    saved 2024-01-15
                </div>
             </div>
             <div className='flex justify-between items-center flex-en'>
                <Button>
                    <Play />
                </Button>
             </div>
        </PrimaryCard>
    )
}