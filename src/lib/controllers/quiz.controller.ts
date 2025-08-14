import { NextRequest, NextResponse } from "next/server";
import { asyncHandler } from "../utils/asynchandler";
import { MiddlewareContext } from "../../../types/middleware";
import { ApiResponse } from "../utils/response-handler";

export const createQuiz = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { generatedQuiz, quizKey, courseId, quizDetails } = await req.json();

    return NextResponse.json(new ApiResponse(200, {}, "Quiz generated successfully"));
});