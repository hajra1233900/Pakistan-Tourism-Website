
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        customerName: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true
        },

        phone: {
            type: String,
            required: true
        },

        tourName: {
            type: String,
            required: true
        },

        travelDate: {
            type: Date,
            required: true
        },

        numberOfPeople: {
            type: Number,
            required: true,
            min: 1
        },

        message: {
            type: String
        },

        status: {
            type: String,
            enum: ["Pending", "Confirmed", "Cancelled"],
            default: "Pending"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
