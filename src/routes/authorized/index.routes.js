
const express = require("express")
const { llmRoutes } = require("./llm.routes")
const { userRoutes } = require("./user.routes")
const authorizedRoutes = express.Router();

authorizedRoutes.use("/LLM", llmRoutes);
authorizedRoutes.use("/user", userRoutes);


module.exports = { authorizedRoutes };

