import mongoose, { models, Schema } from "mongoose";

// points breakdown schema
const pointsBreakdownSchema = new Schema({
    label: {
        type: String,
        enum: ["quiz", "assessment", "exercise"]
    },
    contentDetails: {
        key: {
            type: String
        },
        title: {
            type: String
        }
    },
    points: {
        type: Number
    },
    date: {
        type: Date,
        default: Date.now()
    }
}, { _id: false });

// Content count schema
const contentCounts = {
    quizzes: {
        type: Number,
        default: 0
    },
    assessments: {
        type: Number,
        default: 0
    },
    exercises: {
        type: Number,
        default: 0
    },
    total: {
        type: Number,
        default: 0
    }
}

// test series schema
const testSeriesSchema = new Schema({
    testSeriesKey: {
        type: String,
        required: true,
        unique: true
    },
    studentId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    generatedFrom: {
        type: mongoose.Types.ObjectId
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    thumbnail: {
        type: String
    },
    level: {
        type: String,
    },
    totalDurationDays: {
        type: Number,
        default: 0
    },
    totalTests: {
        type: Number,
        default: 0
    },
    testMap: {
        type: [Schema.Types.Mixed],
        required: true
    },
    final_assessment: {
        type: Object
    },
    contentCounts: contentCounts,
    completedContentCounts: contentCounts,
    lastCompletedContent: {
        id: {
            type: mongoose.Types.ObjectId
        },
        key: {
            type: String
        },
        label: {
            type: String
        },
        date: {
            type: Date,
        }
    },
    nextContent: {
        key: {
            type: String
        },
        label: {
            type: String
        },
        contentType: {
            type: String,
            enum: ['quiz', 'assessment']
        }
    },
    tags: {
        type: [String],
        default: []
    },
    isCompleted: {
        type: Boolean,
        default: false
    },
    percentCompleted: {
        type: Number,
        default: 0
    },
    totalPionts: {
        type: Number,
        default: 0
    },
    pointsBreakdown: {
        type: [pointsBreakdownSchema],
        default: []
    },
    cirtificateId: {
        type: mongoose.Types.ObjectId,
        ref: "Certificate"
    },
    consistancy: {
        maxStreak: {
            type: Number,
            default: 0
        },
        percentage: {
            type: Number,
            default: 0
        }
    },
    lastActive: {
        type: Date,
    }
}, { timestamps: true });

// setting devmode
if (process.env.NODE_ENV === 'development' && models.TestSeries) {
    delete models.TestSeries;
}

const TestSeries = models.TestSeries || mongoose.model('TestSeries', testSeriesSchema);

export { TestSeries };