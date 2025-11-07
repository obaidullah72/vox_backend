const express = require("express")
const llmRoutes = express.Router({ mergeParams: true });

const { catchAsyncErrors, validationCatches } = require("../../utils/tryCatch")
const { generateCodeValidation } = require("../../utils/validations")
const { generateCode } = require("../../controller/llm.controller")


llmRoutes.post("/generate-code", validationCatches(generateCodeValidation), catchAsyncErrors(generateCode))

module.exports = { llmRoutes }