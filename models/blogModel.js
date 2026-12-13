const mongoose = require("mongoose");
const slugify = require("slugify");



const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "A blog must have a title"],
        unique: true
    },
    slug: {
        type: String,
        unique: true
    },
    img: String,
    category: {
        type: String,
        required: [true, "A blog must have a category"]
    },
    date: {
        type: Date,
        default: new Date()
    },
    description: {
        type: String,
        required: [true, "A blog must have a description"],
        trim: true
    }
});


blogSchema.pre("save", function() {
    if (!this.isModified("title")) return;

    this.slug = slugify(this.title, {
        lower: true,
        strict: true,
        trim: true
    })
});


const Blog = mongoose.model("Blog", blogSchema);

module.exports = Blog;