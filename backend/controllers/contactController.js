const Contact = require("../models/Contact");

// CREATE: Save a new contact message
const createContact = async (req, res) => {
    try {
        await Contact.create(req.body);

        res.send(`
            <h2>Thank you for contacting us!</h2>
            <p>Your message has been submitted successfully.</p>
            <a href="/contact.html">Go Back</a>
        `);

    } catch (error) {
        res.status(400).send("Error submitting message: " + error.message);
    }
};

module.exports = {
    createContact
};