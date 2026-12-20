const Destination = require("../models/Destination");
// READ: Display all destinations
const getAllDestinations = async (req, res) => {
    try {
        const destinations = await Destination.find();

        res.render("destinations/index", {
            destinations
        });
    } catch (error) {
        res.status(500).send("Error fetching destinations");
    }
};
// PUBLIC: Display destinations on the visitor website
const getPublicDestinations = async (req, res) => {
    try {
        const destinations = await Destination.find();

        res.render("public/destinations", {
            destinations
        });

    } catch (error) {
        res.status(500).send("Error loading public destinations");
    }
};

// CREATE: Display the add destination form
const getAddForm = (req, res) => {
    res.render("destinations/create");
};

// CREATE: Save a new destination
const createDestination = async (req, res) => {
    try {
        await Destination.create(req.body);

        res.redirect("/destinations");
    } catch (error) {
        res.status(500).send("Error creating destination");
    }
};

// UPDATE: Display the edit form
const getEditForm = async (req, res) => {
    try {
        const destination = await Destination.findById(req.params.id);

        if (!destination) {
            return res.status(404).send("Destination not found");
        }

        res.render("destinations/edit", { destination });
    } catch (error) {
        res.status(500).send("Error loading destination");
    }
};

// UPDATE: Save edited destination
const updateDestination = async (req, res) => {
    try {
        await Destination.findByIdAndUpdate(
            req.params.id,
            req.body,
            { runValidators: true }
        );

        res.redirect("/destinations");
    } catch (error) {
        res.status(500).send("Error updating destination");
    }
};

// DELETE: Remove a destination
const deleteDestination = async (req, res) => {
    try {
        await Destination.findByIdAndDelete(req.params.id);

        res.redirect("/destinations");
    } catch (error) {
        res.status(500).send("Error deleting destination");
    }
};

module.exports = {
    getAllDestinations,
    getPublicDestinations,
    getAddForm,
    createDestination,
    getEditForm,
    updateDestination,
    deleteDestination
};
