const yup = require('yup');
const statusCodes = require("http-status-codes")

const signupValidation = (req, res, next) => {
    const schema = yup.object({
        name: yup
            .string()
            .required("Name is required"),
        email: yup
            .string()
            .email("Please enter a valid email")
            .required("Email is required"),
        password: yup
            .string()
            .required("Password is required")
            .min(6, "Password must be at least 6 characters")
            .matches(
                /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9])\S+$/,
                "Password must contain at least one letter, one number, one special character, and no spaces"
            ),
        github: yup
            .string()
            .url("GitHub must be a valid URL")
            .notRequired(),
        preferenceProgramming: yup
            .array()
            .of(yup.string())
            .required("preferenceProgramming is required"),
        aboutMe: yup
            .string()
            .notRequired(),
    }).noUnknown(true, "[Name,email,password, github, preferenceProgramming,aboutMe ] are allowed only");

    try {
        schema.validateSync(req.body, { abortEarly: true, strict: true });
        next();
    } catch (error) {
        res.status(statusCodes.BAD_REQUEST).json({ error: error.errors });
    }
}

const loginValidation = (req, res, next) => {
    const schema = yup.object({
        email: yup
            .string()
            .email("Please enter a valid email")
            .required("Email is required"),
        password: yup
            .string()
            .required("Password is required")
            .min(6, "Password must be at least 6 characters"),
    }).noUnknown(true, "Only 'email' and 'password' are allowed in the request body");

    try {
        schema.validateSync(req.body, { abortEarly: true, strict: true });
        next();
    } catch (error) {
        res.status(statusCodes.BAD_REQUEST).json({ error: error.errors });
    }
};

const generateCodeValidation = (req, res, next) => {
    const schema = yup
        .object({
            message: yup.string().required("message is required"),
            isSave: yup.boolean().optional(),
            isShare: yup.boolean().optional(),
            language: yup.string().optional(),
        })
        .noUnknown(
            true,
            "Only 'message', 'isSave', 'isShare', and 'language' are allowed in the request body"
        );

    try {
        schema.validateSync(req.body, { abortEarly: true, strict: true });
        next();
    } catch (error) {
        res.status(statusCodes.BAD_REQUEST).json({ error: error.errors });
    }
};


const forgotPasswordValidation = (req, res, next) => {
    const schema = yup
        .object({
            email: yup
                .string()
                .email("Invalid email format")
                .required("Email is required"),
        })
        .noUnknown(true, "Only 'email' is allowed in the request body");

    try {
        schema.validateSync(req.body, { abortEarly: true, strict: true });
        next();
    } catch (error) {
        res.status(statusCodes.BAD_REQUEST).json({
            message: "Validation error",
            errors: error.errors,
        });
    }
};

const verifyOtpValidation = (req, res, next) => {
    const schema = yup
        .object({
            email: yup
                .string()
                .email("Invalid email format")
                .required("Email is required"),
            otp: yup
                .string()
                .required("otp is required")
        })
        .noUnknown(true, "Only 'email', 'otp' are allowed in the request body");

    try {
        schema.validateSync(req.body, { abortEarly: true, strict: true });
        next();
    } catch (error) {
        res.status(statusCodes.BAD_REQUEST).json({
            message: "Validation error",
            errors: error.errors,
        });
    }
};

const setPasswordValidation = (req, res, next) => {
    const schema = yup
        .object({
            email: yup
                .string()
                .email("Invalid email format")
                .required("Email is required"),
            newPassword: yup
                .string()
                .required("newPassword is required")
        })
        .noUnknown(true, "Only 'email', 'newPassword' are allowed in the request body");

    try {
        schema.validateSync(req.body, { abortEarly: true, strict: true });
        next();
    } catch (error) {
        res.status(statusCodes.BAD_REQUEST).json({
            message: "Validation error",
            errors: error.errors,
        });
    }
};



module.exports = {
    signupValidation,
    loginValidation,
    generateCodeValidation,
    forgotPasswordValidation,
    verifyOtpValidation,
    setPasswordValidation
}