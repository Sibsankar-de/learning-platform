"use client";
import React, { createContext, useEffect, useState } from "react";
import { Plus, Menu } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/card";
import { ScrollArea } from "../../components/ui/scroll-area";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/components/ui/utils";
import { Loader } from "@/components/ui/loader";
import { ProtectedRoute } from "@/components/RouteMiddlewares";

interface AssistantRoomContextType {
  currentRoom: Record<string, any> | null;
  setCurrentRoom: (room: Record<string, any> | null) => void;
  roomList: Record<string, any>[] | null;
  setRoomList: (roomList: Record<string, any>[] | null) => void;
  roomFetchState: boolean;
  setRoomFetchState: (val: boolean) => void;
}

const AssistantRoomContext = createContext<AssistantRoomContextType | undefined>(undefined);

export default function AssistantLayout({ children }: { children: React.ReactNode }) {

  const router = useRouter();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // fetch rooms
  const [roomList, setRoomList] = useState<Record<string, any>[] | null>(null);
  const [currentRoom, setCurrentRoom] = useState<Record<string, any> | null>(null);
  const [roomFetchState, setRoomFetchState] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        await axios.get('/api/assistant/get-rooms')
          .then(res => {
            const list = res.data.data;
            setRoomList(list);
          })
      } catch (error) {

      }
    })();
  }, [roomFetchState]);

  // set current room
  const searchParams = useSearchParams();
  const roomId = searchParams.get('room');
  const tabParam = searchParams.get('tab');

  useEffect(() => {
    if (roomId && roomList) {
      const findRoom = roomList.find(e => e._id === roomId);
      if (findRoom) {
        setCurrentRoom(findRoom);
      }
    }
  }, [roomId, roomList]);


  // set the page title
  useEffect(() => {
    document.title = `${tabParam === 'course' ? "Create your new learning path" : "Solve your doubts"} | Assistant - Quronest`;
  }, [tabParam]);

  return (
    <ProtectedRoute>
      <div className={`min-h-screen bg-background flex transition-all duration-300`}>
        {/* Sidebar */}
        <div className={`fixed lg:sticky top-[62px] left-0 z-50 h-[calc(100vh-62px)] transition-all duration-300 flex flex-col shrink-0 overflow-x-hidden ${sidebarCollapsed ? "w-0" : "w-[100vw] sm:w-64 md:w-80"} bg-[var(--card)]`}>

          {!sidebarCollapsed && (
            <React.Fragment>
              {/* Top Controls (Menu + Plus aligned) */}
              <div className="flex items-center gap-2 p-3 py-5">
                <Button variant="outline" className="h-10" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
                  <Menu className="w-5 h-5" />
                </Button>
                {/* New Chat Button (without plus) */}
                <Button className="justify-center w-full h-10" onClick={() => router.push('/assistant?tab=assistant')}>
                  <Plus className="w-5 h-5" />
                  <span>New Chat</span>
                </Button>
              </div>

              {/* Sidebar Content */}
              <ScrollArea className="flex-1 px-2">
                <div className="space-y-2">
                  <div className="text-[var(--text-light)] ml-2">Activities</div>
                  {roomList === null &&
                    <div className="flex items-center justify-center gap-2 mt-10">
                      <Loader size={15} />
                      <span className="text-[var(--text-light)]">Loading activities...</span>
                    </div>
                  }
                  {roomList?.map((room, index) => (
                    <Card
                      key={index}
                      className={cn(
                        "p-3 cursor-pointer border-0 hover:bg-primary/10 bg-[var(--primary-transparent)] transition-colors",
                        (roomId && room._id === currentRoom?._id) && "bg-primary/10"
                      )}
                      onClick={() => {
                        setCurrentRoom(room);
                        router.push(`/assistant?tab=${room.roomType}&room=${room._id}`);
                      }}
                    >
                      <h3 className="text-sm font-medium line-clamp-1">
                        {room.title}
                      </h3>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </React.Fragment>
          )}
        </div>

        <div className="w-full flex flex-col">
          {/* Top Controls (Menu + Plus aligned) */}
          {sidebarCollapsed &&
            <div className="flex items-center gap-2 bg-background w-full p-2 fixed top-[62px] z-30">
              <Button variant="outline" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
                <Menu className="w-5 h-5" />
              </Button>

              {/* Plus visible only in collapsed */}
              <Button variant="outline" onClick={() => router.push(`/assistant`)}>
                <Plus className="w-5 h-5" />
              </Button>
            </div>
          }

          {/* Overlay for mobile when sidebar open */}
          {isSidebarOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-10 lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}

          {/* Main Content */}
          <AssistantRoomContext.Provider value={{ setRoomList, currentRoom, setCurrentRoom, roomList, roomFetchState, setRoomFetchState }}>
            <div className="flex-1">
              {children}
            </div>
          </AssistantRoomContext.Provider>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export { AssistantRoomContext };
