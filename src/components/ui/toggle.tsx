"use client"

import React, { useEffect, useRef, useState } from 'react'
import { cn } from './utils';

const Toggle = ({ activeTab, tabList, className, onToggle }: { activeTab: string, tabList: Record<string, any>[], className?: string, onToggle: (param: string) => void }) => {
    const [tab, setTab] = useState<string>(activeTab);
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const boxRef = useRef<HTMLDivElement>(null);
    const [silderWidth, setSliderWidth] = useState(0);
    const [sliderLeft, setSliderLeft] = useState(0);

    // handle resize
    const [resizeState, setResizeState] = useState(false);
    useEffect(() => {
        const handleResize = () => {
            setResizeState(prev => !prev);
        };
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        if (boxRef.current) {
            const width = boxRef.current.clientWidth / tabList.length;
            setSliderWidth(width);
            setSliderLeft(activeIndex * width);
        }
    }, [tabList, resizeState]);

    // handle active tab
    useEffect(()=>{
        if (tab !== activeTab){
            setTab(activeTab);
        }
    }, [activeTab]);

    // toogle handler
    const handleToogle = (index: number = 0, key: string) => {
        const left = Math.abs(index) * silderWidth;
        setSliderLeft(left);
        setActiveIndex(index);
        setTab(key);
        onToggle(key);
    };

    return (
        // {/* toggle */}
        <div className={cn(`relative grid grid-cols-${tabList.length} mt-1 z-1 bg-[var(--secondary-transparent)] rounded-xl`, className)} ref={boxRef}>
            {tabList.map((option, index) => (
                <button
                    key={index}
                    onClick={() => handleToogle(index, option.key)}
                    className={cn(`px-4 py-2 text-md transition-all duration-300 w-full cursor-pointer rounded-xl`, ` hover:bg-[var(--secondary)]`, tab === option.key && "!text-white !bg-transparent"
                    )}
                >
                    {option.value}
                </button>
            ))}
            <div className='absolute top-0 bg-[var(--primary)] h-full rounded-xl scale-y-105 -z-1 transition-all duration-300' style={{ width: `${silderWidth}px`, left: sliderLeft }}></div>
            <div className='h-full w-full border-1 border-[var(--secondary)] top-0 left-0 absolute -z-2 rounded-xl'></div>
        </div>
    )
};

export default Toggle;
