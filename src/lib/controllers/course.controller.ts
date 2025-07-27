import { NextRequest, NextResponse } from "next/server";
import { asyncHandler } from "../utils/asynchandler";
import { MiddlewareContext } from "../../../types/middleware";
import OpenAI from "openai";
import { ApiResponse } from "../utils/response-handler";
import { ApiError } from "../utils/error-handler";
import { title } from "process";
import { generateCourseKey } from "../utils/generate-key";
import { Course } from "../models/course.model";


// Initiating OpenAI client with openrouter
const openaiClient = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
})

// Function to create a course
export const createCourse = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const userId = context?.user?._id;
    const { prompt } = await req.json();
    if (!prompt) throw new ApiError(400, "Prompt is required to create a course");

    // Using deepseek to generate course content
    const SYSTEM_PROMPT = `
You are a professional course designer. Generate comprehensive course maps in JSON format based on user requirements. Follow these guidelines precisely:

1. Course Structure:
- Organize content hierarchically: Weeks → Topics → (Lectures + Quizzes)
- Each week must contain atleast 3-4 topics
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

5. Output Format:
- Strictly use this JSON schema:
json
{
  "course_title": "string (generated based on input)",
  "course_description": "string (generated based on input)",
  "duration_weeks": "number (user-specified or calculated)",
  "level": "string (user-specified or 'Basic to Advanced')",
  "weeks": [
    {
      "week_number": "number",
      "topics": [
        {
          "topic_title": "string",
          "lectures": ["string"],
          "quiz": "string"
        }
      ]
    }
  ],
  "final_assessment": "string"
}

EXAMPLE
USER: "Create a course on Data Science for beginners"
OUTPUT: 
{
  "course_title": "Data Science Fundamentals",
  "course_description": "A comprehensive introduction to Data Science covering Python, Statistics, and Machine Learning.",
  "duration_weeks": 2,
  "level": "Beginners",
  "weeks": [
    {
      "week_number": 1,
      "topics": [
        {
          "topic_title": "Python for Data Analysis",
          "lectures": [
            "Pandas Basics",
            "Data Cleaning Techniques",
            "Data Visualization with Matplotlib"
          ],
          "quiz": "Python Data Analysis Quiz"
        },
        {
          "topic_title": "Statistics Essentials",
          "lectures": [
            "Descriptive Statistics",
            "Probability Distributions"
          ],
          "quiz": "Statistics Quiz"
        }
      ]
    },
    {
      "week_number": 2,
      "topics": [
        {
          "topic_title": "Machine Learning Basics",
          "lectures": [
            "Introduction to Supervised Learning",
            "Linear Regression"
          ],
          "quiz": "ML Basics Quiz"
        },
        {
          "topic_title": "Data Science Project",
          "lectures": [
            "Project Setup",
            "Data Exploration",
            "Model Building"
          ],
          "quiz": "Project Review"
        }
      ]
    }
  ],
  "final_assessment": "Data Science Capstone Project"
}
`
    // generate response
    const response = await openaiClient.chat.completions.create({
        model: "deepseek/deepseek-chat-v3-0324:free",
        messages: [
            {
                role: "system",
                content: SYSTEM_PROMPT
            },
            {
                role: "user",
                content: prompt
            }
        ],
        response_format: {
            type: 'json_schema',
            json_schema: {
                strict: true,
                name: 'Course Map',
                schema: {
                    course_title: { type: 'string' },
                    course_description: { type: 'string' },
                    duration_weeks: { type: 'number' },
                    level: { type: 'string' },
                    weeks: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                week_number: { type: 'number' },
                                topics: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            topic_title: { type: 'string' },
                                            lectures: { type: 'array', items: { type: 'string' } },
                                            quiz: { type: 'string' }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    final_assessment: { type: 'string' }
                }
            }
        }
    });

    const generatedMap = response.choices[0].message.content;
    if (!generatedMap || generatedMap.length === 0) {
        throw new ApiError(500, "Failed to generate valid course map");
    }

    // courseMap structure
    let courseMap = JSON.parse(generatedMap);
    // content counts
    let totalLectures = 0;
    let totalQuizzes = 0;

    // Add keys and labels to lectures and quizzes
    courseMap.weeks.forEach((week: any, index: number) => {
        week.week_number = index + 1; // Ensure week numbers start from 1
        week.topics.forEach((topic: any) => {
            topic.lectures = topic.lectures.map((lecture: string) => ({
                label: lecture.trim(),
                Key: generateCourseKey(lecture.trim())
            }));
            topic.quiz = { label: topic.quiz.trim(), Key: generateCourseKey(topic.quiz.trim()) };
            totalLectures += topic.lectures.length;
            totalQuizzes += 1;
        });
    })
    courseMap.final_assessment = { label: courseMap.final_assessment.trim(), Key: generateCourseKey(courseMap.final_assessment.trim()) };

    courseMap.course_title = courseMap.course_title.trim();
    courseMap.course_description = courseMap.course_description.trim();

    const course = await Course.create({
        key: generateCourseKey(courseMap.course_title),
        studentId: userId,
        title: courseMap.course_title,
        description: courseMap.course_description,
        level: courseMap.level || "Basic to Advanced",
        course_weeks: courseMap.duration_weeks,
        courseMap: courseMap.weeks,
        final_assessment: courseMap.final_assessment,
        contentCounts: {
            lectures: totalLectures,
            quizzes: totalQuizzes,
            assessments: 1,
            exercises: 0
        },
    })

    if (!course) {
        throw new ApiError(500, "Failed to create course");
    }

    return NextResponse.json(new ApiResponse(200, course, "Course created successfully!"));
})