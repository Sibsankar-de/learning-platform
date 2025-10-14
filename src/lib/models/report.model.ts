import mongoose, { models, Schema } from "mongoose";

const streakSchema = new Schema({
    day: {
        type: Date,
        default: Date.now()
    },
    counts: {
        type: Number,
        default: 0
    },
    completedContents: {
        type: Array
    }
}, { _id: false })

const monthlyReportSchema = new Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    month: {
        type: Number,
        required: true
    },
    earnedPoints: {
        type: Number,
        default: 0
    },
    completedContents: {
        courses: {
            type: Number,
            default: 0
        },
        testSerieses: {
            type: Number,
            default: 0
        }
    },
    streakData: streakSchema,
    currentStreak: {
        type: Number,
        default: 0
    },
    longestStreak: {
        type: Number,
        default: 0
    },
    lastActiveDate: {
        type: Date,
        default: Date.now()
    }

}, { timestamps: true });

// setting devmode
if (process.env.NODE_ENV === 'development' && models.MonthlyReport) {
    delete models.MonthlyReport;
}

const MonthlyReport = models.MonthlyReport || mongoose.model('MonthlyReport', monthlyReportSchema);

export { MonthlyReport };