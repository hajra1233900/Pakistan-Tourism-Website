const express = require("express");
const router = express.Router();

const { createContact } = require("../controllers/contactController");

// CREATE: Submit contact form
router.post("/", createContact);

module.exports = router;