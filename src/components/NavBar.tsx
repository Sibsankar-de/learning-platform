"use client"

import clsx from 'clsx'
import { log } from 'console'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { FaBell, FaBookOpen, FaRegBell } from "react-icons/fa";
import { Button } from './ui/button'
import { RiRobot2Fill, RiRobot2Line } from 'react-icons/ri'

export const NavBar = () => {
  // const pathName = usePathname()
  // console.log(pathName);
  // const [urlIsRoot, setUrlIsRoot] = useState<boolean>(true)
  // useEffect(() => {
  //   if (pathName !== '/')
  //     setUrlIsRoot(false)
  // }, [pathName])

   const user = {
    profileImage: '', // user's profile image URL or empty string
    gender: 'male', // 'male' or 'female'
  };

  const profileSrc = user.profileImage
    ? user.profileImage
    : user.gender === 'female'
      ? '/default-female.jpg'
      : '/default-male.jpg';

  const pathname = usePathname();
  const firstSegment = pathname.split("/")[1];

  const isNotificationPage = firstSegment === "notifications";
  const isAssistant = firstSegment === "assistant"; 

   const [showStartNew, setShowStartNew] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setShowStartNew(window.innerWidth > 520);
    };
    handleResize(); // set initial value
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={clsx('flex justify-between items-center bg-transparent border-b-2 border-[var(--secondary)] m-4 px-[10px] pb-[12px]')}>
      {/* Appname & logo */}
      <div className='flex items-center gap-2 justify-center'>
        <div>
          <FaBookOpen />
        </div>
        <div>
          TeachMe!!
        </div>
      </div>
      {/* other-Options */}
      <div className="flex gap-4 item-center justify-center">
        {/* Start New Course */}
        {showStartNew && (
          <Button className='h-[32px] text-sm px-[10px] py-[5px]'>
            Start New
          </Button>
        )}
        {/* streak */}
        {/* Ai assistant */}
        <Button className='h-[32px] w-[32px]'>
          {!isAssistant ? <RiRobot2Line /> : <RiRobot2Fill />  }
        </Button>
        {/* Notification */}
        <Button className='h-[32px] w-[32px]'>
          {!isNotificationPage ? <FaRegBell /> : <FaBell />}
        </Button>
        {/* Profile */}
         <Button className='h-[32px] w-[32px] rounded-full overflow-hidden'>
          <img
            src={profileSrc}
            alt="Profile"
            height={30}
            width={30}
            className='rounded-full'
          />
        </Button>
      </div>
    </div>

  )
}
