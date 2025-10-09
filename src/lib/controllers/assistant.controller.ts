import mongoose from "mongoose";
import { ChatMessage, ChatRoom } from "../models/assistant.model";
import { asyncHandler } from "../utils/asynchandler";
import { ApiError } from "../utils/error-handler";
import { NextRequest, NextResponse } from "next/server";
import { ApiResponse } from "../utils/response-handler";
import { MiddlewareContext } from "../../../types/middleware";
import { Course } from "../models/course.model";
import { TestSeries } from "../models/testSeries.model";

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

// get list of contents
export const getContentList = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;

    const studentId = new mongoose.Types.ObjectId(userId);
    const contents = await Course.aggregate([
        {
            $match: {
                studentId
            }
        },
        {
            $project: {
                type: "course",
                _id: 1,
                title: 1,
                createdAt: 1,
                updatedAt: 1
            }
        },
        {
            $unionWith: {
                coll: 'testseries',
                pipeline: [
                    {
                        $match: {
                            studentId
                        }
                    },
                    {
                        $project: {
                            type: "test",
                            _id: 1,
                            title: 1,
                            createdAt: 1,
                            updatedAt: 1
                        }
                    }
                ]
            }
        },
        {
            $sort: {
                createdAt: -1
            }
        }
    ]);

    return NextResponse.json(new ApiResponse(200, contents, "Content list fetched"));
});

// get content by id
export const getContent = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { searchParams } = new URL(req.url);
    const contentId = searchParams.get('id');
    const contentType = searchParams.get('type');

    if (!contentId || !contentType) throw new ApiError(200, "Id and type is required");

    let content;
    if (contentType === 'course')
        content = await Course.findOne({ studentId: userId, _id: contentId }).select("courseMap title _id");
    else
        content = await TestSeries.findOne({ studentId: userId, _id: contentId }).select("testMap title _id");

    return NextResponse.json(new ApiResponse(200, content, "Content fetched"));
});