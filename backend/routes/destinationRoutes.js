
const express = require("express");
const router = express.Router();

const {
    getAllDestinations,
    getPublicDestinations,
    getAddForm,
    createDestination,
    getEditForm,
    updateDestination,
    deleteDestination
} = require("../controllers/destinationController");

// PUBLIC: Display destinations on visitor website
router.get("/public", getPublicDestinations);

// READ: Display all destinations (admin)
router.get("/", getAllDestinations);

// CREATE
router.get("/new", getAddForm);
router.post("/", createDestination);

// UPDATE
router.get("/edit/:id", getEditForm);
router.post("/edit/:id", updateDestination);

// DELETE
router.post("/delete/:id", deleteDestination);

module.exports = router;
