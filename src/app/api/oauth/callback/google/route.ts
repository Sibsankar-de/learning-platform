import { googleLoginCallback } from "@/lib/controllers/oAuth.controller";
import { NextRequest } from "next/server";

export const GET = (req: NextRequest) => {
    return googleLoginCallback(req);
};