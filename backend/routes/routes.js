const express = require("express");

const router = express.Router();

const { auth } = require("../middlewares/middleware");

const { login, signup, logout, onboarding } = require("../controllers/Auth");
const { profile, updateProfile } = require("../controllers/Profile");

router.post("/login", login);
router.post("/signup", signup);
router.post("/logout", logout);

router.patch("/onboarding", auth, onboarding);

router.get("/profile", auth, profile);
router.patch("/profile", auth, updateProfile);
module.exports = router;
