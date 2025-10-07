import mongoose from "mongoose";
import { ChatMessage, ChatRoom } from "../models/assistant.model";
import { asyncHandler } from "../utils/asynchandler";
import { ApiError } from "../utils/error-handler";
import { NextRequest, NextResponse } from "next/server";
import { ApiResponse } from "../utils/response-handler";
import { MiddlewareContext } from "../../../types/middleware";

// fetch room messages
export const getRoomMessages = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { searchParams } = new URL(req.url);
    const roomId = searchParams.get('roomId');

    if (!roomId) throw new ApiError(400, "Roomid is required");

    const messages = await ChatMessage.aggregate([
        {
            $match: {
                roomId: new mongoose.Types.ObjectId(roomId),
                userId: new mongoose.Types.ObjectId(userId)
            }
        },
        {
            $sort: {
                createdAt: 1
            }
        }
    ]);

    return NextResponse.json(new ApiResponse(200, messages, "Room chats fetched"));
});

// fetch room list
export const getRooms = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;

    const rooms = await ChatRoom.aggregate([
        {
            $match: {
                userId: new mongoose.Types.ObjectId(userId)
            }
        },
        {
            $sort: {
                updatedAt: -1
            }
        }
    ]);

    return NextResponse.json(new ApiResponse(200, rooms, "Rooms fetched"));
});

// remove a room
export const removeRoom = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { roomId } = await req.json();

    if (!roomId) throw new ApiError(400, "Room id is required");

    // delete the room
    await ChatRoom.findOneAndDelete({ _id: roomId, userId });

    return NextResponse.json(new ApiResponse(200, {}, "Room removed"));
});