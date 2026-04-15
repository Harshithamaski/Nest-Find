const express = require("express");
const { createBooking } = require("../controllers/bookingController");
const { optionalAuth } = require("../middleware/optionalAuth");

const router = express.Router();

router.post("/:propertyId", optionalAuth, createBooking);

module.exports = router;
