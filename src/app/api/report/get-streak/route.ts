import { fetchStreakDataByMonth } from "@/lib/controllers/report.controller"
import { verifyAuth } from "@/lib/middlewares/auth.middleware"
import { runMiddlewares } from "@/lib/utils/middlewareControll"
import { withDbAndCors } from "@/lib/utils/withDbAndCors"
import { NextRequest } from "next/server"

export const GET = withDbAndCors(async (req: NextRequest) => {
    const context = await runMiddlewares(req, [verifyAuth]);
    return fetchStreakDataByMonth(req, context);
})