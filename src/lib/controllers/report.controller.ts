import { MonthlyReport } from "../models/report.model";
import { formatDateStr, getDayDifference, resetTime } from "../utils/formatDate"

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
    const ind = streakData.findIndex((e: any) => resetTime(e.date) === resetTime(date));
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
            completedContents: [{ ...content }]
        })
    }

    // update the report data
    monthlyReport.streakData = streakData;

    // save the document
    await monthlyReport.save({ validateBeforeSave: false });

    return { streakId: monthlyReport._id };

}