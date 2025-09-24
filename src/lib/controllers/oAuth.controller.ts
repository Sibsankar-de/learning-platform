import { NextRequest, NextResponse } from "next/server";
import { asyncHandler } from "../utils/asynchandler";
import { User } from "../models/user.model";
import { createUser, loginUser } from "./user.controller";
import { cookies } from "next/headers";
import { ApiError } from "../utils/error-handler";

/**
 * Generates a very strong randomized password.
 * @param length Number of characters in the password (default: 32)
 */
export function generateStrongPassword(length: number = 32): string {
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const digits = '0123456789';
    const symbols = '!@#$%^&*()-_=+[]{}|;:,.<>?/~`';
    const all = upper + lower + digits + symbols;

    if (length < 12) throw new Error('Password length should be at least 12 characters for strong security.');

    // Ensure at least one character from each set
    let password = [
        upper[Math.floor(Math.random() * upper.length)],
        lower[Math.floor(Math.random() * lower.length)],
        digits[Math.floor(Math.random() * digits.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
    ];

    // Fill the rest with random characters
    for (let i = password.length; i < length; i++) {
        password.push(all[Math.floor(Math.random() * all.length)]);
    }

    // Shuffle the password to avoid predictable positions
    for (let i = password.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [password[i], password[j]] = [password[j], password[i]];
    }

    return password.join('');
}

// common function to authenticate using oauth
const authenticateUsingOauth = async (
    {
        oauthUserId,
        email,
        firstName,
        lastName,
        authBy,
        deviceId,
        deviceDetails,
        isSocialLogin = true,
        profile_url = ""
    }: {
        oauthUserId?: string,
        email: string,
        firstName: string,
        lastName: string,
        authBy: string,
        deviceId: string,
        deviceDetails: Record<string, any>,
        isSocialLogin?: boolean,
        profile_url?: string
    }) => {
    let isRedirectAllowed = false, isSessionsFull = false;
    // find user for login or create
    let existedUser = await User.findOne({ email });
    // create user if not exist
    if (!existedUser) {
        const password = generateStrongPassword(32);
        await createUser({ firstName, lastName, email, authBy, password });
        existedUser = await User.findOne({ email });
    };

    // set the social link
    if (isSocialLogin && profile_url && !(existedUser.socialLinks.find((e: any) => e.key === authBy))) {
        existedUser.socialLinks.push({
            id: oauthUserId,
            socialMedia: authBy.charAt(0).toUpperCase() + authBy.slice(1),
            key: authBy,
            profile_url,
        });
    }
    await existedUser.save({ validateBeforeSave: false });


    try {
        // login
        await loginUser({ userId: existedUser._id, deviceId, deviceDetails });
    } catch (error) {
        if (existedUser.sessions.length >= 2) {
            isSessionsFull = true;
        }

        return { isRedirectAllowed, isSessionsFull };
    }

    if (existedUser.isAllDetailsFilled) isRedirectAllowed = true;

    return { isRedirectAllowed, isSessionsFull };
};

// GitHub OAuth handlers
export const githubLoginCallback = asyncHandler(async (req: NextRequest) => {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get('code');
    const stateCookie = (await cookies()).get('state');
    let browserData;
    if (stateCookie) {
        browserData = JSON.parse(decodeURIComponent(stateCookie.value));
    }

    // Exchange code for access token
    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
            client_id: process.env.GITHUB_CLIENT_ID!,
            client_secret: process.env.GITHUB_CLIENT_SECRET!,
            code: code || "",
        }),
    });
    const { access_token } = await tokenRes.json();

    // Fetch user profile
    const userRes = await fetch('https://api.github.com/user', {
        headers: { Authorization: `Bearer ${access_token}` },
    });
    const githubUser = await userRes.json();

    // Fetch user email
    const emailRes = await fetch('https://api.github.com/user/emails', {
        headers: { Authorization: `Bearer ${access_token}` },
    });
    const emails = await emailRes.json();


    // Parse names
    const fullName = githubUser.name;
    // Attempt to split, but may not work for all names
    const [firstName, ...restOfName] = fullName?.split(' ') || [];

    const lastName = restOfName.join(' ');

    // get the primary email
    const primaryEmailObj = emails.find((e: Record<string, any>) => e.primary);
    const primaryEmail = primaryEmailObj?.email;

    // create or login user
    const { deviceId, deviceDetails, redirectTo } = browserData!;

    // authenticate using oauth
    const { isRedirectAllowed, isSessionsFull } = await authenticateUsingOauth({
        oauthUserId: githubUser.id,
        email: primaryEmail,
        firstName,
        lastName,
        authBy: 'github',
        deviceId,
        deviceDetails,
        isSocialLogin: true,
        profile_url: githubUser.login ? `https://github.com/${githubUser.login}` : ''
    });

    // check for session
    if (isSessionsFull) {
        return NextResponse.redirect(`${process.env.OAUTH_CLIENT_URI}/account/sessions`);
    }

    const redirect_uri = `${process.env.OAUTH_CLIENT_URI}${isRedirectAllowed ? redirectTo : `/account/details?authBy=github&redirect=${redirectTo}`}`;
    (await cookies()).delete(stateCookie?.name || "");

    return NextResponse.redirect(redirect_uri);
});

