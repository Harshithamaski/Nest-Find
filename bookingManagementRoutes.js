const express = require("express");
const { deleteBooking, getOwnerBookings, updateBookingStatus } = require("../controllers/bookingController");

const router = express.Router();

router.get("/owner/bookings", getOwnerBookings);
router.put("/booking/:id/status", updateBookingStatus);
router.delete("/booking/:id", deleteBooking);

module.exports = router;

