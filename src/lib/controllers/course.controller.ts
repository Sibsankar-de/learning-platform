import { NextRequest, NextResponse } from "next/server";
import { asyncHandler } from "../utils/asynchandler";
import { MiddlewareContext } from "../../../types/middleware";
import { ApiResponse } from "../utils/response-handler";
import { ApiError } from "../utils/error-handler";
import { generateContentKey } from "../utils/generate-key";
import { Course } from "../models/course.model";
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";
import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StructuredOutputParser } from "langchain/output_parsers";
import { ChatMessage, ChatRoom } from "../models/assistant.model";
import mongoose from "mongoose";


// configure langchain with deepseek
// const courseMapModel = new ChatOpenAI({
//   configuration: {
//     baseURL: "https://openrouter.ai/api/v1",
//     apiKey: process.env.OPENROUTER_API_KEY,
//   },
//   model: "deepseek/deepseek-chat-v3-0324:free",
//   temperature: 0.7,
// });

// // openAI lecture model
const courseMapModel = new ChatOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  model: "gpt-4.1-mini",
  temperature: 0.6,
});

// course generation system prompt
const SYSTEM_PROMPT = `
You are a professional course designer. Generate comprehensive course maps in JSON format based on user requirements. Follow these guidelines precisely:

1. Course Structure:
- Organize content hierarchically: Weeks → Topics → (Lectures + Quizzes)
- Each week must contain at least 3-4 topics
- Each topic must include:
  * 2-4 lecture titles covering subtopics
  * 1 quiz (placed mid-topic or end-of-topic)
- Final week must include a comprehensive final assessment

2. Duration Handling:
- If user specifies duration (1-4 weeks), use exactly that
- If unspecified, determine duration (1-4 weeks) based on:
  * Course complexity
  * Amount of material needed to cover fundamentals to advanced concepts
  * Default to 2 weeks for moderate complexity

3. Difficulty Levels:
- Default progression: Basic → Intermediate → Advanced
- If user specifies level, maintain consistent difficulty
- Ensure logical progression between topics

4. Content Requirements:
- Use professional, industry-standard terminology
- Lecture titles should be specific and actionable
- Quizzes should test practical application
- Final assessment should be comprehensive (project/exam/case study)

5. Estimated Time Requirements:
- For each lecture, the "time_estimate" must be a number representing the number of minutes (e.g., 15), between 5 and 20 (inclusive).
- Do NOT include "min", "minutes", or any text—just the number.
- Do NOT include "time_estimate" for quizzes or the final assessment.
- If more content is needed, add more lectures instead of increasing the time_estimate above 20.

6. Existing Course Map Handling:
- If a course map is provided in the CONTEXT, update and enhance it according to the user's requirements and instructions.
- Ensure the updated course map follows all guidelines above and maintains the required JSON schema.
- Only modify relevant sections based on the new prompt, preserving existing structure where appropriate.

7. Thumbnail handleing
- Web scrape a best relavent valid image for the course. Use that image url as the course thumbnail

7. Output Format:
Strictly use this JSON schema:

\`\`\`json
{{
  "course_title": "string (generated based on input)",
  "course_description": "string (generated based on input)",
  "duration_weeks": "number (user-specified or calculated)",
  "level": "string (user-specified or 'Basic to Advanced')",
  "thumbnail": "string of the image url",
  "weeks": [
    {{
      "week_number": "number",
      "week_title": "string (generated based on input)",
      "topics": [
        {{
          "topic_title": "string",
          "lectures": [
            {{ "title": "string", "description": "string", "time_estimate": "number (e.g. 15)" }}
          ],
          "quiz": {{ "title": "string", "description": "string" }}
        }}
      ]
    }}
  ],
  "final_assessment": {{ "title": "string", "description": "string" }},
  "tags": ["relevant", "keywords", "derived", "from", "user", "prompt"]
}}
\`\`\`

EXAMPLE
USER: "Create a course on Data Science for beginners"
OUTPUT: 

\`\`\`json
{{
  "course_title": "Data Science Fundamentals",
  "course_description": "A comprehensive introduction to Data Science covering Python, Statistics, and Machine Learning.",
  "thumbnail": "https://image-url",
  "duration_weeks": 2,
  "level": "Beginners",
  "weeks": [
    {{
      "week_number": 1,
      "week_title": "Introduction to Data Science",
      "topics": [
        {{
          "topic_title": "Python for Data Analysis",
          "lectures": [
            {{ 
              "title": "Pandas Basics", 
              "description": "Learn how to use Pandas for data manipulation, including creating DataFrames, selecting data, and performing basic operations.", 
              "time_estimate": 15 
            }},
            {{ 
              "title": "Data Cleaning Techniques", 
              "description": "Explore methods to handle missing values, remove duplicates, and correct inconsistent data for accurate analysis.", 
              "time_estimate": 10 
            }},
            {{ 
              "title": "Data Visualization with Matplotlib", 
              "description": "Understand how to create charts, plots, and graphs using Matplotlib to visually represent data insights.", 
              "time_estimate": 20 
            }}
          ],
          "quiz": {{ 
            "title": "Python Data Analysis Quiz", 
            "description": "Test your understanding of Python data handling, cleaning, and visualization concepts covered in this topic." 
          }}
        }},
        More topics for this week...
      ]
    }},
    More weeks according to course...
  ],
  "final_assessment": {{ 
    "title": "Data Science Capstone Project", 
    "description": "Complete a full-scale data science project from data collection to model deployment, applying all concepts learned during the course." 
  }},
  "tags": ["relevant", "keywords", "derived", "from", "user", "prompt"]
}}
\`\`\`

CONTEXT: {suggestion}
`

