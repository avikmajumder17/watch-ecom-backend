const mongoose = require("mongoose");



const productCategorySchema = new mongoose.Schema({
    category: {
        type: String,
        unique: true,
        required: [true, "A blog category must have a category"],
        trim: true,
        lowercase: true
    },
    createdAt: {
        type: Date,
        default: new Date(),
        select: false
    }
});



const ProductCategory = mongoose.model("ProductCategory", productCategorySchema);

module.exports = ProductCategory;