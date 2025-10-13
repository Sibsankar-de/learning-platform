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
    chatCounts: {
        type: Number,
        default: 0
    },
    roomType: {
        type: String,
        enum: ['create', 'ask', 'notebook'],
        required: true
    },
    // if create room
    createType: {
        type: String,
        enum: ['course', 'test', 'lecture']
    },
    isCreateActive: {
        type: Boolean,
        default: false
    },
    activeCreateId: {
        type: mongoose.Types.ObjectId,
    },
    // if ask room
    askFor: {
        contentType: {
            type: String,
            enum: ['course', 'test', 'lecture']
        },
        contentId: {
            type: mongoose.Types.ObjectId,
        }
    },
    chatSummary: {
        type: String,
        default: ""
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
    messageFor: {
        type: String,
        enum: ['course', 'test', 'lecture', 'ask', 'user', 'error'],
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
    askContext: {
        type: String,
        default: ""
    },
    isMapUsed: {
        type: Boolean,
        default: false
    },
    isModified: {
        type: Boolean,
        default: false
    },
    highlights: {
        type: Array,
        default: []
    },
    notes: {
        type: Array,
        default: []
    }
}, { timestamps: true });

// auto inc the count
chatMessageSchema.post('save', async function (doc) {
    try {
        const ChatRoomModel = mongoose.model('ChatRoom');
        await ChatRoomModel.findByIdAndUpdate(
            doc.roomId,
            { $inc: { chatCounts: 1 } }
        );
    } catch (error) {

    }
});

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