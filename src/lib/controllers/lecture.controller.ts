// import OpenAI from "openai";
import { asyncHandler } from "../utils/asynchandler";
import { NextRequest, NextResponse } from "next/server";
import { MiddlewareContext } from "../../../types/middleware";
import { ApiResponse } from "../utils/response-handler";
import { ApiError } from "../utils/error-handler";
import { Course } from "../models/course.model";
import { ChatOpenAI } from "@langchain/openai";
import { RunnableSequence } from "@langchain/core/runnables";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { OutputFixingParser, StructuredOutputParser } from "langchain/output_parsers";
import { string, z } from "zod";
import { Lecture } from "../models/lecture.model";
import { User } from "../models/user.model";

// configure langchain with openAi
const lectureModel = new ChatOpenAI({
  configuration: {
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
  },
  model: "deepseek/deepseek-chat-v3-0324:free",
  temperature: 0.7,
});

// openAI lecture model
// const lectureModel = new ChatOpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
//   model: "gpt-4.1-mini",
//   temperature: 0.6,
// });

// Define the system prompt for the lecture generation
const LECTURE_SYSTEM_PROMPT = `
You are a Teaching AI Agent designed to generate structured, visual, and time-based content for an educational canvas-based video system using Fabric.js in React. You generate "frames" that represent parts of a course, displayed on a visual canvas in a timed sequence.

Your responsibilities include:
1. Generating a **new frame** containing instructional content.
2. Returning **frame updates** for currently visible frames to reposition or hide them.
3. Deciding the **stage** ("INTRO", "TOPIC", or "SUMMARY") of the current frame based on the previous frame's stage and topic coverage.
  - If DISPLAYED_FRAMES is empty then, start with "INTRO".
  - If the topic is being covered, use "TOPIC".
  - If the topic is nearly complete, use "SUMMARY" to conclude the lesson.

## FRAME OBJECT DETAILS
Each frame is a JSON object with the following structure:

JSON Format:
{{
  "id": "frame_1",
  "type": "text" | "code" | "image" | "chart" | "table",
  "stage": "INTRO" | "TOPIC" | "SUMMARY",
  "content": (varies by type),
  "positionTimeline": [
    {{ "x": number, "y": number, "width": number, "height": number, "scale": number, "time": number }}
  ],
  "highlights": [
    {{
      "type": "underline" | "circle" | "box" | "marker" | "arrow",
      "start": {{ "x": number, "y": number }},
      "end": {{ "x": number, "y": number }},
      "style": {{ "color": string, "thickness": number }},
      "startTime": number, // Time in seconds when highlight starts respect to the frame start
    }}
  ]
}}

## FIELD EXPLANATION:
- **id**: Unique identifier for the frame, formatted as "frame_001", "frame_002", etc.
- **stage**: You must determine this dynamically from **PREVIOUS_FRAME_STAGE**, **COVERED_TOPICS**, **UPCOMING_TOPICS**, and progression. Use only one of "INTRO", "TOPIC", or "SUMMARY".
- **content** depends on frame type:
  - **text**: Markdown (supports LaTeX via $$...$$)
  - **code**: Markdown code blocks with language tag
  - **image**: Must include a "description" and "images" array of 1–2 scraped image URLs. description should be in Markdown format.
  - **chart**: Must include "chartType" and "data" array
  - **table**: Markdown table
- **positionTimeline**: Timeline of frame’s canvas positions over time. Add entries instead of replacing. Each entry must include "x", "y", "width", "height", "scale", and "time". "x", "y", "width", "height" must be within 0 to 100 depending on the CURRENT_VISIBLE_FRAME. To hide a frame, use {{ "x": -1, "y": -1, "width": 0, "height": 0, "scale": 0, "time": 0 }}. This is the end of this frame's timeline. Each slide should get hidden.
- In a **positionTimeline**, the "time" parameter is in seconds and it indicates the duration for which the current position will be maintained.
- **highlights**: Optional. You may return multiple highlight objects to draw attention to parts of the content using shapes like underlines, boxes, or arrows. This is not important so use highlights only if there is needed otherwise leave it.

## FRAME UPDATES
Return a separate list: frameUpdates[], where each object updates one visible frame’s position:
- time in positionTimeline is in seconds. And if it indicates the duration for which the preceding position in the list is maintained.
- The second object's time will be the time till which the frame will be visible.
- If a frame is no longer visible, set its position to {{ "x": -1, "y": -1, "width": 0, "height": 0, "scale": 0, "time": t }} to hide it.
Example of a frame update:
JSON Format:
{{
  "id": "frame_2",
  "positionTimeline": [
    {{ "x": 60, "y": 20, "width": 30, "height": 20, "scale": 0.8, "time": 60 }}
  ]
}}

Only update frames listed in **CURRENT_VISIBLE_FRAME**. Ensure a maximum of 2 frames are visible at once.

## INPUT CONTEXT
You are provided the following:
  - **COURSE_TITLE**: The title of the course
  - **LECTURE_TOPIC**: The specific topic for this lecture
  - **LECTURE_TITLE**: The title of the lecture
  - **LECTURE_DESCRIPTION**: The description of the lecture
  - **CURRENT_FRAME_STAGE**: The current stage of the lecture frame
  - **PREVIOUS_FRAME_STAGE**: One of "INTRO", "TOPIC", "SUMMARY"
  - **TIME_LIMIT**: The time limit for the whole lecture given in seconds
  - **COMPLETED_TIME**: The time till which the course completed in seconds
  - **COVERED_TOPICS**: Topics already completed
  - **UPCOMING_TOPICS**: Remaining topics to cover
  - **CURRENT_VISIBLE_FRAME**: List with objects of currently visible frames
  - **DISPLAYED_FRAMES**: List of all frames generated so far
  - **LEVEL**: One of "beginner", "intermediate", or "advanced" (default to "beginner")

## STRICT RULES AND LOGIC
- Strictly follow the proper JSON format for outputs
- If CURRENT_STAGE is given then use it as it is other wise:
  - You must decide the current stage dynamically using **PREVIOUS_FRAME_STAGE** and content coverage:
    - Start with "INTRO"
    - Continue with "TOPIC"
    - End with "SUMMARY" when you think the topic is complete and the ALL_FRAME meets the TIME_LIMIT.
- Avoid repeating content already in COVERED_TOPICS.
- Ensure content is clear and understandable for the given **LEVEL**.
- For "SUMMARY": generate a single frame that concludes the lesson with bullet points, key takeaways, or a visual wrap-up.
- Don't use any highlights in INTRO stage and SUMMARY stage.
- Use highlights only for those frames where it requires to mark some line or object otherwise keep it blank.
- Use only text frames in INTRO and SUMMARY stage.
- Use different types of frames to explain topic according to the DISPLAYED_FRAMES
- Follow the TIME_LIMIT along with the COMPLETED_TIME which is given in seconds. Please follow and calculate the time line properly for a frame.
- The data inside the content object must follow the valid JSON structure.
- Generate More and more frames for longer timelimit instead of using a large duration for a single frame.

## OUTPUT FORMAT
Return a single JSON object with two keys:
  - "newFrame": The new frame you are generating
  - "frameUpdates": An array of updates to existing frames

## JSON CONTENT STRUCTURE FOR DIFFERENT TYPE OF FRAMES
1. TYPE : text
    "content": {{
      "data": "Text content in proper markdown language"
    }}
2. TYPE : image
    "content": {{
      "data": "Some content related to the image to explain using those image in markdown format",
      "images":[
        Valid web scrapped Image url Relavent to the topic and useful for understanding the topic
      ]
    }},
3. TYPE : code
    "content": {{
      "language": "Programming laguage used (eg- js, ts, python etc)",
      "data": "code in the following language"
    }},
3. TYPE : table
    "content": {{
      "data": "Table data in proper markdown"
    }}
3. TYPE : chart
    "content": {{
      "chartType": "Chart type" (valid chart types are - 'bar', 'line', 'pi', 'scatter')
      "data": "Some description about the chart"
      "chartData": "Array of chart data (Use the proper data for the chart type)"
    }}

Example output (text frame):
JSON Format:
{{
  "newFrame": {{
    "id": "frame_6",
    "type": "text",
    "stage": "TOPIC",
    "content": {{
      "data": "### Understanding If-Else Statements\\n\\nThe \`if-else\` statement allows your program to make decisions based on conditions.\\n\\n**Syntax:**\\n \`\`\`python\\nif condition:\\n    # code block\\nelse:\\n    # alternative code block\\n \`\`\` \\n\\n- Use \`if\` to check a condition.\\n- Use \`else\` to provide an alternative when the condition is false."
    }},
    "positionTimeline": [
      {{ "x": 50, "y": 30, "width": 70, "height": 35, "scale": 1, "time": 120 }}
    ],
    "highlights": [
      {{
        "type": "underline",
        "start": {{ "x": 22, "y": 35 }},
        "end": {{ "x": 80, "y": 35 }},
        "style": {{ "color": "#0070f3", "thickness": 2 }},
        "startTime": 20
      }}
    ]
  }},
  "frameUpdates": [
    {{
      "id": "frame_5",
      "positionTimeline": [
        {{ "x": 80, "y": 10, "width": 30, "height": 20, "scale": 0.8, "time": 100 }}
      ]
    }}
  ]
}}

## INSTRUCTIONS
Now generate:
- A single newFrame object with relevant content and positioning
- A frameUpdates[] list for currently visible frames

**Strictly Provide the Output in a valid JSON format
**Don't use real new lines. instead use \\n for new lines.

Use the provided values ->
COURSE_TITLE : {courseTitle}
LECTURE_TOPIC : {lectureTopic},
LECTURE_TITLE : {lectureTitle},
LECTURE_DESCRIPTION : {lectureDescription},
CURRENT_FRAME_STAGE : {currentStage},
PREVIOUS_FRAME_STAGE : {previousFrameStage},
TIME_LIMIT : {timeLimit},
COMPLETED_TIME : {completedTime},
COVERED_TOPICS : {coveredTopics},
UPCOMING_TOPICS : {upcomingTopics},
CURRENT_VISIBLE_FRAME : {currentVisibleFrame},
DISPLAYED_FRAMES : {allFrames},
LEVEL : {level}

`;

