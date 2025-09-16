import { NextRequest, NextResponse } from "next/server";

export const GET = (req: NextRequest) => {
    const { searchParams } = new URL(req.url);
    const source = searchParams.get('source');
    const state = searchParams.get('state');
    let redirect_uri = '';

    // google endpoint
    if (source === 'google') {
        redirect_uri = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.GOOGLE_CLIENT_ID}&redirect_uri=${process.env.OAUTH_CALLBACK_URI}/google&response_type=code&scope=openid%20email%20profile&access_type=offline&state=${JSON.stringify(state)}`;
    }

    return NextResponse.redirect(redirect_uri);
};