const courseMapPromptTemplate = ChatPromptTemplate.fromMessages([
  ["system", SYSTEM_PROMPT],
  ["user", "Generate a course map based on the following requirements: {prompt}"],
])

// Course output schema
const CourseMapSchema = z.object({
  course_title: z.string(),
  course_description: z.string(),
  thumbnail: z.string().optional().nullable(),
  duration_weeks: z.number(),
  level: z.string(),
  weeks: z.array(
    z.object({
      week_number: z.number(),
      week_title: z.string(),
      topics: z.array(
        z.object({
          topic_title: z.string(),
          lectures: z.array(
            z.object({
              title: z.string(),
              description: z.string(),
              time_estimate: z.number()
            })
          ),
          quiz: z.object({
            title: z.string(),
            description: z.string()
          })
        })
      )
    })
  ),
  final_assessment: z.object({
    title: z.string(),
    description: z.string()
  }),
  tags: z.array(z.string()).optional()
});

// parse the course map output
const courseMapParser = StructuredOutputParser.fromZodSchema(CourseMapSchema);

// Function to create a course
export const createCourseMap = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const userId = context?.userId!;
  const { userPrompt, suggestion, suggestionMessageId, roomId } = await req.json();
  if (!userPrompt) throw new ApiError(400, "Prompt is required to create a course");

  // setup the chain
  const chain = RunnableSequence.from([
    courseMapPromptTemplate,
    courseMapModel.withConfig({
      response_format: { type: "json_object" } // Force JSON output
    })
  ]).pipe(courseMapParser);

  // get output from the chain
  const output = await chain.invoke({
    suggestion: suggestion || "",
    prompt: userPrompt,
  });

  if (!output) {
    throw new ApiError(500, "Failed to create course");
  }

  let courseMap = output as Record<string, any>;


  // content counts
  let totalLectures = 0;
  let totalQuizzes = 0;
  let totalLectureTime = 0;

  // Add keys and labels to lectures and quizzes
  courseMap.weeks.forEach((week: any, index: number) => {
    week.week_number = index + 1; // Ensure week numbers start from 1
    week.week_key = generateContentKey(week.week_title.trim());
    // update topics array with new lectures and quiz objects
    week.topics = week.topics.map((topic: any) => {
      topic.topic_key = generateContentKey(topic.topic_title);
      const updatedLectures = topic.lectures.map((lecture: Record<string, any>) => ({
        ...lecture,
        label: lecture.title.trim(),
        key: generateContentKey(lecture.title.trim()),
        isCompleted: false,
        completedOn: null
      }));
      const updatedQuiz = { ...topic.quiz, label: topic.quiz.title.trim(), key: generateContentKey(topic.quiz.title.trim()), isCompleted: false, completedOn: null };
      totalLectures += updatedLectures.length;
      totalQuizzes += 1;
      totalLectureTime += updatedLectures.reduce((sum: number, lecture: Record<string, any>) => sum + lecture.time_estimate, 0);
      return {
        ...topic,
        lectures: updatedLectures,
        quiz: updatedQuiz
      };
    });
  });
  courseMap.final_assessment = { ...courseMap.final_assessment, label: courseMap.final_assessment.title.trim(), key: generateContentKey(courseMap.final_assessment.title.trim()), isCompleted: false, completedOn: null };

  // add additional properties to courseMap
  courseMap.course_title = courseMap.course_title.trim();
  courseMap.course_description = courseMap.course_description.trim();
  courseMap.totalLectures = totalLectures;
  courseMap.totalQuizzes = totalQuizzes;
  courseMap.totalLectureTime = totalLectureTime;

  // create the course generation room
  let room;
  if (roomId)
    room = await ChatRoom.findById(roomId);
  else {
    room = await ChatRoom.create({
      userId,
      title: courseMap.course_title,
      roomType: 'create',
      createType: 'course'
    });
  }

  // create the user message using prompt
  await ChatMessage.create({
    roomId: room._id,
    userId,
    messageFor: 'user',
    content: {
      message: userPrompt
    },
    isAIResponse: false
  });

  // create the ai response with course map
  const courseMessage = await ChatMessage.create({
    roomId: room._id,
    userId,
    messageFor: 'course',
    content: {
      courseMap
    },
    isAIResponse: true
  });

  // update the suggestion message
  if (suggestionMessageId && suggestion) {
    await ChatMessage.findByIdAndUpdate(suggestionMessageId, { isModified: true }, { new: true });
  }


  return NextResponse.json(new ApiResponse(200, courseMessage, "Coursemap created successfully"));
});


