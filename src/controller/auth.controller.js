const bcrypt = require("bcryptjs");
const statusCodes = require("http-status-codes");
const jwt = require("jsonwebtoken")

const User = require("../models/user.model");
const { HTTPResponse, HTTPError } = require("../utils/response");

const signUp = async (req, res) => {
    const { name, email, password, github, preferenceProgramming, aboutMe } = req.body;
    const normalizedEmail = email.toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
        const error = new HTTPError("Email already exists, try logging in.", statusCodes.CONFLICT);
        return res.status(statusCodes.CONFLICT).json(error);
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
        name,
        email: normalizedEmail,
        password: hashedPassword,
        github,
        preferenceProgramming,
        aboutMe
    });

    await newUser.save();

    const response = new HTTPResponse("User created successfully", {
        user: {
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            createdAt: newUser.createdAt,
        }
    });

    return res.status(statusCodes.CREATED).json(response);

};

const login = async (req, res) => {
    let error, response;
    const { email, password } = req.body;
    const userExist = await User.findOne({ email: email.toLowerCase() });
    if (!userExist) {
        error = new HTTPError("Invalid Email or password", statusCodes.BAD_REQUEST);
        return res.status(statusCodes.BAD_REQUEST).json(error);
    }
    if (userExist?.password === null) {
        error = new HTTPError("you might have requested a password reset, please check your email and set your new password then try login.", statusCodes.BAD_REQUEST);
        return res.status(statusCodes.BAD_REQUEST).json(error);
    }
    const isPasswordValid = await bcrypt.compare(password, userExist?.password);
    if (!isPasswordValid) {
        error = new HTTPError("Invalid Email or password", statusCodes.BAD_REQUEST);
        return res.status(statusCodes.BAD_REQUEST).json(error);
    }
    const token = jwt.sign({ _id: userExist?._id, email: userExist?.email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    response = new HTTPResponse("User logged in successfully", {
        user: {
            _id: userExist?._id,
            email: userExist?.email,
        },
        token
    });
    return res.status(statusCodes.OK).json(response);
}

module.exports = {
    signUp,
    login
};
