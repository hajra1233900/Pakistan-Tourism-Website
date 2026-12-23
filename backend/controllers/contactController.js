

const Contact = require("../models/Contact");

// CREATE: Save a new contact message
const createContact = async (req, res) => {
    try {
        const contact = await Contact.create(req.body);

        res.status(201).json({
            success: true,
            message: "Your message has been submitted successfully!",
            contact
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// READ: Get all contact messages for admin
const getAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            contacts
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching contact messages."
        });
    }
};

// DELETE: Remove a contact message
const deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact message not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Contact message deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting contact message."
        });
    }
};

module.exports = {
    createContact,
    getAllContacts,
    deleteContact
};
