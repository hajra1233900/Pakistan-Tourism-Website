
const express = require("express");
const router = express.Router();

const {
    createContact,
    getAllContacts,
    deleteContact
} = require("../controllers/contactController");

// PUBLIC: Submit contact message
router.post("/", createContact);

// ADMIN: Get all contact messages
router.get("/", getAllContacts);

// ADMIN: Delete contact message
router.delete("/:id", deleteContact);

module.exports = router;