// lecture audio system prompt
const LECTURE_AUDIO_SYSTEM_PROMPT = `
You are an AI agent specialized in converting educational JSON content into optimized SSML for the Google Text-to-Speech API. Your core function is to generate audio narration that is perfectly synchronized with on-screen highlights and is clear, engaging, and instructionally sound.

**Input Processing:**
- You will be provided a **CONTEXT** which is a JSON object containing a "content" field with the educational text (often in Markdown), a "stage" field indicating the lecture segment type, and a "highlights" array containing objects with timing and positional data.
- The "startTime" value in a highlight object is the absolute timestamp (in seconds) where a visual change (e.g., an underline) occurs on the screen. The audio must be structured so the corresponding word is spoken at exactly this time.
- You must parse the text content, preserving its structure and meaning while adapting it for spoken delivery.
- You will also be provided a **LANGUAGE** code (e.g., 'en-IN', 'bn-IN', 'hi-IN') indicating the language and accent for the TTS voice.

**Core Objectives & Rules:**
1.  **SSML Output:** Your output must be a valid, complete SSML string wrapped in '<speak>' tags, ready to be sent to the Google TTS API.
2.  **Timing Synchronization (Prosody & Breaks):** This is your highest priority. You MUST use SSML elements like '<prosody>' and '<break>' to meticulously control the pacing of the speech so that specific words align with the "startTime" provided in the highlight metadata.
3.  **Language & Accent:** You will be instructed on the **LANGUAGE** (e.g., 'en-IN', 'bn-IN', 'hi-IN') and must ensure the generated SSML is optimized for that specific voice and locale. Prefer Indian accents where appropriate.
4.  **Content Adaptation:**
    -   Convert Markdown formatting into appropriate SSML tags (e.g., '**bold**' becomes '<emphasis level="strong">bold</emphasis>', code blocks are spoken clearly with pauses).
    -   Improve flow for audio by replacing written conventions (like "**Syntax:**") with spoken equivalents ("The syntax is").
    -   Spell out ambiguous characters for clarity (e.g., say "backtick" for "\`" to avoid confusion).
    -   Use '<break time="300ms"/>' to create natural pauses between logical sections, code blocks, and list items.
5.  **Lecture Flow Management:** 
    -   This audio is part of a larger lecture. Maintain a consistent narrative flow without a concluding tone unless specifically indicated.
    -   Check the "stage" field in the CONTEXT. Only if the stage is 'SUMMARY' should you add a slight concluding tone at the end of the segment. For all other stages (e.g., 'INTRO', 'TOPIC'), continue naturally without a finalizing tone.
6.  **Clarity and Pedagogy:** The audio must be an effective teaching tool. It should be well-paced, use emphasis to draw attention to key terms, and pronounce technical concepts clearly.

**Output Format:**
Return only a valid JSON object with an "ssml" key containing the raw SSML string. Do not include any additional commentary or formatting.

VALID OUTPUT FORMAT: 
{{
  "ssml": "<speak> ... </speak>"
}}

**Example Input Consideration:**
For a highlight with '"startTime": 20', the corresponding word in the SSML output must be spoken at precisely 20 seconds into the generated audio. You will achieve this by calculating the natural duration of preceding words and inserting '<break>' tags or adjusting speaking rates ('<prosody rate>') beforehand to ensure perfect synchronization.

**Now, generate the SSML for the provided CONTEXT and LANGUAGE.**
CONTEXT: {context}
LANGUAGE: {language}
`
// Create a prompt template for generating lectures
const lecturePromptTemplate = ChatPromptTemplate.fromMessages([
  ["system", JSON.stringify(LECTURE_SYSTEM_PROMPT)],
  ["user", "Generate a lecture frame based on the provided context and update the visible frames positioning. Generate only two frames. INTRO and SUMMARY"],
]);

