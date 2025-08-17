import mongoose, { models, mongo, Schema } from "mongoose";

const quizSchema = new Schema({
    quizKey: {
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
    questions: [{
        id: {
            type: String,
            required: true
        },
        question: {
            type: String,
            required: true
        },
        options: [{
            id: {
                type: String
            },
            label: {
                type: String
            },
            key: {
                type: String
            }
        }]
    }],
    solutions: [{
        id: {
            type: String,
            required: true
        },
        question: {
            type: String,
            required: true
        },
        answer: {
            id: {
                type: String,
            },
            label: {
                type: String
            },
            key: {
                type: String
            }
        }
    }],
    maxScore: {
        type: Number,
        required: true,
        default: 100
    },
    completionTime: {
        type: Number
    },
    attempts: [{
        id: {
            type: String,
            required: true
        },
        correctAnswersIds: [{
            type: String
        }],
        timeTaken: {
            type: Number
        },
        score: {
            type: Number
        },
        isAllCorrect: {
            type: Boolean
        },
        attemptDate: {
            type: Date
        },
        focusChangeTimes: {
            type: Number
        }
    }],
    numberOfAttempts: {
        type: Number
    },
    completionDate: {
        estimated: {
            type: Date
        },
        actual: {
            type: Date
        }
    },
    attentionScore: {
        type: Number
    },
    isAttempted: {
        type: Boolean,
        default: false
    },
    isAllQuestionsGenerated: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

if (process.env.NODE_ENV === "development" && models.Quiz) {
    delete models.Quiz;
}

export const Quiz = models.Quiz || mongoose.model("Quiz", quizSchema);