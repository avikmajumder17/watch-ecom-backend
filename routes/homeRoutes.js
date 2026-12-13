const express = require("express");

const homeController = require("../controllers/homeController");

const router = express.Router();



router
    .route("/")
    .get(homeController.getHomePage)
    .patch(homeController.createUpdateHomePage)
    .delete(homeController.deleteHomePage);



module.exports = router;