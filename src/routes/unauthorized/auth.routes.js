const express = require("express")
const authRoutes = express.Router({ mergeParams: true });

const { signUp, login } = require("../../controller/auth.controller")
const { catchAsyncErrors, validationCatches } = require("../../utils/tryCatch")
const { signupValidation, loginValidation } = require("../../utils/validations")

authRoutes.post("/signup", validationCatches(signupValidation), catchAsyncErrors(signUp))
authRoutes.post("/login", validationCatches(loginValidation), catchAsyncErrors(login))

module.exports = authRoutes

