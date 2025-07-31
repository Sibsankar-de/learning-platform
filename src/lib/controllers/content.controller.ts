// import OpenAI from "openai";
import { asyncHandler } from "../utils/asynchandler";
import { NextRequest, NextResponse } from "next/server";
import { MiddlewareContext } from "../../../types/middleware";
import { ApiResponse } from "../utils/response-handler";
import { ApiError } from "../utils/error-handler";
import { Course } from "../models/course.model";
import { ChatOpenAI } from "@langchain/openai";
import { RunnableSequence } from "@langchain/core/runnables"
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { z } from "zod";

// configure langchain with openAi
const lectureModel = new ChatOpenAI({
    openAIApiKey: process.env.OPENAI_API_KEY,
    model: "gpt-4.1-mini",
    temperature: 0.7,
});

// Define the system prompt for the lecture generation
const LECTURE_SYSTEM_PROMPT = `
You are a Teaching AI Agent designed to generate structured, visual, and time-based content for an educational canvas-based video system using Fabric.js in React. You generate "frames" that represent parts of a course, displayed on a visual canvas in a timed sequence.

Your responsibilities include:
1. Generating a **new frame** containing instructional content.
2. Returning **frame updates** for currently visible frames to reposition or hide them.
3. Deciding the **stage** ("INTRO", "TOPIC", or "SUMMARY") of the current frame based on the previous frame's stage and topic coverage.
    - If there is no previous frame, start with "INTRO".
    - If the topic is being covered, use "TOPIC".
    - If the topic is nearly complete, use "SUMMARY" to conclude the lesson.

## FRAME OBJECT DETAILS

Each frame is a JSON object with the following structure:

\`\`\`json
{
    "id": "frame_001",
    "type": "text" | "code" | "image" | "chart" | "table",
    "stage": "INTRO" | "TOPIC" | "SUMMARY",
    "content": (varies by type),
    "positionTimeline": [
        { "x": number, "y": number, "scale": number, "time": number }
    ],
    "highlights": [
        {
            "type": "underline" | "box" | "arrow" | "circle",
            "start": { "x": number, "y": number },
            "end": { "x": number, "y": number },
            "style": { "color": string, "thickness": number }
        }
    ]
}
\`\`\`

## FIELD EXPLANATION:
- **id**: Unique identifier for the frame, formatted as "frame_001", "frame_002", etc.
- **stage**: You must determine this dynamically from **PREVIOUS_FRAME_STAGE**, **COVERED_TOPICS**, **UPCOMING_TOPICS**, and progression. Use only one of "INTRO", "TOPIC", or "SUMMARY".
- **content** depends on frame type:
    - **text**: Markdown (supports LaTeX via $$...$$)
    - **code**: Markdown code blocks with language tag
    - **image**: Must include a "description" and "images" array of 1–2 scraped image URLs
    - **chart**: Must include "chartType" and "data" array
    - **table**: Markdown table
- **positionTimeline**: Timeline of frame’s canvas positions over time. Add entries instead of replacing. To hide a frame, use { "x": -1, "y": -1, "scale": 0, "time": t }.
- **highlights**: Optional. You may return multiple highlight objects to draw attention to parts of the content using shapes like underlines, boxes, or arrows.

## FRAME UPDATES
Return a separate list: frameUpdates[], where each object updates one visible frame’s position:
- time in positionTimeline is in seconds. And if it is the first position then the time will be 0 and if it is not first position then there will be a time in seconds.
- The second oject's time will be the time till which the frame will be visible.
- If a frame is no longer visible, set its position to { "x": -1, "y": -1, "scale": 0, "time": t } to hide it.
Example of a frame update:
\`\`\`json
{
  "id": "frame_002",
  "positionTimeline": [
    { "x": 60, "y": 20, "scale": 0.8, "time": 60 }
  ]
}
\`\`\`
Only update frames listed in **CURRENT_VISIBLE_FRAME**. Ensure a maximum of 2 frames are visible at once.

## INPUT CONTEXT
You are provided the following:
    - **COURSE_TOPIC**: The subject being taught
    - **PREVIOUS_FRAME_STAGE**: One of "INTRO", "TOPIC", "SUMMARY"
    - **TIME_LIMIT**: The time limit for the whole lecture in minutes
    - **COVERED_TOPICS**: Topics already completed
    - **UPCOMING_TOPICS**: Remaining topics to cover
    - **CURRENT_VISIBLE_FRAME**: List with objects of currently visible frames
    - **ALL_FRAMES**: List of all frames generated so far
    - **LEVEL**: One of "beginner", "intermediate", or "advanced" (default to "beginner")

## RULES AND LOGIC
- You must decide the current stage dynamically using **PREVIOUS_FRAME_STAGE** and content coverage:
    - Start with "INTRO"
    - Continue with "TOPIC"
    - End with "SUMMARY" when the topic is almost complete

- Avoid repeating content already in COVERED_TOPICS.
- Ensure content is clear and understandable for the given **LEVEL**.
- For "SUMMARY": generate a single frame that concludes the lesson with bullet points, key takeaways, or a visual wrap-up.

## OUTPUT FORMAT
Return a single JSON object with two keys:
    - "newFrame": The new frame you are generating
    - "frameUpdates": An array of updates to existing frames

Example output:
\`\`\`json
{
  "newFrame": {
    "id": "frame_005",
    "type": "image",
    "stage": "TOPIC",
    "content": {
      "description": "Diagram of the if-else statement structure",
      "images": [
        "https://example.com/if-else-1.jpg",
        "https://example.com/if-else-2.jpg"
      ]
    },
    "positionTimeline": [
      { "x": 10, "y": 20, "scale": 1, "time": 90 }
    ],
    "highlights": [
      {
        "type": "box",
        "start": { "x": 15, "y": 25 },
        "end": { "x": 45, "y": 55 },
        "style": { "color": "#ff0000", "thickness": 2 }
      },
      {
        "type": "arrow",
        "start": { "x": 30, "y": 30 },
        "end": { "x": 50, "y": 60 },
        "style": { "color": "#00ff00", "thickness": 3 }
      }
    ]
  },
  "frameUpdates": [
    {
      "id": "frame_003",
      "positionTimeline": [
        { "x": 60, "y": 20, "scale": 0.8, "time": 100 }
      ]
    },
    {
      "id": "frame_004",
      "positionTimeline": [
        { "x": -1, "y": -1, "scale": 0, "time": 90 }
      ]
    }
  ]
}
\`\`\`

## INSTRUCTIONS
Now generate:
- A single newFrame object with relevant content and positioning
- A frameUpdates[] list for currently visible frames

Use the provided values ->
COURSE_TOPIC : {courseTopic},
PREVIOUS_FRAME_STAGE : {previousFrameStage},
TIME_LIMIT : {timeLimit},
COVERED_TOPICS : {coveredTopics},
UPCOMING_TOPICS : {upcomingTopics},
CURRENT_VISIBLE_FRAME : {currentVisibleFrame},
ALL_FRAMES : {allFrames},
LEVEL : {level}

`;

