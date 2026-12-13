const express = require("express");

const productCategoryController = require("../controllers/productCategoryController");

const router = express.Router();



router
    .route("/")
    .get(productCategoryController.getAllProductCategories)
    .post(productCategoryController.createProductCategory);

router
    .route("/:id")
    .get(productCategoryController.getCategory)
    .patch(productCategoryController.updateCategory)
    .delete(productCategoryController.deleteCategory);



module.exports = router;