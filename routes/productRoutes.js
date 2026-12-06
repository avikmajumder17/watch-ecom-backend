const express = require("express");

const productController = require(`${__dirname}/../controllers/productController`);

const routes = express.Router();



routes
    .route("/")
    .get(productController.getAllProducts)
    .post(productController.createAProduct);

routes
    .route("/:id")
    .get(productController.getAProduct)
    .patch(productController.updateAProduct)
    .delete(productController.deleteAProduct);



module.exports = routes;