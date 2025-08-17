import { NextRequest, NextResponse } from "next/server";
import { asyncHandler } from "../utils/asynchandler";
import { MiddlewareContext } from "../../../types/middleware";
import OpenAI from "openai";
import { ApiResponse } from "../utils/response-handler";
import { ApiError } from "../utils/error-handler";
import { generateCourseKey } from "../utils/generate-key";
import { Course, CourseGenMessage, CourseGenRoom } from "../models/course.model";
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";
import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StructuredOutputParser } from "langchain/output_parsers";


// configure langchain with deepseek
const courseMapModel = new ChatOpenAI({
  configuration: {
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
  },
  model: "deepseek/deepseek-chat-v3-0324:free",
  temperature: 0.7,
});

// // openAI lecture model
// const courseMapModel = new ChatOpenAI({
//     apiKey: process.env.OPENAI_API_KEY,
//     model: "gpt-4.1-mini",
//     temperature: 0.6,
// });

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

7. Output Format:
Strictly use this JSON schema:

\`\`\`json
{{
  "course_title": "string (generated based on input)",
  "course_description": "string (generated based on input)",
  "duration_weeks": "number (user-specified or calculated)",
  "level": "string (user-specified or 'Basic to Advanced')",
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
  "final_assessment": {{ "title": "string", "description": "string" }}
}}
\`\`\`

EXAMPLE
USER: "Create a course on Data Science for beginners"
OUTPUT: 

\`\`\`json
{{
  "course_title": "Data Science Fundamentals",
  "course_description": "A comprehensive introduction to Data Science covering Python, Statistics, and Machine Learning.",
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
        {{
          "topic_title": "Statistics Essentials",
          "lectures": [
            {{ 
              "title": "Descriptive Statistics", 
              "description": "Learn key statistical measures such as mean, median, mode, variance, and standard deviation to summarize data.", 
              "time_estimate": 10 
            }},
            {{ 
              "title": "Probability Distributions", 
              "description": "Understand different probability distributions, including normal, binomial, and Poisson, and their applications.", 
              "time_estimate": 15 
            }}
          ],
          "quiz": {{ 
            "title": "Statistics Quiz", 
            "description": "Evaluate your grasp of descriptive statistics and probability distributions through practical questions." 
          }}
        }}
      ]
    }}
  ],
  "final_assessment": {{ 
    "title": "Data Science Capstone Project", 
    "description": "Complete a full-scale data science project from data collection to model deployment, applying all concepts learned during the course." 
  }}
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
  })
});

// parse the course map output
const courseMapParser = StructuredOutputParser.fromZodSchema(CourseMapSchema);

// Function to create a course
export const createCourseMap = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const userId = context?.userId!;
  const { userPrompt, suggestion, roomId } = await req.json();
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

  let courseMap = output as Record<string, any>;
  // content counts
  let totalLectures = 0;
  let totalQuizzes = 0;
  let totalLectureTime = 0;

  // Add keys and labels to lectures and quizzes
  courseMap.weeks.forEach((week: any, index: number) => {
    week.week_number = index + 1; // Ensure week numbers start from 1
    week.week_key = generateCourseKey(week.week_title.trim());
    week.topics.forEach((topic: any) => {
      topic.lectures = topic.lectures.map((lecture: Record<string, any>) => ({
        ...lecture,
        label: lecture.title.trim(),
        key: generateCourseKey(lecture.title.trim())
      }));
      topic.quiz = { ...topic.quiz, label: topic.quiz.title.trim(), key: generateCourseKey(topic.quiz.title.trim()) };
      totalLectures += topic.lectures.length;
      totalQuizzes += 1;
      totalLectureTime += topic.lectures.reduce((sum: number, lecture: Record<string, any>) => sum + lecture.time_estimate, 0);
    });
  })
  courseMap.final_assessment = { ...courseMap.final_assessment, label: courseMap.final_assessment.title.trim(), key: generateCourseKey(courseMap.final_assessment.title.trim()) };

  // add additional properties to courseMap
  courseMap.course_title = courseMap.course_title.trim();
  courseMap.course_description = courseMap.course_description.trim();
  courseMap.totalLectures = totalLectures;
  courseMap.totalQuizzes = totalQuizzes;
  courseMap.totalLectureTime = totalLectureTime;


  if (!courseMap) {
    throw new ApiError(500, "Failed to create course");
  }

  // create the course generation room
  let room;
  if (roomId)
    room = await CourseGenRoom.findById(roomId);
  else {
    room = await CourseGenRoom.create({
      userId,
      title: courseMap.course_title
    });
  }

  // create the user message using prompt
  await CourseGenMessage.create({
    roomId: room._id,
    userId,
    content: {
      message: userPrompt
    },
    isAIResponse: false
  });

  // create the ai response with course map
  await CourseGenMessage.create({
    roomId: room._id,
    userId,
    content: {
      courseMap
    },
    isAIResponse: true
  })


  return NextResponse.json(new ApiResponse(200, courseMap, "Course created successfully!"));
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

export const createCourse = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const userId = context?.userId!;
  const { map, roomId, messageId } = await req.json();

  // get course map from message if not provided
  const message = await CourseGenMessage.findById(messageId);
  let courseMap = map || message?.content?.courseMap;
  // validate course map
  if (!courseMap || !courseMap.weeks || courseMap.weeks.length === 0) {
    throw new ApiError(400, "Invalid course map provided");
  };

  // add the time line to the weeks
  let weekDeadLine = new Date();
  courseMap.weeks.forEach((week: any, index: number) => {
    week.completion_deadline = addDaysWithRule(weekDeadLine);
    weekDeadLine = new Date(week.completion_deadline);
  });

  // create course
  const course = await Course.create({
    courseKey: generateCourseKey(courseMap.course_title),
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
  })

  if (!course) {
    throw new ApiError(500, "Failed to create course");
  }

  // update course generation room
  await CourseGenRoom.findByIdAndUpdate(roomId, {
    isCourseActive: true,
    activeCourseId: course._id
  },
    { new: true }
  );

  // update course generation message
  await CourseGenMessage.findByIdAndUpdate(messageId, {
    isMapUsed: true
  }, { new: true });

  return NextResponse.json(new ApiResponse(200, course, "Course created successfully!"));
});

// update course
export const updateCourse = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
  const userId = context?.userId!;
  const { courseId, map, messageId } = await req.json();
  // get course map from message if not provided
  const message = await CourseGenMessage.findById(messageId);
  const courseMap = map || message?.content?.courseMap;
  // validate course map
  if (!courseId || !courseMap) {
    throw new ApiError(400, "Course ID and updates are required");
  }

  // find the course and update it
  const course = await Course.findByIdAndUpdate(courseId, {
    key: generateCourseKey(courseMap.course_title),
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