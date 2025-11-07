const statusCodes = require("http-status-codes");
const bcrypt = require("bcryptjs")

const User = require("../models/user.model");
const { HTTPResponse, HTTPError } = require("../utils/response");
const { sendEmail } = require("../helpers/mailer/sendEmail");
const { forgotPassword: forgotPasswordTemplate } = require("../helpers/emailTemplates/forgotPassword");

const forgotPassword = async (req, res) => {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        const error = new HTTPError("No such Email exists", statusCodes.NOT_FOUND);
        return res.status(statusCodes.NOT_FOUND).json(error);
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiryOTP = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    user.otp = {
        otpCode,
        expiryOTP,
        otpFor: "forgotPassword",
    };

    await user.save();

    const emailContent = forgotPasswordTemplate(otpCode, user.name || "User");
    await sendEmail({ to: email, ...emailContent });

    const response = new HTTPResponse("OTP has been sent to your email.", []);
    return res.status(statusCodes.OK).json(response);
};

const verifyOtp = async (req, res) => {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user || !user.otp || user.otp.otpFor !== "forgotPassword") {
        const error = new HTTPError("Invalid request or OTP not found", statusCodes.NOT_FOUND);
        return res.status(statusCodes.NOT_FOUND).json(error);
    }

    const { otpCode, expiryOTP } = user.otp;

    if (otpCode !== otp) {
        const error = new HTTPError("Incorrect OTP", statusCodes.CONFLICT);
        return res.status(statusCodes.CONFLICT).json(error);
    }

    if (new Date() > new Date(expiryOTP)) {
        const error = new HTTPError("OTP has expired", statusCodes.GONE);
        return res.status(statusCodes.GONE).json(error);
    }

    user.otp = undefined;
    user.password = null;
    await user.save();

    const response = new HTTPResponse("OTP verified successfully", []);
    return res.status(statusCodes.OK).json(response);
};

const setPassword = async (req, res) => {
    const { email, newPassword } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        const error = new HTTPError("User not found", statusCodes.NOT_FOUND);
        return res.status(statusCodes.NOT_FOUND).json(error);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    const response = new HTTPResponse("Password has been reset successfully", []);
    return res.status(statusCodes.OK).json(response);
};


module.exports = {
    forgotPassword,
    verifyOtp,
    setPassword
};
