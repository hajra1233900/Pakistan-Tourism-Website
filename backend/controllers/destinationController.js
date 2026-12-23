
const Destination = require("../models/Destination");

// READ: Get all destinations for admin
const getAllDestinations = async (req, res) => {
    try {
        const destinations = await Destination.find();

        res.status(200).json({
            success: true,
            destinations
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching destinations"
        });
    }
};

// PUBLIC: Get destinations for visitor website
const getPublicDestinations = async (req, res) => {
    try {
        const destinations = await Destination.find();

        res.status(200).json({
            success: true,
            destinations
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error loading public destinations"
        });
    }
};

// CREATE: Add destination with image
const createDestination = async (req, res) => {
    try {
        const destinationData = {
            ...req.body
        };

        if (req.file) {
            destinationData.image = "/uploads/" + req.file.filename;
        }

        const destination = await Destination.create(destinationData);

        res.status(201).json({
            success: true,
            message: "Destination created successfully",
            destination
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE: Edit destination with image
const updateDestination = async (req, res) => {
    try {
        const destinationData = {
            ...req.body
        };

        if (req.file) {
            destinationData.image = "/uploads/" + req.file.filename;
        }

        const destination = await Destination.findByIdAndUpdate(
            req.params.id,
            destinationData,
            { new: true, runValidators: true }
        );

        if (!destination) {
            return res.status(404).json({
                success: false,
                message: "Destination not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Destination updated successfully",
            destination
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE: Remove destination
const deleteDestination = async (req, res) => {
    try {
        const destination = await Destination.findByIdAndDelete(
            req.params.id
        );

        if (!destination) {
            return res.status(404).json({
                success: false,
                message: "Destination not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Destination deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting destination"
        });
    }
};

module.exports = {
    getAllDestinations,
    getPublicDestinations,
    createDestination,
    updateDestination,
    deleteDestination
};
