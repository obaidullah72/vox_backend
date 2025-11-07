const statusCodes = require("http-status-codes");

const User = require("../models/user.model");
const Gist = require("../models/gist.model")
const SavedCode = require("../models/savedCode.model");
const { HTTPResponse } = require("../utils/response");
const { generateCodeFromAI } = require("../helpers/llm.helper");
const shareCodeOnGist = require("../helpers/gist.share");

const generateCode = async (req, res) => {
    const userId = req.user?._id;
    const { message, isShare, isSave, language } = req.body;

    const result = await generateCodeFromAI(message);

    let sharedUrl = null;
    if (isShare) {
        sharedUrl = await shareCodeOnGist(result, null, message);
        await Gist.create({
            user:userId,
            prompt: message,
            url: sharedUrl
        })
    }

    let savedCodeId = null;
    if (isSave) {
        const saved = await SavedCode.create({
            user: userId,
            prompt: message,
            code: result,
            language: language || "Unknown",
        });

        savedCodeId = saved._id;

        await User.findByIdAndUpdate(userId, {
            $push: { savedCodes: savedCodeId }
        });
    }

    const response = new HTTPResponse("Code generated successfully", {
        code: result,
        url: sharedUrl,
        language: language || "Unknown",
    });

    return res.status(statusCodes.CREATED).json(response);
};

module.exports = {
    generateCode
};