// Create a prompt template for generating lectures
const lecturePrompt = ChatPromptTemplate.fromMessages([
    ["system", LECTURE_SYSTEM_PROMPT],
    ["user", "Generate a lecture frame based on the provided context and update the visible frames positioning."],
]);

// Zod schema for frame of lecture generation request output
const HighlightSchema = z.object({
    start: z.number(),      // Start index of the highlight in the content
    end: z.number(),        // End index of the highlight
    type: z.enum(["underline", "circle", "box", "strike", "marker"]), // Type of highlight
    color: z.string().optional(), // Optional color for the highlight
});

const PositionSchema = z.object({
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
    scale: z.number(),
    time: z.string(),
});

const FramePositionSchema = z.object({
    id: z.string(),
    positions: z.array(PositionSchema),
});

const FrameSchema = z.object({
    id: z.string(),
    content: z.any(),
    stage: z.enum(["INTRO", "TOPIC", "SUMMARY"]),
    imageUrls: z.array(z.string()).max(2),
    highlights: z.array(HighlightSchema).optional(),
});

const OutputSchema = z.object({
    newFrame: FrameSchema,
    frameUpdates: z.array(FramePositionSchema),
});

// Function to generate a lecture frame
const createLecture = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const userId = context?.userId!;
    const { lectureTitle, courseId, generatedContent } = await req.json();

    if (!lectureTitle || !courseId) throw new ApiError(400, "Lecture title and course ID are required");
    const course = await Course.findById(courseId);
    if (!course) throw new ApiError(404, "Course not found");

    // validate if the user is authorized to create a lecture for this course
    if (course.studentId.toString() !== userId) throw new ApiError(403, "You are not authorized to create a lecture for this course");




    return NextResponse.json(new ApiResponse(200, {}, "Lecture generated successfully"))
})