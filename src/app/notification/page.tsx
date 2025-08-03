"use client"

import { Button } from "@/components/ui/Button";
import React, { useState, useContext, useRef, useEffect, createContext } from "react";

interface Notification {
  id: number;
  title: string;
  message: string;
  type: string;
  timestamp: string;
  isRead: boolean;
  avatar?: string;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "New Course Available",
    message: "Advanced React Patterns is now available.",
    type: "course",
    timestamp: "2 mins ago",
    isRead: false,
    avatar: "https://i.pravatar.cc/40?img=1"
  },
  {
    id: 2,
    title: "Certificate Earned!",
    message: "You've earned your React Certificate.",
    type: "achievement",
    timestamp: "1 hr ago",
    isRead: false,
    avatar: "https://i.pravatar.cc/40?img=2"
  },
  {
    id: 3,
    title: "Assignment Due",
    message: "Your JS assignment is due tomorrow.",
    type: "system",
    timestamp: "2 days ago",
    isRead: true,
    avatar: "https://i.pravatar.cc/40?img=3"
  }
];

// Create context
const NotificationContext = createContext<{
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  unreadCount: number;
} | null>(null);

// Context Provider
const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <NotificationContext.Provider value={{ notifications, setNotifications, unreadCount }}>
      {children}
    </NotificationContext.Provider>
  );
};

// Custom hook
const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotifications must be used inside NotificationProvider");
  return context;
};

// Notification Panel Component
const NotificationPanel = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { notifications, setNotifications, unreadCount } = useNotifications();
  const unread = notifications.filter(n => !n.isRead);
  const [tab, setTab] = useState<"all" | "unread">("all");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const displayList = tab === "all" ? notifications : unread;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
      <div
        ref={panelRef}
        className="w-full max-w-md h-full bg-secondary  p-4 overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Notifications</h2>
          <button className="text-sm text-blue-500 border p-2 rounded-2xl hover:border-gray-400" onClick={markAllRead}>Mark all read</button>
        </div>

        <div className="flex gap-2 mb-4">
          <Button
            variant={tab === "all" ? "primary" : "secondary"} className="px-3 py-1 rounded"
            onClick={() => setTab("all")}
          >
            All
          </Button>
          <Button
            //@ts-ignore
            variant={tab === "unread" ? "nav" : "nav"} className="px-3 py-1 rounded"
            onClick={() => setTab("unread")}
          >
            Unread ({unreadCount})
          </Button>
        </div>

        {displayList.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">No notifications.</div>
        ) : (
          <div className="space-y-3">
            {displayList.map(n => (
              <div
                key={n.id}
                onClick={() => markAsRead(n.id)}
                className={`p-3 rounded-md cursor-pointer transition ${
                  !n.isRead ? "bg-blue-50" : "hover:bg-primary "
                }`}
              >
                <div className="flex items-start gap-3">
                  <img src={n.avatar} alt="avatar" className="w-10 h-10 rounded-full" />
                  <div className="flex-1">
                    <h4 className={`text-sm font-semibold ${n.isRead ? "text-white" : "text-black"}`}>{n.title}</h4>
                    <p className={`text-sm ${n.isRead ? "text-black":"text-black"}`}>{n.message}</p>
                    <span className="text-xs text-gray-400">{n.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Bell Button + Main App
const NotificationSystem = () => {
  const [open, setOpen] = useState(false);
  const { unreadCount } = useNotifications();

  return (
    <div className="p-6">
      <button
        onClick={() => setOpen(true)}
        className="relative p-2 rounded-full bg-gray-100 text-fuchsia-900 hover:bg-gray-200"
      >
        Notification
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 text-xs bg-red-500 text-white rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      <NotificationPanel isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
};

// Export Full System
const AppWithNotificationSystem = () => (
  <NotificationProvider>
    <NotificationSystem />
  </NotificationProvider>
);

export default AppWithNotificationSystem;
