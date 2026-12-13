const About = require("../models/aboutModel");



exports.getAboutPage = async (req, res) => {
    try {
        const aboutPage = await About.findOne();

        res.status(200).json({
            status: "success",
            data: {
                aboutPage
            }
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};

exports.createUpdateAboutPage = async (req, res) => {
    try {
        const newAboutContent = await About.findOneAndUpdate({}, { $set: req.body }, {
            new: true,
            upsert: true,
            runValidators: true
        });

        res.status(202).json({
            status: "success",
            data: {
                aboutPage: newAboutContent
            }
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};

exports.deleteAboutPage = async (req, res) => {
    try {
        await About.findOneAndDelete();

        res.status(204).json({
            status: "success",
            data: null
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};