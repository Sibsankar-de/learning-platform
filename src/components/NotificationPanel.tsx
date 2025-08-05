"use client";

import { useState, useRef, useEffect, createContext, useContext } from "react";
import { Button } from "./ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Bell,
  X,
  Check,
  CheckCheck,
  BookOpen,
  Award,
  MessageCircle,
  Clock,
} from "lucide-react";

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

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "course": return <BookOpen className="w-4 h-4 text-blue-500" />;
      case "achievement": return <Award className="w-4 h-4 text-yellow-500" />;
      case "message": return <MessageCircle className="w-4 h-4 text-green-500" />;
      case "system": return <Clock className="w-4 h-4 text-gray-500" />;
      default: return <Bell className="w-4 h-4 text-primary" />;
    }
  };

  const NotificationItem = ({ notification }: { notification: Notification }) => (
    <div
      className={`p-4 border-l-4 hover:bg-muted/50 cursor-pointer transition-colors ${
        !notification.isRead ? 'border-l-primary bg-primary/5' : 'border-l-transparent'
      }`}
      onClick={() => !notification.isRead && handleMarkAsRead(notification.id)}
    >
      <div className="flex items-start space-x-3">
        <div className="relative">
          {notification.avatar ? (
            <Avatar className="h-10 w-10">
              <AvatarImage src={notification.avatar} />
              <AvatarFallback>{getNotificationIcon(notification.type)}</AvatarFallback>
            </Avatar>
          ) : (
            <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-full">
              {getNotificationIcon(notification.type)}
            </div>
          )}
          {!notification.isRead && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-background"></div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <h4 className={`text-sm ${!notification.isRead ? 'font-medium' : 'font-normal'}`}>
              {notification.title}
            </h4>
            {!notification.isRead && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-muted-foreground hover:text-foreground"
                onClick={(e) => {
                  e.stopPropagation();
                  handleMarkAsRead(notification.id);
                }}
              >
                <Check className="w-3 h-3" />
              </Button>
            )}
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
        className="fixed top-0 right-0 h-full w-full max-w-md bg-background border-l border-border z-50 shadow-2xl transition-all duration-300 ease-out opacity-0"
        style={{ display: 'none', transform: 'translateX(100%)' }}
      >
        <Card className="h-full rounded-none border-0">
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                Notifications
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {unreadCount}
                  </Badge>
                )}
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="h-8 w-8"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {unreadCount > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleMarkAllAsRead}
                className="w-fit"
              >
                <CheckCheck className="w-4 h-4 mr-2" />
                Mark All Read
              </Button>
            )}
          </CardHeader>

          <CardContent className="p-0 h-[calc(100vh-120px)]">
            <Tabs defaultValue="all" className="h-full">
              <div className="border-b border-border px-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="all" className="text-sm">
                    All Notifications
                  </TabsTrigger>
                  <TabsTrigger value="unread" className="text-sm">
                    Unread ({unreadCount})
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* All Notifications */}
              <TabsContent value="all" className="h-full mt-0 overflow-y-auto px-2">
                {notifications.length > 0 ? (
                  <div className="divide-y divide-border">
                    {notifications.map((notification) => (
                      <NotificationItem key={notification.id} notification={notification} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-32 text-center p-4">
                    <Bell className="w-8 h-8 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">No notifications yet</p>
                  </div>
                )}
              </TabsContent>

              {/* Unread Notifications */}
              <TabsContent value="unread" className="h-full mt-0 overflow-y-auto px-2">
                {unreadNotifications.length > 0 ? (
                  <div className="divide-y divide-border">
                    {unreadNotifications.map((notification) => (
                      <NotificationItem key={notification.id} notification={notification} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-32 text-center p-4">
                    <CheckCheck className="w-8 h-8 text-green-500 mb-2" />
                    <p className="text-sm text-muted-foreground">All caught up!</p>
                    <p className="text-xs text-muted-foreground mt-1">No unread notifications</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </>
  );
}





// if the above code doesnt work then go for this .. This was the previous page.tsx make it a component and then continue 


// "use client"

// import { Button } from "@/components/ui/Button";
// import React, { useState, useContext, useRef, useEffect, createContext } from "react";

// interface Notification {
//   id: number;
//   title: string;
//   message: string;
//   type: string;
//   timestamp: string;
//   isRead: boolean;
//   avatar?: string;
// }

// const initialNotifications: Notification[] = [
//   {
//     id: 1,
//     title: "New Course Available",
//     message: "Advanced React Patterns is now available.",
//     type: "course",
//     timestamp: "2 mins ago",
//     isRead: false,
//     avatar: "https://i.pravatar.cc/40?img=1"
//   },
//   {
//     id: 2,
//     title: "Certificate Earned!",
//     message: "You've earned your React Certificate.",
//     type: "achievement",
//     timestamp: "1 hr ago",
//     isRead: false,
//     avatar: "https://i.pravatar.cc/40?img=2"
//   },
//   {
//     id: 3,
//     title: "Assignment Due",
//     message: "Your JS assignment is due tomorrow.",
//     type: "system",
//     timestamp: "2 days ago",
//     isRead: true,
//     avatar: "https://i.pravatar.cc/40?img=3"
//   }
// ];

// // Create context
// const NotificationContext = createContext<{
//   notifications: Notification[];
//   setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
//   unreadCount: number;
// } | null>(null);

// // Context Provider
// const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
//   const [notifications, setNotifications] = useState(initialNotifications);
//   const unreadCount = notifications.filter(n => !n.isRead).length;

//   return (
//     <NotificationContext.Provider value={{ notifications, setNotifications, unreadCount }}>
//       {children}
//     </NotificationContext.Provider>
//   );
// };

// // Custom hook
// const useNotifications = () => {
//   const context = useContext(NotificationContext);
//   if (!context) throw new Error("useNotifications must be used inside NotificationProvider");
//   return context;
// };

// // Notification Panel Component
// const NotificationPanel = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
//   const { notifications, setNotifications, unreadCount } = useNotifications();
//   const unread = notifications.filter(n => !n.isRead);
//   const [tab, setTab] = useState<"all" | "unread">("all");
//   const panelRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
//         onClose();
//       }
//     };
//     if (isOpen) document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [isOpen]);

//   const markAsRead = (id: number) => {
//     setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
//   };

//   const markAllRead = () => {
//     setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
//   };

//   const displayList = tab === "all" ? notifications : unread;

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
//       <div
//         ref={panelRef}
//         className="w-full max-w-md h-full bg-secondary  p-4 overflow-y-auto"
//       >
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-lg font-bold">Notifications</h2>
//           <button className="text-sm text-blue-500 border p-2 rounded-2xl hover:border-gray-400" onClick={markAllRead}>Mark all read</button>
//         </div>

//         <div className="flex gap-2 mb-4">
//           <Button
//             variant={tab === "all" ? "primary" : "secondary"} className="px-3 py-1 rounded"
//             onClick={() => setTab("all")}
//           >
//             All
//           </Button>
//           <Button
//             //@ts-ignore
//             variant={tab === "unread" ? "nav" : "nav"} className="px-3 py-1 rounded"
//             onClick={() => setTab("unread")}
//           >
//             Unread ({unreadCount})
//           </Button>
//         </div>

//         {displayList.length === 0 ? (
//           <div className="text-center text-gray-500 mt-8">No notifications.</div>
//         ) : (
//           <div className="space-y-3">
//             {displayList.map(n => (
//               <div
//                 key={n.id}
//                 onClick={() => markAsRead(n.id)}
//                 className={`p-3 rounded-md cursor-pointer transition ${
//                   !n.isRead ? "bg-blue-50" : "hover:bg-primary "
//                 }`}
//               >
//                 <div className="flex items-start gap-3">
//                   <img src={n.avatar} alt="avatar" className="w-10 h-10 rounded-full" />
//                   <div className="flex-1">
//                     <h4 className={`text-sm font-semibold ${n.isRead ? "text-white" : "text-black"}`}>{n.title}</h4>
//                     <p className={`text-sm ${n.isRead ? "text-black":"text-black"}`}>{n.message}</p>
//                     <span className="text-xs text-gray-400">{n.timestamp}</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // Bell Button + Main App
// const NotificationSystem = () => {
//   const [open, setOpen] = useState(false);
//   const { unreadCount } = useNotifications();

//   return (
//     <div className="p-6">
//       <button
//         onClick={() => setOpen(true)}
//         className="relative p-2 rounded-full bg-gray-100 text-fuchsia-900 hover:bg-gray-200"
//       >
//         Notification
//         {unreadCount > 0 && (
//           <span className="absolute -top-1 -right-1 w-4 h-4 text-xs bg-red-500 text-white rounded-full flex items-center justify-center">
//             {unreadCount}
//           </span>
//         )}
//       </button>

//       <NotificationPanel isOpen={open} onClose={() => setOpen(false)} />
//     </div>
//   );
// };

// // Export Full System
// const AppWithNotificationSystem = () => (
//   <NotificationProvider>
//     <NotificationSystem />
//   </NotificationProvider>
// );

// export default AppWithNotificationSystem;
