"use client";

import React from 'react'

const preferencesPage = () => {
    return (
        <div className='flex flex-col items-center w-full h-fit'>
            {/* lecture preferences */}
            <div className='flex flex-col justify-center w-full h-fit p-4 bg-[var(--card)] rounded-lg'>
                <div>
                    <h2 className="text-lg font-semibold text-[var(--foreground)]">Lecture Preferences</h2>
                    <p className="text-sm text-[var(--primary)] mb-6">
                        Customize your learning experience
                    </p>
                </div>
                {/* preferred audio language */}
                {/* difficulty level */}
                {/* autoplay videos */}
            </div>
        </div>
    )
}
export default preferencesPage;