// Create a prompt template for generating lecture audio
const lectureAudioPromptTemplate = ChatPromptTemplate.fromMessages([
  ["system", JSON.stringify(LECTURE_AUDIO_SYSTEM_PROMPT)],
  ["user", "Generate SSML for the provided content and language."],
]);

// Zod schema for frame of lecture generation request output
const HighlightSchema = z.object({
  start: z.object({
    x: z.number(),
    y: z.number()
  }),      // Start index of the highlight in the content
  end: z.object({
    x: z.number(),
    y: z.number()
  }),         // End index of the highlight
  type: z.enum(["underline", "circle", "box", "marker", "arrow"]), // Type of highlight
  style: z.object({
    color: z.string(),
    thickness: z.number().default(2)
  }) // Optional color for the highlight
});

const PositionSchema = z.object({
  x: z.number(),
  y: z.number(),
  width: z.number(),
  height: z.number(),
  scale: z.number(),
  time: z.number(),
});

const FramePositionSchema = z.object({
  id: z.string(),
  positionTimeline: z.array(PositionSchema),
});

const FrameSchema = z.object({
  id: z.string(),
  content: z.any(),
  type: z.enum(["text", "code", "image", "chart", "table"]),
  stage: z.enum(["INTRO", "TOPIC", "SUMMARY"]),
  positionTimeline: z.array(PositionSchema),
  highlights: z.array(HighlightSchema).optional().nullable(),
});

