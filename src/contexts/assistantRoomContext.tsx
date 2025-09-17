"use client";

import axios from 'axios';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { createContext, useEffect, useState } from 'react'

interface AssistantRoomContextType {
    currentRoom: Record<string, any> | null;
    setCurrentRoom: (room: Record<string, any> | null) => void;
    roomList: Record<string, any>[] | null;
    setRoomList: (roomList: Record<string, any>[] | null) => void;
    roomFetchState: boolean;
    setRoomFetchState: (val: boolean) => void;
}

const AssistantRoomContext = createContext<AssistantRoomContextType | undefined>(undefined);

export const AssistantRoomProvider = ({ children }: { children: React.ReactNode }) => {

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
    return (
        <AssistantRoomContext.Provider value={{ setRoomList, currentRoom, setCurrentRoom, roomList, roomFetchState, setRoomFetchState }}>
            {children}
        </AssistantRoomContext.Provider>
    )
};

export default AssistantRoomContext;
