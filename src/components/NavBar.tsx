"use client";

import clsx from "clsx";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import { Button } from "./ui/Button";
import { NotificationPanel, useNotifications } from "./NotificationPanel";
import { Bell, Bot, Flame, LogIn, NotebookPen } from "lucide-react";
import { NavOpt } from "./ui/NavOpt";
import Link from "next/link";
import { ProfileDropdown } from "./ProfileDropdown";
import { Avatar } from "./ui/avatar";
import { DropDown } from "./ui/dropDown";
import { StreakCalendar } from "./ui/streakCalendar";

export const NavBar = () => {
  const user = {
    profileImage: "",
    userName: "mr_sde",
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

  // Handle profile dropdown state
  const [profileDropdownState, setProfileDropdownState] = useState(false);
  const [streakDropdownState, setStreakDropdownState] = useState(false);

  return (
    <>
      <div
        className={clsx(
          "flex justify-between items-center border-b-2 border-[var(--accent)] px-[20px] py-[12px] z-50 sticky top-0 backdrop-blur-[20px] bg-[var(--drop)] h-[62px]",
        )}
      >
        {/* Logo and App Name */}
        <Link href="/" >
          <div className="flex items-center gap-2 justify-center">
            <div>
              <NotebookPen />
            </div>
            <div>TeachMe!!</div>
          </div>
        </Link>

        {/* Right Side Controls */}
        <div className="flex gap-4 max-sm:gap-2.5 items-center justify-center">

          {/* Start New */}
          <Button className="text-sm px-[20px] py-[10px] max-sm:hidden border-0">
            Start New
          </Button>

          {/* Streak */}
          <div>
            <Button
              variant="nav"
              className="flex items-center gap-2 !px-2 !bg-[#77777740] "
              onClick={() => setStreakDropdownState(!streakDropdownState)}
            >
              <span className="">
                <Flame />
              </span>
              <span className="pr-1">{user.streak}</span>
            </Button>
            <StreakDropdown openState={streakDropdownState} onClose={() => setStreakDropdownState(false)} />
          </div>

          {/* Login Button */}
          {/* <Button 
                variant="outline" 
                className="border-primary/20 hover:bg-primary/5 text-primary"
                onClick={() => router.push("/auth")}
              >
                <LogIn className="w-4 h-4 mr-2" />
                Login
              </Button> */}

          {/* AI Assistant */}
          <NavOpt opt="assistant" onClick={() => router.push('/assistant')}>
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
          <div>
            <Button
              className=" rounded-full overflow-hidden"
              variant="nav"
              onClick={(e) => setProfileDropdownState(!profileDropdownState)}
            >
              <Avatar className="h-7.5 w-7.5" />
            </Button>
            <ProfileDropdown openState={profileDropdownState} onClose={() => setProfileDropdownState(false)} />
          </div>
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

const StreakDropdown = ({ openState, onClose }: { openState: boolean, onClose: () => void }) => (
  <DropDown openState={openState} onClose={onClose} className="!border-0 !bg-transparent !max-w-fit right-20 mt-5">
    <StreakCalendar className="!w-[25em]" />
  </DropDown>
);