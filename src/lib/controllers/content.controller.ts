import OpenAI from "openai";
import { asyncHandler } from "../utils/asynchandler";
import { NextRequest, NextResponse } from "next/server";
import { MiddlewareContext } from "../../../types/middleware";
import { ApiResponse } from "../utils/response-handler";
import { ApiError } from "../utils/error-handler";
import { Course } from "../models/course.model";

// Initialize OpenAI client 
const openaiClient = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})

const createLecture = asyncHandler(async(req:NextRequest, context: MiddlewareContext|undefined)=>{
    const userId = context?.userId!;
    const {lectureTitle, courseId} = await req.json();

    if (!lectureTitle || !courseId) throw new ApiError(400, "Lecture title and course ID are required");
    const course = await Course.findById(courseId);
    if (!course) throw new ApiError(404, "Course not found");

    // validate if the user is authorized to create a lecture for this course
    if (course.studentId.toString() !== userId) throw new ApiError(403, "You are not authorized to create a lecture for this course");

    // system message to guide the AI
    const SYSTEM_PROMPT = `
    You are a helpful assistant that generates educational content for online courses.
    `
    // Generate lecture content using OpenAI
    const response = await openaiClient.chat.completions.create({
        model: "gpt-4.1-mini",
        messages: [
            {
                role: "system",
                content: SYSTEM_PROMPT
            },
            {
                role: "user",
                content: `Generate a lecture outline for the course titled "${course.title}" with the title "${lectureTitle}".`
            }
        ],
        temperature: 0.7,
    });

    return NextResponse.json(new ApiResponse(200, {}, "Lecture generated successfully"))
})