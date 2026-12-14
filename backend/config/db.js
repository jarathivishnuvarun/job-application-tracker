const mongoose = require("mongoose");

let connectionPromise = null;

const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI environment variable is missing");
    }

    // Reuse an existing database connection
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    try {
        // Prevent duplicate connection attempts
        if (!connectionPromise) {
            connectionPromise = mongoose.connect(
                process.env.MONGO_URI,
                {
                    serverSelectionTimeoutMS: 10000,
                    maxPoolSize: 10,
                }
            );
        }

        await connectionPromise;

        console.log("MongoDB Atlas connected successfully");

        return mongoose.connection;

    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        throw error;

    } finally {
        connectionPromise = null;
    }
};

module.exports = connectDB;