import { NextRequest, NextResponse } from "next/server";
import { asyncHandler } from "../utils/asynchandler";
import { ApiError } from "../utils/error-handler";
import { User } from "../models/user.model";
import { ApiResponse } from "../utils/response-handler";
import mongoose from "mongoose";
import { cookies } from "next/headers";
import jwt, { JwtPayload } from "jsonwebtoken"
import { MiddlewareContext } from "../../../types/middleware";
import { deleteFromCloudinary, uploadToCloudinary } from "../utils/coludinary-upload";
import { sendMail } from "../utils/send-mail";


// create user
export const createUser = async ({ firstName, lastName, email, password, authBy = "email", ...others }: { firstName: string, lastName: string, email: string, password: string, authBy?: string, [key: string]: any }) => {
    try {
        if ([firstName, lastName, email, password].some(e => e === '')) throw new ApiError(400, "All fields are required");

        const existedUser = await User.findOne({ email });
        if (existedUser) throw new ApiError(402, "User already exist");

        // create new user
        const newUser = await User.create({
            firstName,
            lastName,
            fullName: firstName + ' ' + lastName,
            email,
            password,
            authBy,
            certificatePreferences: {
                certificateName: firstName + ' ' + lastName,
                certificateEmail: email
            },
            ...(others || {})
        });

        if (!newUser) throw new ApiError(401, "Failed to create user");
    } catch (error) {
        console.error(error);

    }
};

// register user by email
export const registerUserByEmail = asyncHandler(async (req: NextRequest) => {
    const { firstName, lastName, email, password } = await req.json();
    if ([firstName, lastName, email, password].some(e => e === '')) throw new ApiError(400, "All fields are required");

    // find user if existed
    const existedUser = await User.findOne({ email });
    if (existedUser) throw new ApiError(402, "User already exist");

    // create new user
    await createUser({ firstName, lastName, email, password, authBy: 'email' });

    // setup password
    const newUser = await User.findOne({ email });
    if (!newUser) throw new ApiError(401, "Failed to create user");


    return NextResponse.json(new ApiResponse(200, {}, "User registered"));
});

// add phone number and username
export const addPhoneAndUserName = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { phoneNumber, countryCode, userName, gender, countryName, emailNotifications, dialCode } = await req.json();

    if ([phoneNumber, countryCode, gender, userName, dialCode].some(e => e === '')) throw new ApiError(400, "All fields are required");

    const user = await User.findById(userId);
    if (!user) throw new ApiError(402, "User not found");

    // check for new email 
    const userByNewUserName = await User.findOne({ userName });
    if (userByNewUserName && user?.userName !== userName) throw new ApiError(402, "Username is already in use");

    user.phoneNumber = phoneNumber;
    user.dialCode = dialCode;
    user.countryCode = countryCode;
    user.country = countryName;
    user.gender = gender;
    user.notificationOptions = { emailNotifications: emailNotifications || false };
    if (userName)
        user.userName = userName;

    user.isAllDetailsFilled = true;

    await user.save({ validateBeforeSave: false });

    return NextResponse.json(new ApiResponse(200, {}, "User details updated"));
});

// generate tokens
export const generateAccessAndRefrehToken = async (userId: mongoose.Types.ObjectId, deviceId: string, deviceDetails: Record<string, any>) => {
    try {
        const user = await User.findById(userId);
        if (!user) throw new ApiError(401, "User not found");
        const accessToken = await user.getAccessToken(deviceId);
        const refreshToken = await user.getRefreshToken(deviceId);

        const tokenData = {
            token: refreshToken,
            deviceId: deviceId,
            deviceInfo: deviceDetails,
        }

        // update or add refresh token
        user.sessions.findIndex((item: Record<string, any>) => item.deviceId === deviceId) !== -1
            ? user.sessions = user.sessions.map((item: Record<string, any>) => item.deviceId === deviceId ? tokenData : item)
            :
            user.sessions?.push(tokenData);

        // save user with updated refresh tokens
        await user.save({ validateBeforeSave: false });
        return { accessToken, refreshToken };
    } catch (error) {
        throw new ApiError(500, "Internal error on generating tokens");
    }
};