// Linkedin OAuth handlers
export const linkedinLoginCallback = asyncHandler(async (req: NextRequest) => {
    const url = new URL(req.url);
    const code = url.searchParams.get('code');
    const stateCookie = (await cookies()).get('state');
    let browserData;
    if (stateCookie) {
        browserData = JSON.parse(decodeURIComponent(stateCookie.value));
    }

    // Exchange code for access token
    const tokenRes = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            grant_type: 'authorization_code',
            code: code!,
            redirect_uri: `${process.env.OAUTH_CALLBACK_URI}/linkedin`,
            client_id: process.env.LINKEDIN_CLIENT_ID!,
            client_secret: process.env.LINKEDIN_CLIENT_SECRET!,
        }),
    });
    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    // Fetch user profile (first name, last name)
    const profileRes = await fetch(
        'https://api.linkedin.com/v2/me',
        {
            headers: { Authorization: `Bearer ${accessToken}` }
        }
    );
    const profile = await profileRes.json();

    // Fetch user email
    const emailRes = await fetch(
        `https://api.linkedin.com/v2/emailAddress?q=members&projection=(elements*(handle~))`,
        {
            headers: { Authorization: `Bearer ${accessToken}` }
        }
    );
    const emailData = await emailRes.json();

    // Parse names and emails from LinkedIn's nested format
    const firstName = profile.firstName?.localized?.en_US || '';
    const lastName = profile.lastName?.localized?.en_US || '';
    const email = emailData.elements?.[0]?.['handle~']?.emailAddress || '';

    // extract browser data
    const { deviceId, deviceDetails, redirectTo } = browserData!;
    // authenticate using oauth
    const { isRedirectAllowed, isSessionsFull } = await authenticateUsingOauth({
        oauthUserId: profile.id,
        email,
        firstName,
        lastName,
        authBy: 'linkedin',
        deviceId,
        deviceDetails,
        isSocialLogin: true,
        profile_url: `https://www.linkedin.com/in/${profile.id}`
    });

    // check for session
    if (isSessionsFull) {
        return NextResponse.redirect(`${process.env.OAUTH_CLIENT_URI}/account/sessions`);
    }

    const redirect_uri = `${process.env.OAUTH_CLIENT_URI}${isRedirectAllowed ? redirectTo : `/account/details?authBy=linkedin&redirect=${redirectTo}`}`;
    (await cookies()).delete(stateCookie?.name || "");

    return NextResponse.redirect(redirect_uri);
});

// Google OAuth handlers
export const googleLoginCallback = asyncHandler(async (req: NextRequest) => {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get('code');
    const stateCookie = (await cookies()).get('state');
    let browserData;
    if (stateCookie) {
        browserData = JSON.parse(decodeURIComponent(stateCookie.value));
    }


    // Exchange code for access token
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            code: code!,
            client_id: process.env.GOOGLE_CLIENT_ID!,
            client_secret: process.env.GOOGLE_CLIENT_SECRET!,
            redirect_uri: `${process.env.OAUTH_CALLBACK_URI}/google`,
            grant_type: 'authorization_code',
        }),
    });
    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    // Get user info
    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` },
    });
    const profile = await userRes.json();

    const email = profile.email;
    const firstName = profile.given_name;
    const lastName = profile.family_name;

    // extract browser data
    const { deviceId, deviceDetails, redirectTo } = browserData;

    // authenticate using oauth
    const { isRedirectAllowed, isSessionsFull } = await authenticateUsingOauth({
        oauthUserId: profile?.sub || "",
        email,
        firstName,
        lastName,
        authBy: 'google',
        deviceId,
        deviceDetails,
        isSocialLogin: false
    });

    // check for session
    if (isSessionsFull) {
        return NextResponse.redirect(`${process.env.OAUTH_CLIENT_URI}/account/sessions`);
    }

    const redirect_uri = `${process.env.OAUTH_CLIENT_URI}${isRedirectAllowed ? redirectTo : `/account/details?authBy=google&redirect=${redirectTo}`}`;
    (await cookies()).delete(stateCookie?.name || "");

    return NextResponse.redirect(redirect_uri);
});