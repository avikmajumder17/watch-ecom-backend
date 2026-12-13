const mongoose = require("mongoose");



const aboutPageSchema = new mongoose.Schema({
    banner: String,
    welcomeSection: {
        heading: String,
        description: String
    },
    whyChooseUs: {
        heading: {
            type: String,
            required: [true, "This must have a heading"]
        },
        benefits: [
            {
                title: String,
                detail: String
            }
        ]
    },
    ourTeam: {
        heading: {
            type: String,
            required: [true, "This must have a heading"]
        },
        subHeading: {
            type: String,
            required: [true, "This must have a subHeading"]
        },
        teamMembers: [
            {
                image: String,
                name: String,
                profession: String
            }
        ]
    },
    testimonials: [
        {
            review: String,
            image: String,
            name: String,
            profession: String
        }
    ],
    benefits: [
        {
            icon: String,
            title: String
        }
    ]
});



const About = mongoose.model("About", aboutPageSchema);

module.exports = About;