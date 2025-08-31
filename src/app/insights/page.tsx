"use client"

import { StreakCalendar } from '@/components/ui/streakCalendar'
import React from 'react'

export default function InsightPage() {
  return (
    <div className='mt-4'>
        <StreakCalendar streakDays={[1,2,4,5,7,8,9,10]}/>
    </div>
  )
}
