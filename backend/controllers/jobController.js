const mongoose = require("mongoose");
const Job = require("../models/Job");

const createJob = async (req, res) => {
    try {
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body) || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Request body is required",
            });
        }

        const { company, position, location, status, appliedDate, jobLink, notes } = req.body;

        const job = new Job({
            company,
            position,
            location,
            status,
            appliedDate,
            jobLink,
            notes,
        });

        const savedJob = await job.save();

        res.status(201).json({
            success: true,
            message: "Job created successfully",
            data: savedJob,
        });
    } catch (error) {
        console.error(error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Validation error",
                errors: Object.values(error.errors).map((err) => err.message),
            });
        }

        res.status(500).json({
            success: false,
            message: "Server error while creating job",
        });
    }
};

const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Jobs retrieved successfully",
            data: jobs,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error while retrieving jobs",
        });
    }
};

const getJobById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID",
            });
        }

        const job = await Job.findById(id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Job retrieved successfully",
            data: job,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error while retrieving job",
        });
    }
};

const updateJob = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID",
            });
        }

        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body) || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Request body is required",
            });
        }

        const allowedFields = ["company", "position", "location", "status", "appliedDate", "jobLink", "notes"];
        const updates = {};

        allowedFields.forEach((field) => {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        });

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No allowed fields provided for update",
            });
        }

        const updatedJob = await Job.findByIdAndUpdate(id, updates, {
            returnDocument: "after",
            runValidators: true,
        });

        if (!updatedJob) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Job updated successfully",
            data: updatedJob,
        });
    } catch (error) {
        console.error(error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Validation error",
                errors: Object.values(error.errors).map((err) => err.message),
            });
        }

        if (error.name === "CastError") {
    return res.status(400).json({
        success: false,
        message: `Invalid value for ${error.path}`,
    });
}

        res.status(500).json({
            success: false,
            message: "Server error while updating job",
        });
    }
};

const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID",
            });
        }

        const deletedJob = await Job.findByIdAndDelete(id);

        if (!deletedJob) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Job deleted successfully",
            data: deletedJob,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error while deleting job",
        });
    }
};

module.exports = { createJob, getJobs, getJobById, updateJob, deleteJob };
