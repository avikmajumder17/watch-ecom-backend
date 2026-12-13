const mongoose = require("mongoose");



const homePageSchema = new mongoose.Schema({
    banner: [String],
    brandsSections: {
        heading: {
            type: String,
            required: [true, "This section must have a heading"]
        },
        subHeading: {
            type: String,
            required: [true, "This section must have a subHeading"]
        },
        brandImage: {
            type: [String]
        }
    },
    adBannerImage: String,
    bestSeller: {
        heading: {
            type: String,
            required: [true, "This section must have a heading"]
        },
        subHeading: {
            type: String,
            required: [true, "This section must have a subHeading"]
        },
        bestSellerProduct: [Array]
    },
    productCollectionSection: {
        heading: {
            type: String,
            required: [true, "This section must have a heading"]
        },
        subHeading: {
            type: String,
            required: [true, "This section must have a subHeading"]
        },
        product: [Array]
    },
    blogSection: {
        heading: {
            type: String,
            required: [true, "This section must have a heading"]
        },
        subHeading: {
            type: String,
            required: [true, "This section must have a subHeading"]
        },
        blog: [Array]
    },
    benefits: [
        {
            icon: String,
            title: String
        }
    ]
});



const Home = mongoose.model("Home", homePageSchema);

module.exports = Home;