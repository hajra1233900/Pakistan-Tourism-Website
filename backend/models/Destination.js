
const mongoose = require("mongoose");

const destinationSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        location: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        image: {
            type: String
        },

        bestTime: {
            type: String
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Destination", destinationSchema);