// create course using course map
// function to create date
function addDaysWithRule(baseDate: Date): Date {
  const result = new Date(baseDate);

  // check if after 6:00 PM
  if (result.getHours() >= 18) {
    result.setDate(result.getDate() + 7);
  } else {
    result.setDate(result.getDate() + 6);
  }

  // set time to 23:59:00
  result.setHours(23, 59, 0, 0);

  return result;
}

// create the course with all relavent fields
export const createCourse = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const userId = context?.userId!;
  const { map, roomId, messageId } = await req.json();


  // get course map from message if not provided
  const message = await ChatMessage.findById(messageId);
  let courseMap = map || message?.content?.courseMap;
  // validate course map
  if (!courseMap || !courseMap.weeks || courseMap.weeks.length === 0) {
    throw new ApiError(400, "Invalid course map provided");
  };

  const courseKey = generateContentKey(courseMap.course_title);

  // check for existed course
  const existedCourse = await Course.findOne({ courseKey, studentId: userId });
  if (existedCourse) {
    return NextResponse.json(new ApiResponse(200, { courseKey }, "Course fetched"));
  };

  // setting the deadline
  let weekDeadLine = new Date();
  // Setting the time line
  courseMap.weeks.forEach((week: any, index: number) => {
    // add the time line to the weeks
    week.completion_deadline = addDaysWithRule(weekDeadLine);
    weekDeadLine = new Date(week.completion_deadline);
  });

  // first content
  const firstContent = courseMap.weeks[0].topics[0].lectures[0];

  // create course
  const course = await Course.create({
    courseKey,
    studentId: userId,
    generatedFrom: messageId,
    title: courseMap.course_title,
    description: courseMap.course_description,
    thumbnail: courseMap?.thumbnail || "",
    level: courseMap.level || "Basic to Advanced",
    totalWeeks: courseMap.duration_weeks,
    courseMap: courseMap.weeks,
    finalAssessment: courseMap.final_assessment,
    contentCounts: {
      lectures: courseMap.totalLectures,
      quizzes: courseMap.totalQuizzes,
      assessments: 1,
      exercises: 0,
      total: courseMap.totalLectures + courseMap.totalQuizzes + 1
    },
    totalLectureTime: courseMap.totalLectureTime,
    nextContent: {
      key: firstContent.key,
      label: firstContent.label,
      contentType: 'lecture',
    },
    tags: courseMap.tags || []
  });

  // checkpoint
  if (!course) {
    throw new ApiError(500, "Failed to create course");
  };

  // update course generation room
  await ChatRoom.findByIdAndUpdate(roomId, {
    isCreateActive: true,
    activeCreateId: course._id
  },
    { new: true }
  );

  // update course generation message
  await ChatMessage.findByIdAndUpdate(messageId, {
    isMapUsed: true
  }, { new: true });

  return NextResponse.json(new ApiResponse(200, { courseKey: course.courseKey }, "Course created successfully!"));
});

