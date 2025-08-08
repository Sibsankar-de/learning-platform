"use client";

import clsx from "clsx";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import { FaBell, FaBookOpen, FaRegBell } from "react-icons/fa";
import { BsFire } from "react-icons/bs";
import { RiRobot2Fill, RiRobot2Line } from "react-icons/ri";
import { Button } from "./ui/Button";
import { NotificationPanel, useNotifications } from "./NotificationPanel";
import { Bell, Bot, Flame } from "lucide-react";
import { NavOpt } from "./ui/NavOpt";
import Link from "next/link";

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
        <Link href="/" >
          <div className="flex items-center gap-2 justify-center">
            <div>
              <FaBookOpen />
            </div>
            <div>TeachMe!!</div>
          </div>
        </Link>

        {/* Right Side Controls */}
        <div className="flex gap-6 items-center justify-center">
          {/* Start New */}
          <Button className="text-sm px-[20px] py-[10px] max-sm:hidden">
            Start New
          </Button>

          {/* Streak */}
          <Button className="flex items-center gap-2 px-2 !bg-[#77777740] " variant="nav">
            <span className="p-1 rounded-full bg-[#f6a98024]">
              <Flame />
            </span>
            <span className="pr-1">{user.streak}</span>
          </Button>

          {/* AI Assistant */}
          <NavOpt opt="assistant">
            <Bot />
          </NavOpt>

          {/* Notification Button */}
          <Button
            className=" relative"
            variant="nav"
            onClick={() => setIsNotificationOpen(true)}
          >
            <Bell />
            {unreadCount > 0 && (
              <div className="absolute bottom-2 right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-[var(--background)]"></div>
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

