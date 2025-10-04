"use client";
import React, { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProtectedRoute } from "@/components/RouteMiddlewares";
import { AssistantRoomLayout } from "./assistantLayoutContext";


export default function AssistantLayout({ children }: { children: React.ReactNode }) {

  const router = useRouter();
  const searchParams = useSearchParams();
  const roomId = searchParams.get('room');
  const tabParam = searchParams.get('tab');

  // set the page title
  useEffect(() => {
    document.title = `${tabParam === 'create' ? "Create your new learning path" : "Solve your doubts"} | Assistant - Quronest`;
  }, [tabParam]);

  return (
    <ProtectedRoute>
      <AssistantRoomLayout>
        {children}
      </AssistantRoomLayout>
    </ProtectedRoute>
  );
};
