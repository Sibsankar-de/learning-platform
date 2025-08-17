import mongoose, { models, Schema } from "mongoose";

const lectureSchema = new Schema({
    lectureKey: {
        type: String,
        required: true
    },
    courseId: {
        type: mongoose.Types.ObjectId,
        ref: "Course",
        required: true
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
        type: String
    },
    thumbnail: {
        type: String
    },
    contentArray: {
        type: [Schema.Types.Mixed],
        default: []
    },
    audioArray: {
        type: [Schema.Types.Mixed],
        default: []
    },
    completionTime: {
        estimated: {
            type: Number,
            default: 0
        },
        actual: {
            type: Number,
            default: 0
        }
    },
    completedTime: {
        type: Number,
        default: 0
    },
    isCompleted: {
        type: Boolean,
        default: false
    },
    completionDate: {
        estimated: {
            type: Date
        },
        actual: {
            type: Date
        }
    },
    resources: {
        type: [String],
        default: []
    },
    attentionScore: {
        type: Number
    },
    startDate: {
        type: Date
    },
    endDate: {
        type: Date
    },
    feedback: {
        type: [Schema.Types.Mixed],
        default: []
    }
}, { timestamps: true });

if (process.env.NODE_ENV === "development" && models.Lecture) {
    delete models.Lecture;
}

export const Lecture = models.Lecture || mongoose.model("Lecture", lectureSchema);
