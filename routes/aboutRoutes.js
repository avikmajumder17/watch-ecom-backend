const express = require("express");

const aboutController = require("../controllers/aboutController");

const router = express.Router();



router
    .route("/")
    .get(aboutController.getAboutPage)
    .patch(aboutController.createUpdateAboutPage)
    .delete(aboutController.deleteAboutPage);



module.exports = router;