const Product = require(`${__dirname}/../models/productModel`);



exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            status: "success",
            result: products.length,
            data: {
                products
            }
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};


exports.getAProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        res.status(200).json({
            status: "success",
            data: {
                product
            }
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};


exports.createAProduct = async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);

        res.status(201).json({
            status: "success",
            data: {
                products: newProduct
            }
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};


exports.updateAProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(202).json({
            status: "success",
            data: {
                product
            }
        });
    } catch(err) {
        res.status(err.statusCode || 500).json({
            status: "fail",
            message: err.message
        });
    }
};


exports.deleteAProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);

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