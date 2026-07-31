const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");


router.get("/",(req,res)=>{
    res.json({
        success:true,
        message:"Auth Route Working Successfully ✅"
    });
});


router.post("/signup", authController.signup);


router.post("/login", authController.login);

router.post("/check-email", authController.checkEmail);

router.post("/send-otp", authController.sendOtp);

router.post("/verify-otp", authController.verifyOtp);

router.post("/send-whatsapp-otp", authController.sendWhatsappOtp);


module.exports = router;