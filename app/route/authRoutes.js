const express = require("express");
const authController = require("../controller/authController");


const router = express.Router();

router.post("/register", authController.registerUser);
router.post("/verify", authController.verify);
router.post("/login", authController.loginUser);
router.post("/reset-password-link", authController.resetPasswordLink);
router.post("/reset-password/:id/:token", authController.resetPassword);



module.exports = router;
