"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { cn } from "./utils";

export function Avatar({ className, src }: { className?: string, src?: string }) {
  const user = {
    gender: "male"
  }
  const profileSrc = src
    ? src
    : user.gender === "female"
      ? "/default-female.jpg"
      : "/default-male.jpg";
  return (
    <img src={profileSrc} alt="" className={cn('w-10 h-10 rounded-full', className)} draggable={false} />
  );
}

// function AvatarImage({
//   className,
//   ...props
// }: React.ComponentProps<typeof AvatarPrimitive.Image>) {
//   return (
//     <AvatarPrimitive.Image
//       data-slot="avatar-image"
//       className={cn("aspect-square size-full", className)}
//       {...props}
//     />
//   );
// }

// function AvatarFallback({
//   className,
//   ...props
// }: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
//   return (
//     <AvatarPrimitive.Fallback
//       data-slot="avatar-fallback"
//       className={cn(
//         "bg-muted flex size-full items-center justify-center rounded-full",
//         className,
//       )}
//       {...props}
//     />
//   );
// }

// export { Avatar, AvatarImage, AvatarFallback };
