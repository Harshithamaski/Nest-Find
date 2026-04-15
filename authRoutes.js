const express = require("express");
const { googleDemoLogin, login, me } = require("../controllers/authController");
const { optionalAuth } = require("../middleware/optionalAuth");

const router = express.Router();

router.post("/login", login);
router.post("/google-demo", googleDemoLogin);
router.get("/me", optionalAuth, me);

module.exports = router;

