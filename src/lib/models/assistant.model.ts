import mongoose, { models, Schema } from "mongoose";

// chat Room Schema
const chatRoomSchema = new Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String
    },
    roomType: {
        type: String,
        enum: ['course', 'assistant'],
        required: true
    },
    // if course room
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
const chatMessageSchema = new Schema({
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
    isCourseGenMessage: {
        type: Boolean,
        default: false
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

// setting devmode
if (process.env.NODE_ENV === 'development' && models.ChatRoom) {
    delete models.ChatRoom;
}
if (process.env.NODE_ENV === 'development' && models.ChatMessage) {
    delete models.ChatMessage;
}

const ChatRoom = models.CourseGenRoom || mongoose.model('ChatRoom', chatRoomSchema);
const ChatMessage = models.CourseGenMessage || mongoose.model('ChatMessage', chatMessageSchema);

export {
    ChatRoom,
    ChatMessage
}