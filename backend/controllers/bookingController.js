
const Booking = require("../models/Booking");
const Tour = require("../models/Tour");

// READ: Get all bookings for admin
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find();

        res.status(200).json({
            success: true,
            bookings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching bookings"
        });
    }
};

// CREATE: Save a new booking (Admin)
const createBooking = async (req, res) => {
    try {
        const booking = await Booking.create(req.body);

        res.status(201).json({
            success: true,
            message: "Booking created successfully",
            booking
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE: Save edited booking
const updateBooking = async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Booking updated successfully",
            booking
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE: Remove a booking
const deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findByIdAndDelete(req.params.id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Booking deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting booking"
        });
    }
};

// PUBLIC: Get booking details for selected tour
const getPublicBookingForm = async (req, res) => {
    try {
        const tour = await Tour.findById(req.params.tourId);

        if (!tour) {
            return res.status(404).json({
                success: false,
                message: "Tour not found"
            });
        }

        res.status(200).json({
            success: true,
            tour
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error loading booking details"
        });
    }
};

// PUBLIC: Save visitor booking
const createPublicBooking = async (req, res) => {
    try {
        const tour = await Tour.findById(req.params.tourId);

        if (!tour) {
            return res.status(404).json({
                success: false,
                message: "Tour not found"
            });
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

        res.status(201).json({
            success: true,
            message: "Your booking has been submitted successfully!",
            booking
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllBookings,
    createBooking,
    updateBooking,
    deleteBooking,
    getPublicBookingForm,
    createPublicBooking
};
