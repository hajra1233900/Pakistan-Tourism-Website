
const express = require("express");
const router = express.Router();

const {
    getAllDestinations,
    getPublicDestinations,
    createDestination,
    updateDestination,
    deleteDestination
} = require("../controllers/destinationController");

const upload = require("../middleware/upload");

// PUBLIC: Get all destinations
router.get("/public", getPublicDestinations);

// READ: Get all destinations for admin
router.get("/", getAllDestinations);

// CREATE: Add destination with image
router.post("/", upload.single("image"), createDestination);

// UPDATE: Edit destination with image
router.put("/:id", upload.single("image"), updateDestination);

// DELETE: Remove destination
router.delete("/:id", deleteDestination);

module.exports = router;
