const statusCodes = require("http-status-codes");
const streamifier = require('streamifier');
const bcrypt = require("bcryptjs")

const User = require("../models/user.model")
const Gist = require("../models/gist.model")
const { HTTPResponse, HTTPError } = require("../utils/response");
const { cloudinary } = require("../helpers/cloudinary")

const getUserCode = async (req, res) => {
    const userIdFromParams = req.params.id;
    const userIdFromToken = req.user?._id;

    if (userIdFromParams !== userIdFromToken.toString()) {
        const error = new HTTPError("You can only access your own Saved codes", statusCodes.CONFLICT);
        return res.status(statusCodes.CONFLICT).json(error);
    }

    const user = await User.findById(userIdFromParams).populate("savedCodes");

    if (!user) {
        const error = new HTTPError("User not found", statusCodes.NOT_FOUND);
        return res.status(statusCodes.NOT_FOUND).json(error);
    }

    if (!user.savedCodes || user.savedCodes.length === 0) {
        const response = new HTTPResponse("No saved code found", []);
        return res.status(statusCodes.OK).json(response);
    }

    const filteredCodes = user.savedCodes.map(code => ({
        prompt: code.prompt,
        code: code.code,
        language: code.language || "unknown",
        codeGeneratedAt: code.createdAt,
    }));

    const response = new HTTPResponse(
        "User codes fetched successfully",
        filteredCodes
    );
    return res.status(statusCodes.OK).json(response);
};

const getUserSharedGist = async (req, res) => {
    let error, response;
    const userId = req?.user?._id;

    const userGist = await Gist.find({ user: userId });

    if (!userGist || userGist.length === 0) {
        error = new HTTPError("No gist found against you", statusCodes.OK);
        return res.status(statusCodes.OK).json(error);
    }

    response = new HTTPResponse("All gists fetched successfully", userGist);
    return res.status(statusCodes.OK).json(response);

}

const getUserProfile = async (req, res) => {
    let error, response
    const userId = req?.user?._id;
    const userProfile = await User.findById(userId).select('email name github preferenceProgramming aboutMe createdAt profileImage');
    if (!userProfile) {
        error = new HTTPError("no such user exist", statusCodes.BAD_REQUEST)
        return res.status(statusCodes.BAD_REQUEST).json(error)
    }
    response = new HTTPResponse("user profile fetched successfully", userProfile)
    return res.status(statusCodes.OK).json(response)
}

const editProfile = async (req, res) => {
    let error, response;
    const userId = req.params.userId;

    const {
        name,
        email,
        password,
        github,
        preferenceProgramming,
        aboutMe
    } = req.body;

    const user = await User.findById(userId);
    if (!user) {
        error = new HTTPError("User not found", statusCodes.NOT_FOUND);
        return res.status(statusCodes.NOT_FOUND).json(error);
    }

    if (name) user.name = name;
    if (email) user.email = email;
    if (github) user.github = github;
    if (preferenceProgramming) user.preferenceProgramming = preferenceProgramming;
    if (aboutMe) user.aboutMe = aboutMe;

    if (password) {
        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword;
    }

    if (req.file) {
        try {
            const streamUpload = () => {
                return new Promise((resolve, reject) => {
                    const stream = cloudinary.uploader.upload_stream(
                        {
                            folder: 'profile_images',
                            public_id: `user_${userId}_${Date.now()}`
                        },
                        (error, result) => {
                            if (result) resolve(result);
                            else reject(error);
                        }
                    );
                    streamifier.createReadStream(req.file.buffer).pipe(stream);
                });
            };

            const result = await streamUpload();
            user.profileImage = result.secure_url;
            user.profileImagePublicId = result.public_id;
        } catch (err) {
            return res.status(500).json({ message: 'Image upload failed', error: err.message });
        }
    }

    await user.save();

    response = new HTTPResponse("Profile updated successfully", { user });
    return res.status(statusCodes.OK).json(response);
};

module.exports = {
    getUserCode,
    getUserSharedGist,
    getUserProfile,
    editProfile
}