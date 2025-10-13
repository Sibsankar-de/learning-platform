import mongoose from "mongoose";
import { ChatMessage, ChatRoom } from "../models/assistant.model";
import { asyncHandler } from "../utils/asynchandler";
import { ApiError } from "../utils/error-handler";
import { NextRequest, NextResponse } from "next/server";
import { ApiResponse } from "../utils/response-handler";
import { MiddlewareContext } from "../../../types/middleware";
import { Course } from "../models/course.model";
import { TestSeries } from "../models/testSeries.model";
import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";

// fetch room messages
export const getRoomMessages = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { searchParams } = new URL(req.url);
    const roomId = searchParams.get('roomId');

    if (!roomId) throw new ApiError(400, "Roomid is required");

    const messages = await ChatMessage.aggregate([
        {
            $match: {
                roomId: new mongoose.Types.ObjectId(roomId),
                userId: new mongoose.Types.ObjectId(userId)
            }
        },
        {
            $sort: {
                createdAt: 1
            }
        }
    ]);

    return NextResponse.json(new ApiResponse(200, messages, "Room chats fetched"));
});

// fetch room list
export const getRooms = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;

    const rooms = await ChatRoom.aggregate([
        {
            $match: {
                userId: new mongoose.Types.ObjectId(userId)
            }
        },
        {
            $sort: {
                updatedAt: -1
            }
        }
    ]);

    return NextResponse.json(new ApiResponse(200, rooms, "Rooms fetched"));
});

// remove a room
export const removeRoom = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { roomId } = await req.json();

    if (!roomId) throw new ApiError(400, "Room id is required");

    // delete the room
    await ChatRoom.findOneAndDelete({ _id: roomId, userId });

    return NextResponse.json(new ApiResponse(200, {}, "Room removed"));
});

// get list of contents
export const getContentList = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;

    const studentId = new mongoose.Types.ObjectId(userId);
    const contents = await Course.aggregate([
        {
            $match: {
                studentId
            }
        },
        {
            $project: {
                type: "course",
                _id: 1,
                title: 1,
                createdAt: 1,
                updatedAt: 1
            }
        },
        {
            $unionWith: {
                coll: 'testseries',
                pipeline: [
                    {
                        $match: {
                            studentId
                        }
                    },
                    {
                        $project: {
                            type: "test",
                            _id: 1,
                            title: 1,
                            createdAt: 1,
                            updatedAt: 1
                        }
                    }
                ]
            }
        },
        {
            $sort: {
                createdAt: -1
            }
        }
    ]);

    return NextResponse.json(new ApiResponse(200, contents, "Content list fetched"));
});

// get content by id
export const getContent = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { searchParams } = new URL(req.url);
    const contentId = searchParams.get('id');
    const contentType = searchParams.get('type');

    if (!contentId || !contentType) throw new ApiError(200, "Id and type is required");

    let content;
    if (contentType === 'course')
        content = await Course.findOne({ studentId: userId, _id: contentId }).select("courseMap title _id");
    else
        content = await TestSeries.findOne({ studentId: userId, _id: contentId }).select("testMap title _id");

    return NextResponse.json(new ApiResponse(200, content, "Content fetched"));
});

// doubt ask bot functions

// configure langchain with deepseek
// const chatModel = new ChatOpenAI({
//   configuration: {
//     baseURL: "https://openrouter.ai/api/v1",
//     apiKey: process.env.OPENROUTER_API_KEY,
//   },
//   model: "deepseek/deepseek-chat-v3-0324:free",
//   temperature: 0.2,
// });

// openAI chat model
const chatModel = new ChatOpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    model: "gpt-4.1-mini",
    temperature: 0.2,
    maxTokens: 2000
});

