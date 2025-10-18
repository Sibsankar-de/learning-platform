import { NextRequest, NextResponse } from "next/server";
import { MonthlyReport } from "../models/report.model";
import { asyncHandler } from "../utils/asynchandler";
import { formatDateStr, getDayDifference, resetTime } from "../utils/formatDate"
import { MiddlewareContext } from "../../../types/middleware";
import { ApiError } from "../utils/error-handler";
import mongoose from "mongoose";
import { ApiResponse } from "../utils/response-handler";

export const addStreakReport = async (date: Date | string, userId: string, content: Record<string, any>, points: number) => {
    if (!date || !userId || !content) return;
    // reset the time part to get only date
    date = resetTime(date);

    const { monthNumber, year, day } = formatDateStr(date);

    // find or create the monthly report
    let monthlyReport = await MonthlyReport.findOne({ userId, year, month: monthNumber });
    // create new if not exist
    if (!monthlyReport) {
        monthlyReport = await MonthlyReport.create({
            userId,
            year,
            month: monthNumber,
            currentStreak: 1,
            lastActiveDate: date
        });
    }

    // check the difference with last streak date
    const dayDifference = getDayDifference(date, monthlyReport.lastActiveDate);
    // incrase the streak for continious
    if (dayDifference === 1) {
        monthlyReport.currentStreak += 1;
        monthlyReport.lastActiveDate = date;
    }
    // otherwise reset streak
    else if (dayDifference !== 0) {
        monthlyReport.currentStreak = 1;
        monthlyReport.lastActiveDate = date;
    }

    // update the streak data
    let streakData = monthlyReport.streakData;
    // find today's data otherwise add new
    const ind = streakData.findIndex((e: any) => resetTime(e.date).toISOString() === resetTime(date).toISOString());
    if (ind !== -1) {
        let todayStreak = streakData[ind];
        const contentList = todayStreak.completedContents.find((e: any) => e.id === content.id);
        if (!contentList) {
            todayStreak.completedContents.push(content);
            todayStreak.counts += 1;
            todayStreak.points += points;
            // add points to total monthly points
            monthlyReport.totalPoints += points;

            streakData[ind] = todayStreak;
        }
    }
    else {
        // add new entry
        streakData.push({
            date: date,
            counts: 1,
            points: points,
            completedContents: [{ ...content }]
        })
    }

    // update the report data
    monthlyReport.streakData = streakData;

    // save the document
    await monthlyReport.save({ validateBeforeSave: false });

    return { streakId: monthlyReport._id };
};

// fetch monthly streaks
export const fetchStreakDataByMonth = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { searchParams } = new URL(req.url);
    const date = searchParams.get('date');

    if (!date) throw new ApiError(400, "Date is Required");
    const { monthNumber, year } = formatDateStr(date);

    // find the object
    const streakObjList = await MonthlyReport.aggregate([
        {
            $match: {
                userId: new mongoose.Types.ObjectId(userId),
                month: monthNumber,
                year
            }
        },
        // create key value pairs of date (ISO string) and counts
        {
            $addFields: {
                streakPairs: {
                    $map: {
                        input: "$streakData",
                        as: "item",
                        in: {
                            k: { $dateToString: { format: "%Y-%m-%dT%H:%M:%S.%LZ", date: "$$item.date", timezone: "UTC" } },
                            v: "$$item.counts"
                        }
                    }
                }
            }
        },
        {
            $addFields: {
                streakDays: { $arrayToObject: "$streakPairs" }
            }
        },
        {
            $project: {
                _id: 1,
                userId: 1,
                month: 1,
                year: 1,
                longestStreak: 1,
                currentStreak: 1,
                lastActiveDate: 1,
                streakDays: 1
            }
        }
    ]);

    let streakObj = streakObjList.length > 0 ? streakObjList[0] : {};
    // check the difference with last streak date
    if (streakObj && streakObj._id) {
        const dayDifference = getDayDifference(date, streakObj?.lastActiveDate);
        if (dayDifference > 1) {
            streakObj.currentStreak = 0;
            await MonthlyReport.findByIdAndUpdate(streakObj?._id, { currentStreak: 0 }, { new: true });
        }
    }


    return NextResponse.json(new ApiResponse(200, streakObj, "Streaks fetched"));
});

// fetch yearly activities
export const getYearlyHeatmapData = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { searchParams } = new URL(req.url);
    const year = searchParams.get('year');

    if (!year) throw new ApiError(400, "Year is Required");

    // find the object
    const activityList = await MonthlyReport.aggregate([
        {
            $match: {
                userId: new mongoose.Types.ObjectId(userId),
                year: Number(year)
            }
        },
        // create key value pairs of date (ISO string) and counts
        {
            $addFields: {
                streakDays: {
                    $map: {
                        input: "$streakData",
                        as: "item",
                        in: {
                            date: { $dateToString: { format: "%Y-%m-%dT%H:%M:%S.%LZ", date: "$$item.date", timezone: "UTC" } },
                            value: "$$item.counts"
                        }
                    }
                }
            }
        },
        {
            $sort: {
                monthNumber: 1
            }
        },
        {
            $project: {
                _id: 1,
                streakDays: 1
            }
        }
    ]);

    // merge all month data
    let heatMapData = [];
    for (const item of activityList) {
        if (item.streakDays)
            heatMapData.push(...item.streakDays);
    }


    return NextResponse.json(new ApiResponse(200, heatMapData, "Streaks fetched"));
});