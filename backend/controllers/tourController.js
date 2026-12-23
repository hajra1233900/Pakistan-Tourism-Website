
const Tour = require("../models/Tour");

// READ: Get all tours for admin
const getAllTours = async (req, res) => {
    try {
        const tours = await Tour.find();

        res.status(200).json({
            success: true,
            tours
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching tours"
        });
    }
};

// PUBLIC: Get tours for visitor website
const getPublicTours = async (req, res) => {
    try {
        const tours = await Tour.find();

        res.status(200).json({
            success: true,
            tours
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error loading public tours"
        });
    }
};

// CREATE: Save a new tour
const createTour = async (req, res) => {
    try {
        const tour = await Tour.create(req.body);

        res.status(201).json({
            success: true,
            message: "Tour created successfully",
            tour
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE: Save edited tour
const updateTour = async (req, res) => {
    try {
        const tour = await Tour.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!tour) {
            return res.status(404).json({
                success: false,
                message: "Tour not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Tour updated successfully",
            tour
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE: Remove a tour
const deleteTour = async (req, res) => {
    try {
        const tour = await Tour.findByIdAndDelete(req.params.id);

        if (!tour) {
            return res.status(404).json({
                success: false,
                message: "Tour not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Tour deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting tour"
        });
    }
};

module.exports = {
    getAllTours,
    getPublicTours,
    createTour,
    updateTour,
    deleteTour
};