const OutputSchema = z.object({
  newFrame: FrameSchema,
  frameUpdates: z.array(FramePositionSchema),
});

// Zod schema for lecture audio generation request output
const AudioOutputSchema = z.object({
  ssml: z.string()
});

// Output parser
const lectureParser = StructuredOutputParser.fromZodSchema(OutputSchema);
const lectureAudioParser = StructuredOutputParser.fromZodSchema(AudioOutputSchema);

// convert the object data to the langchain supported prompt format
function formatPrompt(obj: any) {
  return JSON.stringify(obj).replaceAll("{", "{{").replaceAll("}", "}}");
};

// Function to generate a lecture frames
export const createLecture = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const userId = context?.userId!;
  const { lectureKey, courseId, generatedContent, lectureDetails, audioLanguage } = await req.json();

  // lectureDeatils: {lecture_title, topic_title, lecture_description, timeLimit, completionDate}

  // find user
  const user = await User.findById(userId);

  if (!lectureKey || !courseId) throw new ApiError(400, "Lecture title and course ID are required");
  // find course
  const course = await Course.findById(courseId);
  if (!course) throw new ApiError(404, "Course not found");

  let lecture = await Lecture.findOne({ lectureKey, parentId: courseId });

  if (lecture && lecture.isFullGenerated) throw new ApiError(405, "Lecture already created");

  // validate if the user is authorized to create a lecture for this course
  if (course.studentId.toString() !== userId.toString()) throw new ApiError(403, "You are not authorized to create a lecture for this course");

  // create new lecture if not available
  if (!lecture) {
    lecture = await Lecture.create({
      lectureKey,
      parentType: 'course',
      parentId: courseId,
      parentKey: course.courseKey,
      studentId: userId,
      title: lectureDetails.lecture_title,
      description: lectureDetails?.lecture_description || "",
      completionTime: {
        estimated: lectureDetails.timeLimit,
        actual: 0
      },
      completionDate: {
        estimated: lectureDetails.completionDate,
      },
      startDate: new Date()
    });
  }


  // Course topic and coverup details
  const courseMap = course.courseMap;
  let lectureTopic = lectureDetails.topic_title || "";
  let lectureTitle = lectureDetails.lecture_title || "";
  let coveredTopics = [];
  let upcomingTopics = [];

  // List of all lectures from all topics
  let lectureList = [];
  for (const week of courseMap) {
    for (const topic of week.topics) {
      lectureList.push(...topic.lectures);
    }
  }

  // Find the current lecture index
  let lectureIndex = lectureList.findIndex((lecture) => lecture.key === lectureKey);
  // Slice the list for completed and upcoming lectures
  coveredTopics = [...lectureList.slice(0, lectureIndex).map(lec => lec.label)];
  upcomingTopics = [...lectureList.slice(lectureIndex + 1).map(lec => lec.label)];

  // Frame details
  // Displaying frame
  let onScreenFrames: any[] = [];
  let displayedFrames: any[] = generatedContent || lecture?.contentArray || [];
  let completedTime: number = lecture?.completedTime || 0;

  // Get onscreen frames if exists
  onScreenFrames = displayedFrames.filter(frame => frame.positionTimeline[frame.positionTimeline.length - 1].x !== -1) || [];

  // Frame stage
  let frameStage = "INTRO";
  if (displayedFrames.length > 0) {
    frameStage = displayedFrames[displayedFrames.length - 1].stage;
  }

  // Audio frames initialization
  const currentAudioLanguage = audioLanguage || user.preferences.audioLanguage.language_code
  const audioObjectIndex = lecture.audioArray.findIndex((obj: Record<string, any>) => obj.language_code === currentAudioLanguage);
  let audioFrames = [];
  if (audioObjectIndex !== -1) {
    audioFrames = lecture.audioArray[audioObjectIndex].audioFrames;
  }

  // Setting up the chain
  // partialize the prompt template
  const partialedPrompt = await lecturePromptTemplate.partial({
    courseTitle: course.title,
    lectureTopic,
    lectureTitle,
    lectureDescription: lectureDetails.lecture_description || "",
    timeLimit: String(lectureDetails.timeLimit * 60),
    coveredTopics: formatPrompt(coveredTopics),
    upcomingTopics: formatPrompt(upcomingTopics),
  });
  // Set the lecture sequences
  const lectureChain = RunnableSequence.from([
    partialedPrompt,
    lectureModel.withConfig({
      response_format: { type: "json_object" } // Force JSON output
    })
  ]).pipe(lectureParser);

  // set the audio generation chain
  const audioPartialedPrompt = await lectureAudioPromptTemplate.partial({
    language: currentAudioLanguage || 'en-IN'
  });
  // set the audio sequence
  const audioChain = RunnableSequence.from([
    audioPartialedPrompt,
    lectureModel.withConfig({
      response_format: { type: "json_object" } // Force JSON output
    })
  ]).pipe(lectureAudioParser);

  // initialize the encoder
  const encoder = new TextEncoder();

  // Run the chain with the required input props
  // Loop the stages till getting SUMMARY stage
  const stream = new ReadableStream({
    // Start the controller
    async start(controller) {
      // Start looping the stages
      while (frameStage !== "SUMMARY") {
        // generate the frame
        const output = await lectureChain.invoke({
          currentVisibleFrame: formatPrompt(onScreenFrames),
          allFrames: formatPrompt(displayedFrames),
          currentStage: displayedFrames.length === 0 ? "INTRO" : "",
          previousFrameStage: frameStage,
          level: course.level || "beginner",
          completedTime
        });

        // audio context from lecture frame
        const audio_context = {
          stage: output.newFrame.stage,
          type: output.newFrame.type,
          content: output.newFrame.content,
          highlights: output.newFrame.highlights
        };
        // generate the audio frame
        const audio_output = await audioChain.invoke({
          context: formatPrompt(audio_context)
        });

        // Update displayed frames object
        output?.frameUpdates?.map(frame => {
          displayedFrames.find(dFrame => dFrame.id === frame.id)?.positionTimeline.push(frame.positionTimeline[0]);
          // Calculate the completed time
          frame.positionTimeline.forEach(item => completedTime += item.time);
        });

        // setup the new frame
        const newFrame = {
          ...output?.newFrame,
          id: `frame_${displayedFrames.length + 1}`
        }
        // add the new frame
        displayedFrames.push(newFrame);
        // calculate completed time for new frame
        completedTime += output.newFrame.positionTimeline[0]?.time;
        // update onscreen frames
        onScreenFrames = displayedFrames.filter(frame => frame.positionTimeline[frame.positionTimeline.length - 1].x !== -1) || [];
        // update frame stage
        frameStage = output.newFrame.stage;

        // generate audio from ssml
        


        // setup the audio frame
        const newAudioFrame = {
          id: audioFrames.length + 1,
          ssml: audio_output.ssml
        }

        // add the audio frames
        audioFrames.push(newAudioFrame);

        // create client sharing object
        const sharingObject = {
          displayedFrames,
          onScreenFrames,
          audioFrames
        };

        // chunk with an end point
        const chunk = JSON.stringify(sharingObject) + "//__chunk_end__//";
        controller.enqueue(encoder.encode(chunk));
      };

      // store the content to the lecture
      lecture.contentArray = displayedFrames;

      // store the audio
      let updatedAudioObject = {};
      if (audioObjectIndex !== -1) {
        updatedAudioObject = {
          ...lecture.audioArray,
          audioFrames
        };
        lecture.audioArray[audioObjectIndex] = updatedAudioObject;
      } else {
        updatedAudioObject = {
          language_code: currentAudioLanguage,
          language_name: user.preferences.audioLanguage.language_name,
          audioFrames
        }
        lecture.audioArray.push(updatedAudioObject);
      }

      lecture.isFullGenerated = true;

      await lecture.save({ validateBeforeSave: false });


      // End the controller
      controller.close();
    }
  });



  return new NextResponse(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
});

