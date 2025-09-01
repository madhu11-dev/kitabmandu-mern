const router = require("express").Router();
const userController = require("../Controller/userControllers");
const { adminGuard } = require("../Middleware/authGuard");

// Creating user registration route
router.post("/register", userController.createUser);

router.post("/login", userController.loginUser);
router.get("/all-users", adminGuard, userController.allUsers);

//forgotpassword routes
router.post("/forgot_password", userController.forgotPassword);

//verify otp and set password
router.post("/verify_otp", userController.verifyOtpAndSetPassword);

//Exporting the routes
module.exports = router;
