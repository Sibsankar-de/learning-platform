import mongoose, { Schema, models } from "mongoose";

const contentCounts = {
    lectures: {
        type: Number,
        default: 0
    },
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
    }
}

const courseSchema = new Schema(
    {
        key: {
            type: String,
            required: true,
            unique: true
        },
        studentId: {
            type: mongoose.Types.ObjectId,
            ref: "User",
            required: true
        },
        title: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        level: {
            type: String,
        },
        course_weeks: {
            type: Number,
        },
        courseMap: {
            type: [Schema.Types.Mixed],
            required: true
        },
        final_assessment: {
            label: {
                type: String,
            },
            Key: {
                type: String,
            }
        },
        contentCounts: contentCounts,
        completedContentCounts: contentCounts,
        instructor: {
            type: String,
            required: true,
            default: "AI"
        },
        lastCompletedContent: {
            id: {
                type: mongoose.Types.ObjectId
            },
            key: {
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
            date: {
                type: Date,
            }
        },
        isCompleted: {
            type: Boolean,
            default: false
        },
        percentCompleted: {
            type: Number,
            default: 0
        },
        earnedPoints: {
            type: Number,
            default: 0
        },
        pointsBreakdown: {
            type: [Schema.Types.Mixed],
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
    },
    { timestamps: true }
);

// setting devmode
if (process.env.NODE_ENV === 'development' && models.Course) {
    delete models.Course;
}

export const Course = models.Course || mongoose.model('Course', courseSchema);