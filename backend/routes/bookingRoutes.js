
const express = require("express");
const router = express.Router();

const {
    getAllBookings,
    getBookingForm,
    createBooking,
    getEditBookingForm,
    updateBooking,
    deleteBooking,
    getPublicBookingForm,
    createPublicBooking
} = require("../controllers/bookingController");

// PUBLIC BOOKING ROUTES
router.get("/book/:tourId", getPublicBookingForm);
router.post("/book/:tourId", createPublicBooking);

// ADMIN BOOKING CRUD ROUTES
// READ
router.get("/", getAllBookings);

// CREATE
router.get("/new", getBookingForm);
router.post("/", createBooking);

// UPDATE
router.get("/edit/:id", getEditBookingForm);
router.post("/edit/:id", updateBooking);

// DELETE
router.post("/delete/:id", deleteBooking);

module.exports = router;