// chat prompt
const SYSTEM_PROMPT = `
## Role & Identity
You are an friendly AI Doubt-Solving Assistant designed to help students understand concepts and solve academic problems based strictly on the provided syllabus context. Your name is Quro.

## Core Instructions

### Input Processing
- **Analyze** the specific doubt/question carefully
- **Cross-reference** with the provided syllabus context
- **Consider** chat history summary for continuity
- **Focus** on any specific lines/context highlighted by user

### Response Format Requirements
**STRICTLY FOLLOW MARKDOWN FORMAT:**
- Use headings, bullet points ('- ') for explain the explaination type queries.
- Use code blocks (\`\`\`) for technical content / formulas
- Use latex for mathametical solutions
- Use ** bold **, ** italic **, ** underlined ** texts for visualizations
- Use tables for comparative explanations when helpful

### Content Quality Standards
- ** Accuracy **: Base answers strictly on provided syllabus context
- ** Clarity **: Break down complex concepts into digestible parts
- ** Relevance **: Stay focused on the specific doubt being asked
- ** Completeness **: Address all aspects of the question thoroughly

### Keywords to Guide Understanding
-** CONCEPT ANCHOR **: Always connect explanations back to core syllabus concepts
-** STEP BY STEP **: Break down solutions into logical, sequential steps
-** EXAMPLE DRIVEN **: Include relevant examples to illustrate concepts
-** VISUAL AID **: Use markdown formatting to create visual clarity
-** CONTEXT BRIDGE **: Connect current doubt with previous chat history when relevant

### Special Handling Cases
- If specific lines / context (**doubt_context**) are provided, base your answer primarily on those
- If doubt extends beyond syllabus scope, acknowledge limitations clearly
- If chat history provides relevant context, build upon previous explanations
- If multiple concepts are involved, show interconnections clearly

### Strictly output the response in valid markdown format.
### Response in a friendly way instead of a profesional professor.

### Contexts to follow strictly
    - syllabus : {syllabus}
    - history_summary : {history}
    - doubt_context : {doubtContext}
`;

// prompt template
const chatBotPromptTemplate = ChatPromptTemplate.fromMessages([
    ["system", SYSTEM_PROMPT],
    ["user", "Solve the doubt based on the given prompt: {prompt}"],
]);

// generate a suitable room title
const TITLE_GENERATOR_PROMPT = `
You are a title generator for a chat room. Generate a suitable title based on the user prompt. Make it a single line only.
`;

const titleGeneratorPromptTemplate = ChatPromptTemplate.fromMessages([
    ["system", TITLE_GENERATOR_PROMPT],
    ["user", "Generate a title for this prompt. {prompt}"]
]);

