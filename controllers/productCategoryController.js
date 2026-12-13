const ProductCategory = require("../models/productCategoryModel");



exports.getAllProductCategories = async (req, res) => {
    try {
        const productCategories = await ProductCategory.find();

        res.status(200).json({
            status: "Success",
            data: {
                productCategories
            }
        });
    } catch (err) {   
        res.status(404).json({
            status: "Fail",
            message: err
        });
    }
};


exports.getCategory = async (req, res) => {
    try {
        const productCategory = await ProductCategory.findById(req.params.id);

        res.status(200).json({
            status: "Success",
            data: {
                productCategory
            }
        });
    } catch (err) {   
        res.status(404).json({
            status: "Fail",
            message: err
        });
    }
};


exports.createProductCategory = async (req, res) => {
    try {
        const newProductCategory = await ProductCategory.create(req.body);

        res.status(201).json({
            status: "Success",
            data: {
                productCategory: newProductCategory
            }
        });
    } catch (err) {   
        res.status(404).json({
            status: "Fail",
            message: err
        });
    }
};


exports.updateCategory = async (req, res) => {
    try {
        const productCategory = await ProductCategory.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            status: "Success",
            data: {
                productCategory
            }
        });
    } catch (err) {   
        res.status(404).json({
            status: "Fail",
            message: err
        });
    }
};


exports.deleteCategory = async (req, res) => {
    try {
        await ProductCategory.findByIdAndDelete(req.params.id);

        res.status(204).json({
            status: "Success",
            data: null
        });
    } catch (err) {   
        res.status(404).json({
            status: "Fail",
            message: err
        });
    }
};