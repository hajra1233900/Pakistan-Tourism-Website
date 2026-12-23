
const express = require("express");
const router = express.Router();

const {
    getAllTours,
    getPublicTours,
    createTour,
    updateTour,
    deleteTour
} = require("../controllers/tourController");

// PUBLIC: Get tours for visitor website
router.get("/public", getPublicTours);

// READ: Get all tours for admin
router.get("/", getAllTours);

// CREATE: Add a new tour
router.post("/", createTour);

// UPDATE: Edit an existing tour
router.put("/:id", updateTour);

// DELETE: Remove a tour
router.delete("/:id", deleteTour);

module.exports = router;