// cookie options
const expiresDate = new Date(Date.now() + process.env.LOG_COOKIE_EXPIRY * 24 * 60 * 60 * 1000);
export const cookieOptions = {
    httpOnly: true,
    secure: true,
    sameSite: 'none' as const,
    path: '/',
    expires: expiresDate
};

// setup the authentication logic
export const loginUser = async ({ userId, deviceId, deviceDetails, others }: { userId: mongoose.Types.ObjectId, deviceId: string, deviceDetails: Record<string, any>, others?: Record<string, any> }) => {
    const user = await User.findById(userId);
    // check for login limit
    if (user.sessions?.length === 2) {
        // generate logout token
        const logoutToken = await user.getLogoutToken(deviceId);
        // set the token to cookies
        (await cookies()).set('logoutToken', logoutToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            path: '/',
            maxAge: 30 * 60, // 30 minutes in seconds
            expires: new Date(Date.now() + 30 * 60 * 1000)
        });
        // return the error code
        throw new ApiError(403, "Login limit exceed")
    };

    const { accessToken, refreshToken } = await generateAccessAndRefrehToken(user?._id, deviceId, deviceDetails);

    // set token cookies
    (await cookies()).set('accessToken', accessToken, cookieOptions);
    (await cookies()).set('refreshToken', refreshToken, cookieOptions);

};

// log in using email
export const loginByEmail = asyncHandler(async (req: NextRequest) => {
    const { userKey, password, deviceId, deviceDetails } = await req.json();

    if (!userKey || !password || !deviceId) throw new ApiError(400, "All fields are required");

    // check email
    const user = await User.findOne({
        $or: [
            { email: userKey },
            { userName: userKey },
            { phoneNumber: userKey }
        ]
    });

    if (!user) throw new ApiError(402, "User not exist");

    // check password
    const isPasswordOk = await user.checkPassword(password);
    if (!isPasswordOk) throw new ApiError(401, "Invalid password");

    // login user
    await loginUser({ userId: user._id, deviceId, deviceDetails });

    // check if user has phone number and username
    let isAllDetailsFilled = false;
    if (user.phoneNumber && user.userName) {
        isAllDetailsFilled = true;
    }

    return NextResponse.json(new ApiResponse(200, { redirectToHome: isAllDetailsFilled }, "User logged in"));
});

// logout user
export const logoutUser = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    // userId from token 
    const { userId } = context!;
    const user = await User.findById(userId);
    if (!user) throw new ApiError(400, "User not found");
    // get refresh token from cookies
    const refreshToken = req.cookies.get('refreshToken')?.value;
    // remove the current session from sessions
    user.sessions = user.sessions?.filter((item: Record<string, any>) => item.token !== refreshToken);

    await user.save({ validateBeforeSave: false });


    (await cookies()).delete('accessToken');
    (await cookies()).delete('refreshToken');

    return NextResponse.json(new ApiResponse(200, {}, "User logged out"));
});

// logout by device id
const logoutByDeviceId = async (deviceId: string, userId: any) => {
    const user = await User.findById(userId);
    if (!user) throw new ApiError(400, "User not found");
    // remove the current session from sessions
    user.sessions = user.sessions?.filter((item: Record<string, any>) => item.deviceId !== deviceId);

    await user.save({ validateBeforeSave: false });
};

