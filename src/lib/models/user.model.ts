import mongoose, { Schema, models } from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";
import { browser } from "process";

const sessionSchema = new Schema({
    token: {
        type: String
    },
    deviceId: {
        type: String,
        default: ""
    },
    deviceInfo: {
        deviceName: {
            type: String,
            default: ""
        },
        osName: {
            type: String,
            default: ""
        },
        osVersion: {
            type: String,
            default: ""
        },
        browserName: {
            type: String,
            default: ""
        },
        browserVersion: {
            type: String,
            default: ""
        },
        ipAddress: {
            type: String,
            default: ""
        },
        userAgent: {
            type: String,
            default: ""
        }
    },
    lastActive: {
        type: Date,
        default: Date.now()
    },
    createdAt: {
        type: Date,
        default: Date.now()
    }
}, { _id: false });

// social link schema
const socialLinkSchema = new Schema({
    id: {
        type: String
    },
    socialMedia: {
        type: String
    },
    key: {
        type: String
    },
    profile_url: {
        type: String
    },
    linkedAt: {
        type: Date,
        default: Date.now()
    }
}, { _id: false });

const userSchema = new Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
    },
    fullName: {
        type: String,
        required: true
    },
    userName: {
        type: String,
        unique: true,
        sparse: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    avatar: {
        type: String
    },
    countryName: {
        type: String
    },
    dialCode: {
        type: String
    },
    countryCode: {
        type: String
    },
    phoneNumber: {
        type: String,
        unique: true,
        sparse: true
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'others']
    },
    address: {
        type: Object
    },
    authBy: {
        type: String,
        enum: ["email", "google", "github", "linkedin"],
        default: "email"
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    isPhoneNoVerified: {
        type: Boolean,
        default: false
    },
    role: {
        type: String,
        default: "student"
    },
    isAllDetailsFilled: {
        type: Boolean,
        default: false
    },
    preferences: {
        audioLanguage: {
            language_code: {
                type: String,
                default: "en-IN"
            },
            language_name: {
                type: String,
                default: "English"
            }
        },
        lectureTutor: {
            type: String,
        },
        playbackSpeed: {
            type: Number,
            default: 1.0
        },
        caption: {
            type: Boolean,
            default: true
        },
        autoPlay: {
            type: Boolean,
            default: true
        },
        lectureLevel: {
            type: String,
            default: "Intermediate",
            enum: ['Beginner', 'Intermediate', 'Advanced']
        }
    },
    notificationOptions: {
        emailNotifications: {
            type: Boolean,
            default: false
        }
    },
    socialLinks: {
        type: [socialLinkSchema],
        default: []
    },
    certificatePreferences: {
        certificateName: {
            type: String,
            default: ""
        },
        certificateEmail: {
            type: String,
            default: ""
        }
    },
    sessions: {
        type: [sessionSchema],
        default: []
    }
},
    { timestamps: true }
);

// hash the password before storing
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
})

// method to check the password
userSchema.methods.checkPassword = async function (password: string) {
    return await bcrypt.compare(password, this.password)
}

// get the password reset token
userSchema.methods.generatePasswordResetToken = async function () {
    return await jwt.sign(
        {
            _id: this._id,
            email: this.email
        },
        process.env.PASSWORD_RESET_TOKEN_SECRET,
        {
            expiresIn: '1h'
        }
    )
}

// generate accesstoken
userSchema.methods.getAccessToken = async function (deviceId: string) {
    return await jwt.sign(
        {
            _id: this._id,
            email: this.email,
            deviceId: deviceId || "",
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

// generate refreshtoken
userSchema.methods.getRefreshToken = async function (deviceId: string) {
    return await jwt.sign(
        {
            _id: this._id,
            email: this.email,
            deviceId: deviceId || "",
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

// generate logout token
userSchema.methods.getLogoutToken = async function (deviceId: string) {
    return await jwt.sign(
        {
            _id: this._id,
            email: this.email,
            deviceId: deviceId || "",
        },
        process.env.LOGOUT_TOKEN_SECRET,
        {
            expiresIn: process.env.LOGOUT_TOKEN_EXPIRY
        }
    )
}

// setting devmode
if (process.env.NODE_ENV === 'development' && models.User) {
    delete models.User;
}

export const User = models.User || mongoose.model('User', userSchema);