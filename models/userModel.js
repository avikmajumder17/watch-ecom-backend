const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");



const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, "A user must have a first name"]
    },
    lastName: {
        type: String,
        required: [true, "A user must have a last name"]
    },
    email: {
        type: String,
        required: [true, "A user must have an email"],
        unique: true,
        lowercase: true,
        validate: [validator.isEmail, "Please provide a valid email"]
    },
    password: {
        type: String,
        unique: true,
        minLength: 8,
        select: true
    },
    passwordConfirm: {
        type: String,
        required: [true, "A user must have a password confirm"],
        validate: {
            validator: function (el) {
                return el === this.password
            },
            message: "Type the same password here"
        }
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
        select: false
    },
    active: {
        type: Boolean,
        default: true,
        select: false
    },
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date
});

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 12);

    this.passwordConfirm = undefined;
});

//instance mothod

userSchema.methods.correctedPassword = async function (candidatePassword, userPassword) {
    return await bcrypt.compare(candidatePassword, userPassword);
};

userSchema.methods.changedPasswordAfter = function(JWTTimestamp) {
    if (this.passwordChangedAt) {
        const changedTimestamp = parseInt(this.passwordChangedAt / 1000, 10);

        return JWTTimestamp < changedTimestamp;
    }

    return false;
};

userSchema.methods.createPasswordResetToken = function() {
    const resetToken = crypto.randomBytes(32).toString("hex");

    this.passwordResetToken = crypto.createHash("sha256").update(resetToken).digest("hex");
    this.passwordResetExpires = Date.now() + 10 * 60 * 1000;

    return resetToken;
};


const User = mongoose.model("User", userSchema);

module.exports = User;