const express = require("express");
const userController = require(`${__dirname}/../controllers/userController.js`);
const authController = require(`${__dirname}/../controllers/authController.js`);

const router = express.Router();



router.post("/signup", authController.signUp);
router.post("/login", authController.logIn);
router.post("/admin-login", authController.adminLogIn);

router.post("/forgot-password", authController.forgotPassword);
router.patch("/reset-password/:token", authController.resetPassword);

router.post("/update-password", authController.protect, authController.updatePassword);

router
    .route("/")
    .get(userController.getAllUsers)
    .post(userController.postUser);

router
    .route("/:id")
    .get(userController.getUser)
    .patch(userController.updateUser)
    .delete(userController.deleteUser);



module.exports = router;