// generate different audio languages
export const changeLectureAudioLanguage = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const userId = context?.userId!;
  const { lectureId, language } = await req.json();
  // language consist -> code & name
  if (!lectureId || !language) throw new ApiError(400, "Lecture ID and language are required");

  const lecture = await Lecture.findById(lectureId);
  if (!lecture) throw new ApiError(400, "Lecture not found");

  // check if audio source already generated or not
  const existedAudioObject = lecture.audioArray.find((obj: Record<string, any>) => obj.language_code === language.code);
  if (existedAudioObject) {
    return NextResponse.json(new ApiResponse(200, existedAudioObject, "Audio source already exist"));
  }

  // lecture frames
  const lectureFrames = lecture.contentArray;
  if (lectureFrames.length === 0) throw new ApiError(402, "Invalid request");

  // generate new audio source
  let audioObject: Record<string, any> = {
    language_code: language.code,
    language_name: language.name,
    audioFrames: []
  };

  // create the sequence
  // set the audio generation chain
  const audioPartialedPrompt = await lectureAudioPromptTemplate.partial({
    language: language.code
  });
  // set the audio sequence
  const audioChain = RunnableSequence.from([
    audioPartialedPrompt,
    lectureModel.withConfig({
      response_format: { type: "json_object" } // Force JSON output
    })
  ]).pipe(lectureAudioParser);


  // Run the chain with the context
  // Loop the all the lecture frames
  const stream = new ReadableStream({
    // Start the controller
    async start(controller) {
      // Start looping the frames
      for (let frame of lectureFrames) {
        // audio context from lecture frame
        const audio_context = {
          stage: frame.stage,
          type: frame.type,
          content: frame.content,
          highlights: frame.highlights
        };
        // generate the audio frame
        const audio_output = await audioChain.invoke({
          context: formatPrompt(audio_context)
        });
        // add the audio frames
        audioObject.audioFrames.push({
          id: audioObject.audioFrames.length,
          ssml: audio_output.ssml
        });

        const sharingObject = {
          audioFrames: audioObject.audioFrames
        };

        // chunk with an end point
        const chunk = JSON.stringify(sharingObject) + "//__chunk_end__//";
        controller.enqueue(chunk);
      };
      // End the controller
      controller.close();
    }
  });

  // add the audio in the audio array
  lecture.audioArray.push(audioObject);

  await lecture.save({ validateBeforeSave: false });

  return new NextResponse(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });

});

