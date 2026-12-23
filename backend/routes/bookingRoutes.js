
const express = require("express");
const router = express.Router();

const {
    getAllBookings,
    createBooking,
    updateBooking,
    deleteBooking,
    getPublicBookingForm,
    createPublicBooking
} = require("../controllers/bookingController");

// PUBLIC BOOKING ROUTES
router.get("/book/:tourId", getPublicBookingForm);
router.post("/book/:tourId", createPublicBooking);

// ADMIN BOOKING API ROUTES
router.get("/", getAllBookings);
router.post("/", createBooking);
router.put("/:id", updateBooking);
router.delete("/:id", deleteBooking);

module.exports = router;
