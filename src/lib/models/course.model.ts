import mongoose, { Schema, models } from "mongoose";

// Course Generation Room Schema
const courseGenRoomSchema = new Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String
    },
    isCourseActive: {
        type: Boolean,
        default: false
    },
    activeCourseId: {
        type: mongoose.Types.ObjectId,
        ref: "Course"
    }
}, { timestamps: true });

// Course Generation Message Schema
const courseGenMessageSchema = new Schema({
    roomId: {
        type: mongoose.Types.ObjectId,
        ref: "CourseGenRoom",
        required: true
    },
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    content: {
        type: Object,
        required: true
    },
    isAIResponse: {
        type: Boolean,
        default: false
    },
    isMapUsed: {
        type: Boolean,
        default: false
    },
}, { timestamps: true });


// Course schema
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
// Course Schema
const courseSchema = new Schema(
    {
        courseKey: {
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
        total_weeks: {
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
        totalLectureTime: {
            type: Number,
            default: 0
        },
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
if (process.env.NODE_ENV === 'development' && models.CourseGenRoom) {
    delete models.CourseGenRoom;
}
if (process.env.NODE_ENV === 'development' && models.CourseGenMessage) {
    delete models.CourseGenMessage;
}

const Course = models.Course || mongoose.model('Course', courseSchema);
const CourseGenRoom = models.CourseGenRoom || mongoose.model('CourseGenRoom', courseGenRoomSchema);
const CourseGenMessage = models.CourseGenMessage || mongoose.model('CourseGenMessage', courseGenMessageSchema);

export {
    Course,
    CourseGenRoom,
    CourseGenMessage
}