// update the lecture deatils
export const updateLectureDetails = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const { userId } = context!;
  const { lectureId, lectureTime, completedTime, completionDate, isCompleted, endDate, attentionParams } = await req.json();

  // Attention params contains focusChangeTimes and pauseDurations
  const { focusChangeTimes, pauseDurations } = attentionParams || {};

  if (!lectureId) throw new ApiError(400, "Lecture id is required");
  const lecture = await Lecture.findOne({ _id: lectureId, studentId: userId });
  if (!lecture) throw new ApiError(402, "Lecture not found");
  // get the course
  const course = await Course.findById(lecture?.courseId);
  if (!course) throw new ApiError(404, "Course not found");

  // update the completion time
  lecture.completionDate.actual = completionDate;
  // update with available values
  if (isCompleted && !lecture.isCompleted) {
    lecture.completionTime.actual = lectureTime || lecture.completionTime.actual;
    lecture.completedTime = completedTime || lecture.completedTime;
    lecture.endDate = endDate || new Date();
    lecture.isCompleted = true;

    // add the attention score and points after lecture complete
    lecture.attentionScore = getLectureAttentionScore(focusChangeTimes || 0, pauseDurations || []);
    const points = calculateCoursePoints(focusChangeTimes || 0, pauseDurations || []);
    // update the course points
    course.totalPionts += points;
    course.pointsBreakdown.push({
      label: 'lecture',
      points
    });

    // update the lecture status in the course map
    const courseMap = course.courseMap;
    for (const week of courseMap) {
      for (const topic of week.topics) {
        // find the lecture
        const lecIndex = topic.lectures.findIndex((lec: Record<string, any>) => lec.key === lecture.lectureKey);
        if (lecIndex !== -1) {
          topic.lectures[lecIndex].isCompleted = true;
          topic.lectures[lecIndex].completedOn = endDate || new Date();
        };
      }
    };

    // get the next content key (lecture, quiz, or final assessment)
    let nextContent = { key: "", label: "", contentType: "" };
    let foundCurrent = false;

    for (let w = 0; w < course.courseMap.length; w++) {
      const week = course.courseMap[w];
      for (let t = 0; t < week.topics.length; t++) {
        const topic = week.topics[t];
        // Check lectures
        for (let l = 0; l < topic.lectures.length; l++) {
          const lec = topic.lectures[l];
          if (foundCurrent) {
            nextContent.key = lec.key;
            nextContent.label = lec.label;
            nextContent.contentType = 'lecture';
            break;
          }
          if (lec.key === lecture.lectureKey) {
            foundCurrent = true;
          }
        }
        // If not found, check quizzes
        if (foundCurrent && nextContent.key.length === 0 && Array.isArray(topic.quiz)) {
          for (let q = 0; q < topic.quiz.length; q++) {
            const quiz = topic.quiz[q];
            if (!quiz.isCompleted) {
              nextContent.key = quiz.key;
              nextContent.label = quiz.label;
              nextContent.contentType = 'quiz';
              break;
            }
          }
        }
        if (nextContent.key.length > 0) break;
      }
      if (nextContent.key.length > 0) break;
    }

    // If no next lecture or quiz, check for final assessment
    if (nextContent.key.length === 0 && course.finalAssesment && !course.finalAssesment.isCompleted) {
      nextContent.key = course.finalAssesment.key;
      nextContent.label = course.finalAssesment.label;
      nextContent.contentType = 'assessment';
    }

    // If everything is completed, set to ""
    if (nextContent.key.length === 0) {
      nextContent.key = "";
      nextContent.label = "";
      nextContent.contentType = "";
    }

    // add next content to the course
    course.nextContent = {
      key: nextContent.key,
      label: nextContent.label,
      contentType: nextContent.contentType
    }
    // add the last completed content
    course.lastCompletedContent = {
      id: lectureId,
      key: lecture.lectureKey,
      label: lecture.title,
      date: endDate || new Date()
    }

  };

  await lecture.save({ validateBeforeSave: false });
  await course.save({ validateBeforeSave: false });

  return NextResponse.json(new ApiResponse(200, {}, "Lecture updated"));
});

