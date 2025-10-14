import mongoose, { models, Schema } from "mongoose";

const completedContentSchema = new Schema({
    id: {
        type: mongoose.Types.ObjectId
    },
    title: {
        type: String
    },
    type: {
        type: String
    }
}, { _id: false });

const streakSchema = new Schema({
    date: {
        type: Date,
        default: new Date(Date.now())
    },
    counts: {
        type: Number,
        default: 0
    },
    points: {
        type: Number,
        default: 0
    },
    completedContents: {
        type: [completedContentSchema],
        default: []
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
    totalPoints: {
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
    streakData: {
        type: [streakSchema],
        default: []
    },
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

// update longest streak
monthlyReportSchema.post('save', async function (doc) {
    if (doc.isModified('currentStreak')) {
        const newLongestStreak = Math.max(doc.longestStreak, doc.currentStreak);
        if (newLongestStreak !== doc.longestStreak) {
            doc.longestStreak = newLongestStreak;
            await doc.save();
        }
    }
});

// setting devmode
if (process.env.NODE_ENV === 'development' && models.MonthlyReport) {
    delete models.MonthlyReport;
}

const MonthlyReport = models.MonthlyReport || mongoose.model('MonthlyReport', monthlyReportSchema);

export { MonthlyReport };