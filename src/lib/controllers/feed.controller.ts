import { NextRequest, NextResponse } from "next/server";
import { asyncHandler } from "../utils/asynchandler";
import { MiddlewareContext } from "../../../types/middleware";
import { Course } from "../models/course.model";
import mongoose from "mongoose";
import { ApiResponse } from "../utils/response-handler";

export const getFeedContents = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { searchParams } = new URL(req.url);
    const filter = searchParams.get('filter');

    // fetch content list based on filter
    const match = { isCompleted: filter === 'completed' };
    const studentObjectId = new mongoose.Types.ObjectId(userId);

    const feedList = await Course.aggregate([
        {
            $match: {
                studentId: studentObjectId,
                ...match
            }
        },
        {
            $project: {
                type: "course",
                _id: 1,
                courseKey: 1,
                studentId: 1,
                title: 1,
                description: 1,
                thumbnail: 1,
                level: 1,
                lastCompletedContent: 1,
                nextContent: 1,
                isCompleted: 1,
                percentCompleted: 1,
                lastActive: 1,
                createdAt: 1,
                updatedAt: 1
            }
        },
        {
            $unionWith: {
                coll: "testseries",
                pipeline: [
                    {
                        $match: {
                            studentId: studentObjectId,
                            ...match
                        }
                    },
                    {
                        $project: {
                            type: "test",
                            _id: 1,
                            testSeriesKey: 1,
                            studentId: 1,
                            title: 1,
                            description: 1,
                            thumbnail: 1,
                            level: 1,
                            lastCompletedContent: 1,
                            nextContent: 1,
                            isCompleted: 1,
                            percentCompleted: 1,
                            lastActive: 1,
                            createdAt: 1,
                            updatedAt: 1
                        }
                    },
                ]
            }
        },
        {
            $addFields: {
                sortDate: {
                    $ifNull: ["$lastCompletedContent.date", "$createdAt"]
                }
            }
        },
        {
            $sort: { sortDate: -1 }
        }
    ]);

    return NextResponse.json(new ApiResponse(200, feedList, "Feed fetched"));
});