// update course
export const updateCourse = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const userId = context?.userId!;
  const { courseId, map, messageId } = await req.json();
  // get course map from message if not provided
  const message = await ChatMessage.findById(messageId);
  const courseMap = map || message?.content?.courseMap;
  // validate course map
  if (!courseId || !courseMap) {
    throw new ApiError(400, "Course ID and updates are required");
  }

  // find the course and update it
  const course = await Course.findByIdAndUpdate(courseId, {
    key: generateContentKey(courseMap.course_title),
    studentId: userId,
    title: courseMap.course_title,
    description: courseMap.course_description,
    level: courseMap.level || "Basic to Advanced",
    total_weeks: courseMap.duration_weeks,
    courseMap: courseMap.weeks,
    final_assessment: courseMap.final_assessment,
    contentCounts: {
      lectures: courseMap.totalLectures,
      quizzes: courseMap.totalQuizzes,
      assessments: 1,
      exercises: 0
    },
    totalLectureTime: courseMap.totalLectureTime
  }, { new: true });

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  return NextResponse.json(new ApiResponse(200, course, "Course updated successfully!"));
});

// get the course
export const getCourse = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const { userId } = context!;
  const { searchParams } = new URL(req.url);
  const courseKey = searchParams.get('courseKey');

  if (!courseKey) throw new ApiError(400, "Coursekey is required");

  const course = await Course.findOne({ courseKey, studentId: userId }).select('-pointsBreakdown -generatedFrom');;

  if (!course) throw new ApiError(404, "Course not found");

  return NextResponse.json(new ApiResponse(200, course, "course fetched"));
});

// get course list
export const getCourseList = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const { userId } = context!;
  const { searchParams } = new URL(req.url);
  const filter = searchParams.get('filter');

  // fetch course list based on filter
  const match = { isCompleted: filter === 'completed' };

  const courseList = await Course.aggregate([
    {
      $match: {
        studentId: new mongoose.Types.ObjectId(userId),
        ...match
      }
    },
    {
      $addFields: {
        sortDate: {
          $ifNull: ["$lastCompletedContent.date", "$createdAt"]
        }
      }
    },
    {
      $sort: { sortDate: -1 }
    },
    {
      $project: {
        courseMap: 0,
        pointsBreakDown: 0,
        consistancy: 0,
        finalAssessment: 0,
        contentCounts: 0,
        completedContentCounts: 0
      }
    }
  ]);

  return NextResponse.json(new ApiResponse(200, courseList, "Course list fetched"));
});