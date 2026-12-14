const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const jobRoutes = require("./routes/jobRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
    res.send("Job Tracker Backend is Running");
});

// Database connection middleware
app.use("/api/jobs", async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("Database connection error:", error.message);

        res.status(503).json({
            success: false,
            message: "Database connection failed",
        });
    }
});

// Job API routes
app.use("/api/jobs", jobRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

// Global error handling
app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(err.status || 500).json({
        success: false,
        message: err.status === 400
            ? "Invalid request"
            : "Internal server error",
    });
});

const PORT = process.env.PORT || 5000;

// Start server only in local environment
if (!process.env.VERCEL) {
    const startServer = async () => {
        try {
            await connectDB();

            app.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
            });
        } catch (error) {
            console.error("Server startup failed:", error.message);
            process.exitCode = 1;
        }
    };

    startServer();
}

// Export Express app for Vercel
module.exports = app;