// logout to clear session and login
export const clearSessionAndLogin = asyncHandler(async (req: NextRequest) => {
    const { sessionDeviceId, deviceId, deviceDetails } = await req.json();
    if (!deviceId || !sessionDeviceId) throw new ApiError(500, "Internal server error");
    // verify token to allow clear
    const logoutToken = await req.cookies.get('logoutToken')?.value;
    if (!logoutToken) throw new ApiError(400, "Logout token is missing");
    // decode the token
    const decodedToken = await jwt.verify(logoutToken, process.env.LOGOUT_TOKEN_SECRET);
    if (!decodedToken || typeof decodedToken !== 'object' || !('_id' in decodedToken)) {
        throw new ApiError(401, "Token time expired");
    }

    // userId from token 
    const userId = (decodedToken as jwt.JwtPayload)._id;
    const tokenDeviceId = (decodedToken as jwt.JwtPayload).deviceId;
    const user = await User.findById(userId);

    // check for device verification
    if (tokenDeviceId !== deviceId) {
        throw new ApiError(401, "Unauthorised request");
    }

    // logout by deviceid
    await logoutByDeviceId(sessionDeviceId, userId);
    // now signup
    await loginUser({ userId, deviceId, deviceDetails });

    return NextResponse.json(new ApiResponse(200, { isRedirectAllowed: user?.isAllDetailsFilled }, "Login session created"));

});

// remove login session
export const removeLoginSession = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { deviceId } = await req.json();
    if (!deviceId) throw new ApiError(400, "Device id is required");
    const { userId } = context!;
    if (!userId) throw new ApiError(401, "Unauthorised request");

    // remove the session
    await logoutByDeviceId(deviceId, userId);

    return NextResponse.json(new ApiResponse(200, {}, "Login session removed"));
});

// fetch login sessions
export const getLoginSessions = asyncHandler(async (req: NextRequest) => {
    const { userId } = await req.json();
    // or fetch from token
    const logoutToken = await req.cookies.get('logoutToken')?.value || "";
    let decodedToken;
    if (logoutToken)
        decodedToken = await jwt.verify(logoutToken, process.env.LOGOUT_TOKEN_SECRET);

    const verifiedData = decodedToken as jwt.JwtPayload;

    if (!userId && !verifiedData) throw new ApiError(401, "Unauthorised request");

    const user_id = userId || verifiedData?._id;
    const user = await User.findById(user_id);
    if (!user) throw new ApiError(402, "Invalid user id");

    const currentRefreshToken = await req.cookies.get('refreshToken')?.value || "";

    // include necessary details only
    const sessions = user.sessions?.map((session: any) => ({
        deviceId: session?.deviceId,
        deviceInfo: session?.deviceInfo,
        lastActive: session?.lastActive,
        createdAt: session?.createdAt,
        isCurrent: session?.token === currentRefreshToken
    }));

    return NextResponse.json(new ApiResponse(200, sessions, "Sessions fetched"));
});

// refresh access token
export const refreshAccessToken = asyncHandler(async (req: NextRequest) => {
    const refreshToken = req.cookies.get('refreshToken')?.value;
    if (!refreshToken) throw new ApiError(400, "Invalid request");
    const verifiedToken = await jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

    if (!verifiedToken || typeof verifiedToken !== 'object' || !('_id' in verifiedToken)) {
        throw new ApiError(401, "Unauthorised request");
    }
    // userId from token
    const decodedToken = (verifiedToken as jwt.JwtPayload);
    const user = await User.findById(decodedToken?._id);
    if (!user) throw new ApiError(402, "User not found");
    // check if refresh token exists
    if (!user.sessions.some((item: Record<string, any>) => item.token === refreshToken)) {
        throw new ApiError(404, "Session not found");
    }
    // generate new access token
    const accessToken = await user.getAccessToken(decodedToken?.deviceId);
    // set new access token cookie
    (await cookies()).set('accessToken', accessToken, cookieOptions);
    return NextResponse.json(new ApiResponse(200, { accessToken }, "Access token refreshed"));
});

