const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/email");
const crypto = require("crypto");



const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN 
    });
};

exports.signUp = async (req, res, next) => {
    try {
        const newUser = await User.create({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            password: req.body.password,
            passwordConfirm: req.body.passwordConfirm,
        });

        const token = signToken(newUser._id);

        res.status(201).json({
            status: "success",
            token,
            data: {
                user: newUser
            }
        });
    } catch (err) {
        res.status(404).json({
            status: "fail",
            message: err.message
        });
    }
};

exports.logIn = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            const err = new Error ("Please provide email and password!");
            err.statusError = 400;

            return next(err);
        }

        const user = await User.findOne({ email }).select("+password");

        if (!user || !(await user.correctedPassword(password, user.password))) {
            const err = new Error ("Incorrect email or password!");
            err.statusError = 401;

            return next(err);
        }

        const token = signToken(user._id);

        res.status(200).json({
            status: "success",
            token            
        });
    } catch (err) {
        res.status(404).json({
            status: "fail",
            message: err.message
        });
    }
};

exports.adminLogIn = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            const err = new Error("Invalid Email or Password!");
            err.statusCode = 401;

            return next(err);
        }

        const adminUserProfile = await User.findOne({ email }).select("+password +role");

        if (!adminUserProfile) {
            const err = new Error("User does not exist!");
            err.statusCode = 401;

            return next(err);
        }

        if (!(await adminUserProfile.correctedPassword(password, adminUserProfile.password))) {
            const err = new Error("Incorrect password!");
            err.statusCode = 401;

            return next(err);
        }        

        if (adminUserProfile.role !== "admin") {
            const err = new Error("You are not authorized to login!");
            err.statusCode = 401;

            return next(err);
        }

        const token = signToken(adminUserProfile._id);

        adminUserProfile.password = undefined;

        res.status(200).json({
            status: "success",
            token,
            data: {
                adminUserProfile
            }
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};

exports.protect = async (req, res, next) => {
    try {
        let token;

        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            const err = new Error("You are not logged in! Please log in first to get access");
            err.statusCode = 401;

            return next(err);
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const freshUser = await User.findById(decoded.id).select("+role");

        if (!freshUser) {
            const err = new Error("The user belonging to this token does no longer exists");
            err.statusCode = 401;

            return next(err);
        }

        if (freshUser.changedPasswordAfter(decoded.iat)) {
            const err = new Error("The password is recently changed! Please log in again");
            err.statusCode = 401;

            return next(err);
        }

        req.user = freshUser;

        next();
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};

exports.restricsTo = (role) => {
    return (req, res, next) => {
        if (req.user.role !== role) {
            const err = new Error("You are not authorized to access.");
            err.statusCode = 403;

            return next(err);
        }

        next();
    };
};

exports.forgotPassword = async (req, res, next) => {
    try {
        const user = await User.findOne({ email: req.body.email });

        if (!user) {
            const err = new Error("Could not find the user with that email!");
            err.statusCode = 401;

            return next(err);
        }

        const resetToken = user.createPasswordResetToken();

        await user.save({ validateBeforeSave: false });

        const resetUrl = `${req.protocol}://${req.get("host")}/reset-password/${resetToken}`;

        const message = `Forgot password? To reset your password click on the link below-\n${resetUrl}`;

        try {
            await sendEmail({
                email: user.email,
                subject: "Your password reset token (valid for 10 min)",
                message
            });

            res.status(200).json({
                status: "success",
                message: "The password reset link is sent to the email provided"
            });
        } catch(err) {
            user.passwordResetToken = undefined;
            user.passwordResetExpires = undefined;
            await user.save({ runValidators: false });

            return next(err);
        }
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};

exports.resetPassword = async (req, res, next) => {
    try {
        const hashedToken = crypto.createHash("sha256").update(req.params.token).digest("hex");
        
        const user = await User.findOne({
            passwordResetToken: hashedToken,
            passwordResetExpires: { $gt: Date.now() }
        });

        if (!user) {
            const err = new Error("Token is invalid or has expired");
            err.statusCode = 401;

            return next(err);
        }
        
        user.password = req.body.password;
        user.passwordConfirm = req.body.passwordConfirm;
        user.passwordResetToken = undefined;
        user.passwordResetExpires = undefined;
        
        await user.save();

        const token = signToken(user._id);

        res.status(200).json({
            status: "success",
            token,
            data: {
                user
            }
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};

exports.updatePassword = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("+password");

        if (!(await user.correctedPassword(req.body.currentPassword, user.password))) {
            const err = new Error("Your current password is wrong!");
            err.statusCode = 401;

            return next(err);
        }

        user.password = req.body.password;
        user.passwordConfirm = req.body.passwordConfirm;
        
        await user.save();

        const token = signToken(user._id);

        res.status(200).json({
            status: "success",
            token,
            data: {
                user
            }
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};