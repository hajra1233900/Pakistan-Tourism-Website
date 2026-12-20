const express = require("express");
const router = express.Router();

const {
    getAllTours,
    getPublicTours,
    getAddForm,
    createTour,
    getEditForm,
    updateTour,
    deleteTour
} = require("../controllers/tourController");

// PUBLIC: Display tours on visitor website
router.get("/public", getPublicTours);

// READ
router.get("/", getAllTours);

// CREATE
router.get("/new", getAddForm);
router.post("/", createTour);

// UPDATE
router.get("/edit/:id", getEditForm);
router.post("/edit/:id", updateTour);

// DELETE
router.post("/delete/:id", deleteTour);

module.exports = router;