// check for auth
export const checkAuth = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    let isAuthenticated = false;
    const user = await User.findById(userId).select("-password -sessions");

    if (!user?.isAllDetailsFilled) throw new ApiError(403, "User details are not complete. Please update your profile");

    if (userId) isAuthenticated = true;

    return NextResponse.json(new ApiResponse(200, { isAuthenticated }, "authentication checked"));
});

// update user
export const updateUser = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { email, userName, firstName, lastName, phoneNumber, countryCode, dialCode, countryName, gender } = await req.json();
    if ([email, userName, firstName, lastName, phoneNumber, countryCode, dialCode, countryName, gender].some(e => e == '')) throw new ApiError(402, "All fields are required");

    // check for new email 
    const user = await User.findById(userId);
    if (email !== user.email) {
        const userByNewEmail = await User.findOne({ email });
        if (userByNewEmail) throw new ApiError(402, "Email is already in use");
    }
    // check for new user name
    if (userName !== user.userName) {
        const userByNewUsername = await User.findOne({ userName });
        if (userByNewUsername) throw new ApiError(402, "Username is already in use");
    }

    const updatedUser = await User.findByIdAndUpdate(userId, {
        firstName,
        lastName,
        fullName: firstName + ' ' + lastName,
        email,
        userName,
        phoneNumber,
        countryCode,
        dialCode,
        countryName,
        gender,
        isAllDetailsFilled: true
    }, { new: true }).select("-password -sessions");

    return NextResponse.json(new ApiResponse(200, updatedUser, "User details updated"));
});

// update password
export const updatePassword = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { currentPassword, newPassword } = await req.json();
    if (!currentPassword || !newPassword) throw new ApiError(400, "All fields are required");

    const user = await User.findById(userId);

    if (!user) throw new ApiError(400, "User not found");

    // check current password
    const isPasswordOk = await user.checkPassword(currentPassword);
    if (!isPasswordOk) throw new ApiError(402, "Invalid current password");

    user.password = newPassword
    user.save({ validateBeforeSave: false });


    return NextResponse.json(new ApiResponse(200, "Password updated"));
});

// update avatar
export const updateAvatar = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId, files } = context!;

    const user = await User.findById(userId);
    if (!user) throw new ApiError(400, "User not found");

    const image = files?.avatar;
    if (!image) throw new ApiError(400, "Avatar file is required");

    const buffer = Buffer.from(await image.arrayBuffer());

    const uploadData = await uploadToCloudinary(buffer, image.name, process.env.CLOUDINARY_USER_FOLDER);
    if (!uploadData) throw new ApiError(402, "Failed to upload avatar");

    if (user.avatar) {
        await deleteFromCloudinary(user.avatar);
    }

    user.avatar = uploadData.url;
    user.save({ validateBeforeSave: false });

    return NextResponse.json(new ApiResponse(200, { avatar: user.avatar }, "Avatar updated"));
});

// update preferences
export const updatePreferences = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { emailNotifications, autoPlay, audioLanguage } = await req.json();
    await User.findByIdAndUpdate(userId, {
        preferences: {
            audioLanguage,
            autoPlay
        },
        notificationOptions: {
            emailNotifications
        },
    }, { new: true });

    return NextResponse.json(new ApiResponse(200, {}, "Preferences updated"));
});