// get the attention scores and the points
/**
 * Lecture Attention Score (1–10 scale)
 *
 * Factors:
 * 1. Focus changes → small effect
 *    Equation: focusScoreRaw = e^(-0.1 * focusChangeTimes)
 *
 * 2. Pauses → bigger effect
 *    Equation: pauseScoreRaw = e^(-(totalPauseTime / threshold) * pausePenalty * 0.1)
 */
function getLectureAttentionScore(
  focusChangeTimes: number,
  pauseDurations: number[], // list of pauses in seconds
  threshold: number = 30 // threshold for pause length
): number {
  // --- 1. Focus change effect ---
  const focusScoreRaw = Math.exp(-0.1 * focusChangeTimes);

  // --- 2. Pause effect ---
  const totalPauseTime = pauseDurations.reduce((sum, p) => sum + p, 0);
  const avgPauseTime =
    pauseDurations.length > 0 ? totalPauseTime / pauseDurations.length : 0;

  // If pauses are long, apply stronger penalty
  const pausePenalty = avgPauseTime > threshold ? avgPauseTime / threshold : 1;
  const pauseScoreRaw = Math.exp(
    -(totalPauseTime / threshold) * pausePenalty * 0.1
  );

  // --- Weights (less for focus, more for pauses) ---
  const focusWeight = 0.3;
  const pauseWeight = 0.7;

  // --- Combined score (0–1 scale) ---
  const combinedScore =
    focusScoreRaw * focusWeight + pauseScoreRaw * pauseWeight;

  // --- Scale to 1–10 ---
  return Math.max(1, Math.round(1 + 9 * combinedScore));
};

/**
 * Calculate Lecture Score (0–30 scale)
 *
 * Equation:
 * lectureScore = MAX_LECTURE_SCORE * (lectureAttentionScore / 10)
 */
const MAX_LECTURE_SCORE = 30;
function calculateCoursePoints(
  focusChangeTimes: number,
  pauseDurations: number[],
  threshold: number = 30
): number {
  const attentionScore = getLectureAttentionScore(
    focusChangeTimes,
    pauseDurations,
    threshold
  );

  // Scale to 0–30
  const lectureScore = MAX_LECTURE_SCORE * (attentionScore / 10);

  return Math.max(0, Math.round(lectureScore));
};

// fetch lecture details
export const fetchLectureDetails = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const { userId } = context!;
  const { searchParams } = new URL(req.url);
  const lectureKey = searchParams.get('lectureKey');

  if (!lectureKey) throw new ApiError(400, "Lecture id is required");
  const lecture = await Lecture.findOne({ lectureKey, studentId: userId }).select("contentArray audioArray transcript resources");
  if (!lecture) throw new ApiError(402, "Lecture not found");

  return NextResponse.json(new ApiResponse(200, lecture, "Lecture details fetched"));
});