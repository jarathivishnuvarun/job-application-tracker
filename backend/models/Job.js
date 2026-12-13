const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true,
        },
        position: {
            type: String,
            required: [true, "Position title is required"],
            trim: true,
        },
        location: {
            type: String,
            trim: true,
            default: "",
        },
        status: {
            type: String,
            enum: {
                values: ["Applied", "Assignment", "Interview", "Offer", "Rejected"],
                message: "Status must be one of: Applied, Assignment, Interview, Offer, Rejected",
            },
            default: "Applied",
        },
        appliedDate: {
            type: Date,
            default: Date.now,
        },
        jobLink: {
        type: String,
        trim: true,
        default: "",
        validate: {
        validator: function (value) {
            if (!value) return true;

                 try {
            const url = new URL(value);

                return (
                url.protocol === "http:" ||
                url.protocol === "https:"
                 );
      } catch {
        return false;
      }
    },
    message: "Job link must be a valid HTTP or HTTPS URL",
  },
},
        notes: {
            type: String,
            trim: true,
            default: "",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
