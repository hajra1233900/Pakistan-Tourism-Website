
const Booking = require("../models/Booking");
const Tour = require("../models/Tour");

// READ: Display all bookings (Admin)
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find();

        res.render("bookings/index", { bookings });

    } catch (error) {
        res.status(500).send("Error fetching bookings");
    }
};

// CREATE: Display booking form (Admin)
const getBookingForm = (req, res) => {
    res.render("bookings/create");
};

// CREATE: Save a new booking (Admin)
const createBooking = async (req, res) => {
    try {
        await Booking.create(req.body);

        res.redirect("/bookings");

    } catch (error) {
        res.status(400).send("Error creating booking: " + error.message);
    }
};

// UPDATE: Display edit form
const getEditBookingForm = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).send("Booking not found");
        }

        res.render("bookings/edit", { booking });

    } catch (error) {
        res.status(500).send("Error fetching booking");
    }
};

// UPDATE: Save edited booking
const updateBooking = async (req, res) => {
    try {
        await Booking.findByIdAndUpdate(
            req.params.id,
            req.body,
            { runValidators: true }
        );

        res.redirect("/bookings");

    } catch (error) {
        res.status(400).send("Error updating booking");
    }
};

// DELETE: Remove a booking
const deleteBooking = async (req, res) => {
    try {
        await Booking.findByIdAndDelete(req.params.id);

        res.redirect("/bookings");

    } catch (error) {
        res.status(500).send("Error deleting booking");
    }
};

// PUBLIC: Display booking form for selected tour
const getPublicBookingForm = async (req, res) => {
    try {
        const tour = await Tour.findById(req.params.tourId);

        if (!tour) {
            return res.status(404).send("Tour not found");
        }

        res.render("public/booking", { tour });

    } catch (error) {
        res.status(500).send("Error loading booking form");
    }
};

// PUBLIC: Save visitor booking
const createPublicBooking = async (req, res) => {
    try {
        const tour = await Tour.findById(req.params.tourId);

        if (!tour) {
            return res.status(404).send("Tour not found");
        }

        const booking = await Booking.create({
            customerName: req.body.customerName,
            email: req.body.email,
            phone: req.body.phone,
            tourName: tour.name,
            travelDate: req.body.travelDate,
            numberOfPeople: req.body.numberOfPeople,
            message: req.body.message
        });

        res.render("public/booking-success", { booking });

    } catch (error) {
        res.status(400).send("Error submitting booking: " + error.message);
    }
};

// EXPORT ALL FUNCTIONS
module.exports = {
    getAllBookings,
    getBookingForm,
    createBooking,
    getEditBookingForm,
    updateBooking,
    deleteBooking,
    getPublicBookingForm,
    createPublicBooking
};
