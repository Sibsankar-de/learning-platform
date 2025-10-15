"use client";

import clsx from "clsx";
import { usePathname, useRouter } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import { Button } from "./ui/Button";
import { NotificationPanel, useNotifications } from "./NotificationPanel";
import { Bell, Bot, Flame, LogIn, NotebookPen } from "lucide-react";
import { NavOpt } from "./ui/NavOpt";
import Link from "next/link";
import { ProfileDropdown } from "./ProfileDropdown";
import { Avatar } from "./ui/avatar";
import { DropDown } from "./ui/dropDown";
import { FireIcon, StreakCalendar } from "./ui/streakCalendar";
import { AuthenticatedContainer } from "./ui/authenticated-container";
import AuthContext from "@/contexts/authcontext";
import { cn } from "./ui/utils";
import axios from "axios";
import { resetTime } from "@/lib/utils/formatDate";
import { Loader } from "./ui/loader";

export const NavBar = () => {

  // handle auth contexts
  const { isAuthenticated } = useContext(AuthContext)!;

  const router = useRouter();
  const pathname = usePathname();

  const { unreadCount } = useNotifications();
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  // Handle profile dropdown state
  const [profileDropdownState, setProfileDropdownState] = useState(false);
  const [streakDropdownState, setStreakDropdownState] = useState(false);

  // handle streak data
  const [streakData, setStreakData] = useState<Record<string, any>>({});
  const [isStreakLoading, setIsStreakLoading] = useState(false);

  // fetch streak data
  useEffect(() => {
    if (!isAuthenticated) return;
    (async () => {
      setIsStreakLoading(true);
      try {
        await axios.get(`/api/report/get-streak?date=${new Date(Date.now())}`)
          .then((res) => {
            const data = res.data.data;
            if (data) setStreakData(data);
          })
      } catch (error) {

      }
      setIsStreakLoading(false);
    })();
  }, [isAuthenticated]);

  const today = resetTime(new Date(Date.now())).toISOString();
  const isTodayStreak = (streakData?.streakDays && streakData?.streakDays[today]) && streakData.streakDays[today] > 0 || false;

  // disable navbar for landing page
  if (pathname.includes('/landing')) return null;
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
              <img src="/quronest-logo.png" alt="Quronest" className="w-10 h-10" />
            </div>
            <span className="text-2xl text-gradient max-sm:hidden">Quronest</span>
          </div>
        </Link>

        {/* Right Side Controls */}
        <div className="flex gap-4 max-sm:gap-2.5 items-center justify-center">

          {/* Authenticated options  */}
          <AuthenticatedContainer>

            {/* Start New */}
            <Button className="text-sm px-[20px] py-[10px] max-sm:hidden border-0" onClick={() => router.push('/assistant?tab=create&mode=course')}>
              Start New
            </Button>

            {/* Streak */}
            <div>
              <Button
                variant="nav"
                className="flex items-center gap-2 !px-2 !bg-[#77777740] "
                onClick={() => setStreakDropdownState(!streakDropdownState)}
              >
                <span>
                  {isTodayStreak
                    ? <FireIcon />
                    : <Flame />
                  }
                </span>
                {isStreakLoading
                  ? <Loader size={15} />
                  : <span className="pr-1">{streakData?.currentStreak || 0}</span>
                }
              </Button>
              <StreakDropdown openState={streakDropdownState} onClose={() => setStreakDropdownState(false)} streakData={streakData} />
            </div>

            {/* AI Assistant */}
            <NavOpt opt="assistant" onClick={() => router.push('/assistant')}>
              <Bot />
            </NavOpt>

          </AuthenticatedContainer>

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
              className={cn("rounded-full overflow-hidden", !isAuthenticated && "bg-[#70707039] !pr-3")}
              variant="nav"
              onClick={(e) => setProfileDropdownState(!profileDropdownState)}
            >
              <Avatar className="h-7.5 w-7.5" />
              {!isAuthenticated && <span>Sign up</span>}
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

const StreakDropdown = ({ openState, onClose, streakData }: { openState: boolean, onClose: () => void, streakData: Record<string, any> }) => (
  <DropDown openState={openState} onClose={onClose} className="!border-0 !bg-transparent !max-w-fit right-20 mt-5">
    <StreakCalendar className="!w-[25em]" streakData={streakData} />
  </DropDown>
);