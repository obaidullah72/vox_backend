const express = require("express")
const userRoutes = express.Router({ mergeParams: true });

const { catchAsyncErrors } = require("../../utils/tryCatch")
const upload = require("../../config/multer")
const { getUserCode, getUserSharedGist, getUserProfile, editProfile } = require("../../controller/user.controller");
const { getUserStats } = require("../../controller/stats.controller");


userRoutes.get("/my-saved-codes/:id", catchAsyncErrors(getUserCode))
userRoutes.get("/my-gists", catchAsyncErrors(getUserSharedGist))
userRoutes.get("/profile", catchAsyncErrors(getUserProfile))
userRoutes.patch("/edit-profile/:userId", upload.single('profileImage'), catchAsyncErrors(editProfile))

userRoutes.get("/stats", catchAsyncErrors(getUserStats));

module.exports = { userRoutes }