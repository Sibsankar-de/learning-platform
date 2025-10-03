import mongoose, { models, mongo, Schema } from "mongoose";

// quiz question schema
const questionSchema = new Schema({
    id: {
        type: Number,
        required: true
    },
    question: {
        type: String,
        required: true
    },
    options: [{
        id: {
            type: Number
        },
        value: {
            type: String
        }
    }]
}, { _id: false });

// quiz solution schema
const solutionSchema = new Schema({
    questionId: {
        type: Number,
        required: true
    },
    question: {
        type: String,
        required: true
    },
    answer: {
        optionId: {
            type: Number,
            required: true
        },
        optionIndex: {
            type: Number,
            required: true
        },
        value: {
            type: String
        },
        explaination: {
            type: String
        }
    }
}, { _id: false });

// quiz attempt schema
const attemptSchema = new Schema({
    id: {
        type: String,
        required: true
    },
    result: {
        type: [Object],
        default: []
    },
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
        type: Date,
        default: Date.now()
    },
    focusChangeTimes: {
        type: Number
    }
}, { _id: false });

// quiz schema
const quizSchema = new Schema({
    quizKey: {
        type: String,
        required: true
    },
    parentType: {
        type: String,
        required: true
    },
    parentId: {
        type: mongoose.Types.ObjectId,
        required: true
    },
    parentKey: {
        type: String,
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
    questions: {
        type: [questionSchema],
        default: []
    },
    solutions: {
        type: [solutionSchema],
        default: []
    },
    questionsCounts: {
        type: Number
    },
    maxScore: {
        type: Number, // score within 100
        required: true,
        default: 100
    },
    completionTime: {
        type: Number // time in second
    },
    bestScore: {
        type: Number,
        default: 0
    },
    attempts: {
        type: [attemptSchema],
        default: []
    },
    numberOfAttempts: {
        type: Number,
        default: 0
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
    isPassed: {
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