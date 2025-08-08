"use client";

import clsx from "clsx";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import { FaBell, FaBookOpen, FaRegBell } from "react-icons/fa";
import { BsFire } from "react-icons/bs";
import { RiRobot2Fill, RiRobot2Line } from "react-icons/ri";
import { Button } from "./ui/Button";
import { NotificationPanel, useNotifications } from "./NotificationPanel";

export const NavBar = () => {
  const user = {
    profileImage: "",
    gender: "male",
    streak: 5 // Example streak value
  };

  const router = useRouter();
  const pathname = usePathname();
  const firstSegment = pathname.split("/")[1];

  const profileSrc = user.profileImage
    ? user.profileImage
    : user.gender === "female"
      ? "/default-female.jpg"
      : "/default-male.jpg";

  const isNotificationPage = firstSegment === "notifications";
  const isAssistant = firstSegment === "assistant";

  const { unreadCount } = useNotifications();
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  return (
    <>
      <div
        className={clsx(
          "flex justify-between items-center bg-transparent border-b-2 border-[var(--secondary)] px-[20px] py-[12px] z-30 relative"
        )}
      >
        {/* Logo and App Name */}
        <div className="flex items-center gap-2 justify-center">
          <div>
            <FaBookOpen />
          </div>
          <div>TeachMe!!</div>
        </div>

        {/* Right Side Controls */}
        <div className="flex gap-6 items-center justify-center">
          {/* Start New */}
          <Button className="text-sm px-[20px] py-[10px] max-sm:hidden">
            Start New
          </Button>

          {/* Streak */}
          <Button className="flex items-center gap-1 px-2 " variant="nav">
            {user.streak}
            <BsFire size={20}/>
          </Button>

          {/* AI Assistant */}
          <Button className=" " variant="nav">
            {!isAssistant ? <RiRobot2Line size={24}/> : <RiRobot2Fill size={24}/>}
          </Button>

          {/* Notification Button */}
          <Button
            className=" relative"
            variant="nav"
            onClick={() => setIsNotificationOpen(true)}
          >
            {!isNotificationPage ? <FaRegBell size={24}/> : <FaBell size={24}/>}
            {unreadCount > 0 && (
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>
            )}
          </Button>

          {/* Profile */}
          <Button
            className=" rounded-full overflow-hidden"
            variant="nav"
          >
            <img
              src={profileSrc}
              alt="Profile"
              height={30}
              width={30}
              onClick={() => router.push("/profile")}
              className="rounded-full"
            />
          </Button>
        </div>
      </div>

      {/* Notification Panel */}
      <NotificationPanel
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
      />
    </>
  );
};

