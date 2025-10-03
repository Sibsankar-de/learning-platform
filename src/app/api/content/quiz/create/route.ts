import { createCourseQuiz, createTestSeriesQuiz } from "@/lib/controllers/quiz.controller"
import { verifyAuth } from "@/lib/middlewares/auth.middleware"
import { runMiddlewares } from "@/lib/utils/middlewareControll"
import { withDbAndCors } from "@/lib/utils/withDbAndCors"
import { NextRequest } from "next/server"

export const POST = withDbAndCors(async (req: NextRequest) => {
    const { searchParams } = new URL(req.url);
    const createFor = searchParams.get('createFor') || 'course'; // course or test
    const context = await runMiddlewares(req, [verifyAuth]);

    if (createFor === 'test') {
        return createTestSeriesQuiz(req, context);
    }
    return createCourseQuiz(req, context);
})