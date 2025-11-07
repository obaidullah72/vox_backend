const express = require("express")
const userPublicRoutes = express.Router({ mergeParams: true });

const { catchAsyncErrors, validationCatches } = require("../../utils/tryCatch")
const { forgotPassword, verifyOtp, setPassword } = require("../../controller/userPublic.controller")
const { forgotPasswordValidation, verifyOtpValidation, setPasswordValidation } = require("../../utils/validations")

userPublicRoutes.post("/forgot-password", validationCatches(forgotPasswordValidation), catchAsyncErrors(forgotPassword))
userPublicRoutes.post("/verify-otp", validationCatches(verifyOtpValidation), catchAsyncErrors(verifyOtp))
userPublicRoutes.post("/set-new-password", validationCatches(setPasswordValidation), catchAsyncErrors(setPassword))

module.exports = userPublicRoutes

