import mongoose, { Schema, models } from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";
import { on } from "events";

const userSchema = new Schema(
    {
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
        avatar: {
            type: String
        },
        phoneNo: {
            type: String,
            unique: true,
            sparse: true
        },
        countryCode: {
            type: String
        },
        address: {
            type: Object
        },
        password: {
            type: String,
            required: true
        },
        authBy: {
            type: String,
            enum: ["local", "google"],
            default: "local"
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
        courseIds: {
            enrolled: {
                type: [String],
                default: []
            },
            completed: {
                type: [String],
                default: []
            },
            onGoing: {
                type: [String],
                default: []
            }
        },
        refreshToken: {
            type: String
        }
    },
    { timestamps: true }
);

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
})

userSchema.methods.checkPassword = async function (password: string) {
    return await bcrypt.compare(password, this.password)
}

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

userSchema.methods.getAccessToken = async function () {
    return await jwt.sign(
        {
            _id: this._id,
            email: this.email
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

userSchema.methods.getRefreshToken = async function () {
    return await jwt.sign(
        {
            _id: this._id,
            email: this.email
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

// setting devmode
if (process.env.NODE_ENV === 'development' && models.User) {
    delete models.User;
}

export const User = models.User || mongoose.model('User', userSchema);