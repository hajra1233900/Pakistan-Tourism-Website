
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const destinationRoutes = require("./routes/destinationRoutes");
const tourRoutes = require("./routes/tourRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const contactRoutes = require("./routes/contactRoutes");
const path = require("path");

const app = express();
app.use(express.static(path.join(__dirname, "public")));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/destinations", destinationRoutes);
app.use("/tours", tourRoutes);
app.use("/bookings", bookingRoutes);
app.use("/contact", contactRoutes);

// EJS configuration
app.set("view engine", "ejs");
app.set("views", "./views");

// Test route
app.get("/", (req, res) => {
    res.send("Pakistan Tourism Backend is running!");
});

// Start server after database connection
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
