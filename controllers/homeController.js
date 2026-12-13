const Home = require("../models/homeModel");



exports.getHomePage = async (req, res) => {
    try {
        const homePage = await Home.findOne();

        res.status(200).json({
            status: "success",
            data: {
                homePage
            }
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};

exports.createUpdateHomePage = async (req, res) => {
    try {
        const newHomeContent = await Home.findOneAndUpdate({}, { $set: req.body }, {
            new: true,
            upsert: true,
            runValidators: true
        });

        res.status(202).json({
            status: "success",
            data: {
                homePage: newHomeContent
            }
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};

exports.deleteHomePage = async (req, res) => {
    try {
        await Home.findOneAndDelete();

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