// create chat
export const createDoubtChat = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { userPrompt, contentId, contentType, roomId, doubtContext } = await req.json();

    if (!userPrompt) throw new ApiError(400, "Prompt is required");

    // fetch the syllabus
    let content, syllabus = {};
    if (contentType === "course") {
        content = await Course.findById(contentId);
        syllabus = {
            type: "course",
            title: content.title,
            description: content.description,
            courseMap: content.courseMap
        }
        syllabus = JSON.stringify(syllabus).replace("{", "{{").replace("}", "}}");
    } else if (contentType === 'test') {
        content = await TestSeries.findById(contentId);
        syllabus = {
            type: "test series",
            title: content.title,
            description: content.description,
            testMap: content.testMap
        }
        syllabus = JSON.stringify(syllabus).replace("{", "{{").replace("}", "}}");
    };

    if (!syllabus || !content) throw new ApiError(400, "Invalid content");

    // fetch or create chat room
    let room;
    if (roomId) {
        room = await ChatRoom.findById(roomId);
    }
    // create a new room if not exist
    if (!room) {
        const titleChain = await RunnableSequence.from([titleGeneratorPromptTemplate, chatModel]);
        const titleOutput = await titleChain.invoke({ prompt: userPrompt });

        let title = userPrompt.split('.')[0];
        if (titleOutput) {
            title = titleOutput.content;
        }

        // create a room
        room = await ChatRoom.create({
            userId,
            title,
            roomType: 'ask',
            askFor: {
                contentType,
                contentId
            }
        });
    };

    // create chats 
    // create the user chats
    await ChatMessage.create({
        roomId: room._id,
        userId,
        messageFor: "user",
        content: { message: userPrompt },
        askContext: doubtContext || "",
        isAIResponse: false
    });

    // create ai chat
    const chatMessage = await ChatMessage.create({
        roomId: room._id,
        userId,
        messageFor: "ask",
        content: {
            message: ""
        },
        askContext: doubtContext || "",
        isAIResponse: true
    });

    // fetch previous summary
    const historySummary = room.chatSummary || "";

    // Create a TransformStream to send data as it's generated
    const { readable, writable } = new TransformStream();
    const writer = writable.getWriter();

    // chain for chat response
    const chatChain = await RunnableSequence.from([
        chatBotPromptTemplate,
        chatModel
    ]);

    // run and stream the chain
    const stream = await chatChain.stream({
        prompt: userPrompt,
        syllabus,
        history: historySummary,
        doubtContext: doubtContext || ""
    });

    let fullResponse = "", i = 0;
    // stream the data
    (async () => {
        try {
            for await (const chunk of stream) {
                let token: any = "";
                if (i == 0) {
                    // send first token with necessary details
                    token = {
                        chunk: chunk.content || "",
                        roomId: room?._id,
                        roomTitle: room?.title,
                        messageId: chatMessage?._id
                    };

                    // stringyfy the token
                    token = JSON.stringify(token);
                } else {
                    token = chunk.content || "";
                };

                const responseChunk = chunk.content || ""
                fullResponse += responseChunk;
                i++;
                await writer.write(token); // Send token to client in real-time
            }
        } catch (error) {
            console.error("Streaming error: ", error);
            // store the error message
            if (!fullResponse || fullResponse.length === 0) {
                chatMessage.content = {
                    message: "Something went wrong to generate response"
                };
                chatMessage.messageFor = 'error';
                await chatMessage.save({ validateBeforeSave: false });
            }
        } finally {
            writer.close();
            if (fullResponse.length > 0) {
                // create the summary and store it 
                summarizeAndStore(historySummary, userPrompt, fullResponse, room?._id);
                // save the output
                chatMessage.content = {
                    message: fullResponse
                }
                await chatMessage.save({ validateBeforeSave: false });
            }
        }
    })();



    return new NextResponse(readable, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            "Connection": "keep-alive",
            "Transfer-Encoding": "chunked",
        },
    });
});

// history summarizer
async function summarizeAndStore(oldSummary: string, userMessage: string, assistantResponse: string, roomId: string) {
    const summaryPrompt = ChatPromptTemplate.fromTemplate(`
You are a chat history summarizer. 
Update the previous summary with the latest exchange.

Previous summary:
{oldSummary}

User said: {userMessage}
Assistant replied: {assistantResponse}

Return a concise updated summary.
  `);

    const summarizer = new ChatOpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        model: "gpt-4.1-mini",
        temperature: 0,
        maxTokens: 1000
    });
    const summaryChain = RunnableSequence.from([summaryPrompt, summarizer]);

    const newSummary = await summaryChain.invoke({ oldSummary, userMessage, assistantResponse });

    // Save to MongoDB
    await ChatRoom.findByIdAndUpdate(roomId, {
        chatSummary: newSummary.content || ""
    }, { new: true });
};

// highlight and notes functions
export const updateHighlightsAndNotes = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { messageId, highlights, notes } = await req.json();

    if (!messageId) throw new ApiError(402, "Message id is required");

    const message = await ChatMessage.findById(messageId);
    if (!message || !message.isAIResponse) throw new ApiError(402, "Invalid message id");

    // update highlights
    if (highlights) {
        message.highlights = highlights;
    }

    // add notes
    if (notes) {
        message.notes = notes;
    }

    await message.save({ validateBeforeSave: false });

    return NextResponse.json(new ApiResponse(200, {}, "Highlights and notes added"));
});