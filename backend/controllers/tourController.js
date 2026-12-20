
const Tour = require("../models/Tour");

// READ: Display all tours
const getAllTours = async (req, res) => {
    try {
        const tours = await Tour.find();

        res.render("tours/index", {
            tours
        });
    } catch (error) {
        res.status(500).send("Error fetching tours");
    }
};

// PUBLIC: Display tours on visitor website
const getPublicTours = async (req, res) => {
    try {
        const tours = await Tour.find();

        res.render("public/tours", {
            tours
        });

    } catch (error) {
        res.status(500).send("Error loading public tours");
    }
};

// CREATE: Display add tour form
const getAddForm = (req, res) => {
    res.render("tours/create");
};

// CREATE: Save a new tour
const createTour = async (req, res) => {
    try {
        await Tour.create(req.body);

        res.redirect("/tours");
    } catch (error) {
        res.status(500).send("Error creating tour");
    }
};

// UPDATE: Display edit form
const getEditForm = async (req, res) => {
    try {
        const tour = await Tour.findById(req.params.id);

        if (!tour) {
            return res.status(404).send("Tour not found");
        }

        res.render("tours/edit", { tour });
    } catch (error) {
        res.status(500).send("Error loading tour");
    }
};

// UPDATE: Save edited tour
const updateTour = async (req, res) => {
    try {
        await Tour.findByIdAndUpdate(
            req.params.id,
            req.body,
            { runValidators: true }
        );

        res.redirect("/tours");
    } catch (error) {
        res.status(500).send("Error updating tour");
    }
};

// DELETE: Remove a tour
const deleteTour = async (req, res) => {
    try {
        await Tour.findByIdAndDelete(req.params.id);

        res.redirect("/tours");
    } catch (error) {
        res.status(500).send("Error deleting tour");
    }
};

module.exports = {
    getAllTours,
    getPublicTours,
    getAddForm,
    createTour,
    getEditForm,
    updateTour,
    deleteTour
};
