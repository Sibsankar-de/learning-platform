"use client";

import React, { useState, useRef, useEffect, createContext, useContext } from "react";
import { Button } from "./ui/Button";
import { Tooltip } from "react-tooltip";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import {
  Bell,
  X,
  Check,
  CheckCheck,
  BookOpen,
  Award,
  MessageCircle,
  Clock,
  CircleX,
  Key,
} from "lucide-react";
import { ToggleNav } from "./ui/toggleNav";
import Toggle from "./ui/toggle";

interface Notification {
  id: number;
  title: string;
  message: string;
  type: "course" | "achievement" | "message" | "system";
  timestamp: string;
  isRead: boolean;
  avatar?: string;
  actionUrl?: string;
}

// Mock notifications data
const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "New Course Available",
    message: "Advanced React Patterns course is now available for enrollment.",
    type: "course",
    timestamp: "2 minutes ago",
    isRead: false,
    avatar: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=40&h=40&fit=crop"
  },
  {
    id: 2,
    title: "Certificate Earned!",
    message: "Congratulations! You've earned your React Developer Certificate.",
    type: "achievement",
    timestamp: "1 hour ago",
    isRead: false,
    avatar: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=40&h=40&fit=crop"
  },
  {
    id: 3,
    title: "New Discussion Reply",
    message: "John Smith replied to your question in React Fundamentals.",
    type: "message",
    timestamp: "3 hours ago",
    isRead: false,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop"
  },
  {
    id: 4,
    title: "Assignment Due Soon",
    message: "Your JavaScript project assignment is due in 2 days.",
    type: "system",
    timestamp: "1 day ago",
    isRead: true,
    avatar: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=40&h=40&fit=crop"
  },
  {
    id: 5,
    title: "Course Completed",
    message: "You've successfully completed the Node.js Masterclass course!",
    type: "achievement",
    timestamp: "2 days ago",
    isRead: true,
    avatar: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=40&h=40&fit=crop"
  },
  {
    id: 6,
    title: "Study Group Invitation",
    message: "You've been invited to join the React Study Group.",
    type: "message",
    timestamp: "3 days ago",
    isRead: true,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b2e5?w=40&h=40&fit=crop"
  }
];

// Create a context for notifications
interface NotificationContextType {
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  unreadCount: number;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

// Provider component
export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <NotificationContext.Provider value={{ notifications, setNotifications, unreadCount }}>
      {children}
    </NotificationContext.Provider>
  );
}

// Hook to use notifications
export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationPanel({ isOpen, onClose }: NotificationPanelProps) {
  const { notifications, setNotifications, unreadCount } = useNotifications();
  const panelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const unreadNotifications = notifications.filter(n => !n.isRead);

  useEffect(() => {
    const panel = panelRef.current;
    const overlay = overlayRef.current;

    if (!panel || !overlay) return;

    if (isOpen) {
      overlay.style.display = 'block';
      panel.style.display = 'block';
      overlay.offsetHeight;
      panel.offsetHeight;
      overlay.classList.add('animate-in');
      panel.classList.add('slide-in-from-right');
      overlay.style.opacity = '1';
      panel.style.transform = 'translateX(0)';
      panel.style.opacity = '1';
    } else {
      overlay.classList.remove('animate-in');
      panel.classList.remove('slide-in-from-right');
      panel.style.transform = 'translateX(100%)';
      panel.style.opacity = '0';
      overlay.style.opacity = '0';
      setTimeout(() => {
        overlay.style.display = 'none';
        panel.style.display = 'none';
      }, 300);
    }
  }, [isOpen]);

  const handleMarkAsRead = (id: number) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );

  const handleMarkAllAsRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));





  const notificationTabs = [
    {
      key: "all",
      value: "All",
      count: notifications.length,
    },
    {
      key: "unread",
      value: "Unread",
      count: unreadCount,
    }
  ];
  const [notificationTab, setNotificationTab] = useState<string>("all")

  return (
    <>
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 opacity-0"
        style={{ display: 'none' }}
        onClick={onClose}
      />

      <div
        ref={panelRef}
        className="fixed top-0 right-0 h-full w-full sm:w-[80%] md:w-[70%] lg:max-w-md bg-background border-l border-border z-50 shadow-2xl transition-all duration-300 ease-out opacity-0"
        style={{ display: 'none', transform: 'translateX(100%)' }}
      >
        <Card className="h-full rounded-none border-0">
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle className="flex -2 items-center gap-3">
                <Bell className="w-5 h-5 text-primary" />
                Notifications
                {unreadCount > 0 && (
                  <Badge variant="destructive" >
                    {unreadCount}
                  </Badge>
                )}
                {unreadCount > 0 && (
                  <React.Fragment>
                    <Button
                      variant="outline"
                      onClick={handleMarkAllAsRead}
                      className="w-fit"
                    >
                      <span
                        data-tooltip-id="notification-tooltip"
                        data-tooltip-content="Mark All Read"
                        className="flex"
                      >
                        <CheckCheck className="w-4 h-4 mr-2" />
                      </span>
                    </Button>
                    <Tooltip
                      id="notification-tooltip"
                      place="bottom"
                      delayShow={500}
                    />
                  </React.Fragment>
                )}
              </CardTitle>
              <Button
                variant="secondary"
                className="!p-0 h-8 w-8 justify-center"
                onClick={onClose}
              >
                <X size={15} />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-0 h-[calc(100vh-120px)] overflow-y-auto">
            {/* notification toggle */}
            <div className="px-2 sm:px-4 mb-4">
              <Toggle
                tabList={notificationTabs}
                activeTab={notificationTab}
                onToggle={(e) => setNotificationTab(e)}
                className="w-full sm:w-[80%] md:w-[60%] lg:w-[50%] mx-auto"
              />
            </div>

            {/* Notifications list */}
            {notifications.length > 0 ? (
              <div className="divide-y divide-border">
                {notifications.map((notification) => (
                  <NotificationItem key={notification.id} notification={notification} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-32 text-center p-4">
                <Bell className="w-8 h-8 text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  No notifications yet
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <Tooltip
        id="notification-tooltip"
        place="bottom"
        delayShow={1000}
      />
    </>
  );
}

const NotificationItem = ({ notification }: { notification: Notification }) => {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "course": return <BookOpen className="w-6 h-6 text-blue-500" />;
      case "achievement": return <Award className="w-6 h-6 text-yellow-500" />;
      case "message": return <MessageCircle className="w-6 h-6 text-green-500" />;
      case "system": return <Clock className="w-6 h-6 text-gray-500" />;
      default: return <Bell className="w-6 h-6 text-primary" />;
    }
  };
  return (
    <div
      className={`p-4 border-l-4 hover:bg-muted/50 cursor-pointer transition-colors ${!notification.isRead ? 'border-l-primary bg-primary/5' : 'border-l-transparent'
        }`}
    >
      <div className="flex items-start space-x-3">
        <div className="relative">
          
            <div className="flex items-center justify-center w-14 h-14 bg-muted rounded-full">
              {getNotificationIcon(notification.type)}
            </div>
          
          {!notification.isRead && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-background"></div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <h4 className={`text-sm ${!notification.isRead ? 'font-medium' : 'font-normal'}`}>
              {notification.title}
            </h4>
          </div>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {notification.message}
          </p>
          <div className="flex items-center mt-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3 mr-1" />
            {notification.timestamp}
          </div>
        </div>
      </div>
    </div>
  );
}