// reset password
export const genearteResetPasswordToken = asyncHandler(async (req: NextRequest) => {
    const { email } = await req.json();
    const user = await User.findOne({ email });

    if (!user) throw new ApiError(402, "User not found");

    const token = await user.generatePasswordResetToken();
    if (!token) throw new ApiError(401, "Unable to get token");

    const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px; padding: 32px 24px; background: #fafbfc;">
      <h2 style="color: #1a202c; margin-bottom: 16px;">Reset your Buckwise password</h2>
      <p style="color: #333; margin-bottom: 24px;">
        We received a request to reset your Buckwise account password. Click the button below to set a new password. This link will expire in <b>1 hour</b>.
      </p>
      <a href="${process.env.CORS_ORIGIN}/update-password/reset?token=${token}" style="display: inline-block; background: #2563eb; color: #fff; text-decoration: none; padding: 12px 28px; border-radius: 6px; font-weight: bold; margin-bottom: 20px;">
        Reset Password
      </a>
      <p style="color: #555; margin-top: 24px;">
        Or copy and paste this link into your browser:<br>
        <a href="${process.env.CORS_ORIGIN}/update-password/reset?token=${token}" style="color: #2563eb;">
          ${process.env.CORS_ORIGIN}/update-password/reset?token=${token}
        </a>
      </p>
      <p style="color: #888; font-size: 13px; margin-top: 32px;">
        If you did not request a password reset, you can safely ignore this email.
      </p>
      <hr style="margin: 32px 0 16px 0; border: none; border-top: 1px solid #eee;">
      <div style="color: #aaa; font-size: 12px; text-align: center;">
        &copy; ${new Date().getFullYear()} Buckwise
      </div>
    </div>
    `
    await sendMail({
        subject: "Reset your Buckwise password",
        sendTo: email,
        html: emailHtml
    });

    return NextResponse.json(new ApiResponse(200, {}, "Email send successfully"));
});

export const validateAndResetPassword = asyncHandler(async (req: NextRequest) => {
    const { token, password } = await req.json();

    if (!token || !password) throw new ApiError(400, "Token is required");

    const decodedToken = await jwt.verify(token, process.env.PASSWORD_RESET_TOKEN_SECRET);

    if (!decodedToken) throw new ApiError(401, "Invalid token");

    const user = await User.findById(decodedToken as JwtPayload);

    if (!user) throw new ApiError(402, "Token Expired");

    user.password = password;
    await user.save({ validateBeforeSave: false });

    return NextResponse.json(new ApiResponse(200, {}, "Password reset successfully"));
});

// queries
export const getUserById = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('id')

    if (!userId) throw new ApiError(400, "userid is required");

    const user = await User.findById(userId).select("-password -refreshToken");

    if (!user) throw new ApiError(402, "User not found");

    return NextResponse.json(new ApiResponse(200, user, "User fetched"));
});

// fetch current user
export const getCurrentUser = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const user = await User.findById(userId).select("-password -sessions");

    if (!user) if (!user) throw new ApiError(402, "User not authorised");


    return NextResponse.json(new ApiResponse(200, user.toObject(), "User fetched"));
});

// get all users list
export const getUsersList = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const userIdObj = new mongoose.Types.ObjectId(userId);
    const userList = await User.aggregate([
        {
            $match: {
                _id: { $ne: userIdObj }
            }
        },
        {
            // checks if there any connection exists 
            $lookup: {
                from: 'connections',
                let: { otherUserId: "$_id" },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $in: [userIdObj, "$members"]
                            }
                        }
                    },
                    {
                        $match: {
                            $expr: {
                                $in: ["$$otherUserId", "$members"]
                            }
                        }
                    },
                    { $limit: 1 }
                ],
                as: "existingConnection"
            }
        },
        {
            $match: {
                "existingConnection": { $size: 0 }
            }
        },
        {
            $lookup: {
                from: 'connectionrequests',
                let: { crUserId: "$_id" },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $and: [
                                    { $eq: ["$from", userIdObj] },
                                    { $eq: ["$to", "$$crUserId"] }
                                ]
                            }
                        }
                    },
                    { $limit: 1 }
                ],
                as: "connectionRequest"
            }
        },
        {
            $addFields: {
                connectionRequest: { $arrayElemAt: ["$connectionRequest", 0] }
            }
        },
        {
            $project: {
                _id: 1,
                userName: 1,
                email: 1,
                avatar: 1,
                request: {
                    id: '$connectionRequest._id',
                    status: '$connectionRequest.status'
                }
            }
        }
    ]);


    return NextResponse.json(new ApiResponse(200, userList, "User fetched"));
}); 