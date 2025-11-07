const express = require("express")
const authRoutes = require("./auth.routes")
const userPublicRoutes = require("./userPublic.routes")

const unauthorizedRoutes = express.Router();

unauthorizedRoutes.use("/auth", authRoutes);
unauthorizedRoutes.use("/public/users", userPublicRoutes);


module.exports = unauthorizedRoutes;

