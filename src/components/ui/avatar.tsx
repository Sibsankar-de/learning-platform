"use client";

import React, { useContext, useEffect, useState } from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { cn } from "./utils";
import AuthContext from "@/contexts/authcontext";
import { Loader } from "./loader";

export function Avatar({ className, src }: { className?: string, src?: string | null }) {
  const { user, isAuthenticated } = useContext(AuthContext)!;
  const [profileSrc, setProfileSrc] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated && !user) {
      setProfileSrc(null);
      return;
    }
    const imgSrc = src
      ? src
      : user?.avatar
        ? user.avatar
        : user?.gender === "female"
          ? "/default-female.jpg"
          : "/default-male.jpg";

    setProfileSrc(imgSrc);

  }, [user, isAuthenticated]);

  return (
    (profileSrc)
      ? <div className="flex"><img src={profileSrc} alt="" className={cn('w-10 h-10 rounded-full', className)} draggable={false} /></div>
      : <div className={cn('w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center', className)}>
        <Loader size={20} />
      </div>
  );
}
