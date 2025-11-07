const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
            lowercase: true,
        },
        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: false,
        },
        savedCodes: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'SavedCode',
            },
        ],
        otp: {
            otpCode: { type: String },
            expiryOTP: { type: Date },
            otpFor: { type: String, enum: ['forgotPassword', 'verifyEmail', 'login'] },
        },
        github: {
            type: String,
        },
        preferenceProgramming: [
            {
                type: String,
            },
        ],
        aboutMe: {
            type: String
        },
        profileImage: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model('User', userSchema);

module.exports = User;
