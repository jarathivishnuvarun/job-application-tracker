
import { useState } from "react";

const STATUS_OPTIONS = [
  "Applied",
  "Assignment",
  "Interview",
  "Offer",
  "Rejected",
];

// Convert a date into YYYY-MM-DD using IST
const getISTDate = (date = new Date()) => {
  const value = new Date(date);

  if (Number.isNaN(value.getTime())) {
    return "";
  }

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(value);

  const getPart = (type) =>
    parts.find((part) => part.type === type).value;

  return `${getPart("year")}-${getPart("month")}-${getPart("day")}`;
};

const JobForm = ({
  initialJob = null,
  onSubmit,
  onCancel,
  isSubmitting = false,
}) => {
  const [fields, setFields] = useState(() => ({
    company: initialJob?.company ?? "",
    position: initialJob?.position ?? "",
    location: initialJob?.location ?? "",
    status: initialJob?.status ?? "Applied",
    appliedDate: initialJob?.appliedDate
      ? getISTDate(initialJob.appliedDate)
      : getISTDate(),
    jobLink: initialJob?.jobLink ?? "",
    notes: initialJob?.notes ?? "",
  }));

  const [errors, setErrors] = useState({});

  // Update input values
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFields((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validate form fields
  const validate = () => {
    const newErrors = {};

    if (!fields.company.trim()) {
      newErrors.company = "Company name is required.";
    }

    if (!fields.position.trim()) {
      newErrors.position = "Job position is required.";
    }

    if (!STATUS_OPTIONS.includes(fields.status)) {
      newErrors.status = "Please select a valid status.";
    }

    const date = new Date(fields.appliedDate);

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(fields.appliedDate) ||
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== fields.appliedDate
    ) {
      newErrors.appliedDate = "Please select a valid date.";
    }

    if (fields.jobLink.trim()) {
      try {
        const url = new URL(fields.jobLink.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
          newErrors.jobLink =
            "Please enter a valid HTTP or HTTPS URL.";
        }
      } catch {
        newErrors.jobLink = "Please enter a valid URL.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit valid data to the parent component
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting || !validate()) {
      return;
    }

    const cleanData = {
      company: fields.company.trim(),
      position: fields.position.trim(),
      location: fields.location.trim(),
      status: fields.status,
      appliedDate: fields.appliedDate,
      jobLink: fields.jobLink.trim(),
      notes: fields.notes.trim(),
    };

    await onSubmit(cleanData);
  };

  return (
    <div className="job-form-wrapper">
      <h2 className="form-title">
        {initialJob ? "Edit Job Application" : "Add Job Application"}
      </h2>

      <p className="form-subtitle">
        Enter your job application details.
      </p>

      <form
        className="job-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <fieldset disabled={isSubmitting} className="form-fieldset">
          <div className="form-grid">

            {/* Company */}
            <div className="form-field">
              <label htmlFor="company">
                Company Name *
              </label>

              <input
                id="company"
                name="company"
                type="text"
                placeholder="e.g. Frigga Cloud"
                value={fields.company}
                onChange={handleChange}
                required
              />

              {errors.company && (
                <span className="field-error" role="alert">
                  {errors.company}
                </span>
              )}
            </div>

            {/* Position */}
            <div className="form-field">
              <label htmlFor="position">
                Job Position *
              </label>

              <input
                id="position"
                name="position"
                type="text"
                placeholder="e.g. Software Developer"
                value={fields.position}
                onChange={handleChange}
                required
              />

              {errors.position && (
                <span className="field-error" role="alert">
                  {errors.position}
                </span>
              )}
            </div>

            {/* Location */}
            <div className="form-field">
              <label htmlFor="location">Location</label>

              <input
                id="location"
                name="location"
                type="text"
                placeholder="e.g. Hyderabad"
                value={fields.location}
                onChange={handleChange}
              />
            </div>

            {/* Status */}
            <div className="form-field">
              <label htmlFor="status">Application Status</label>

              <select
                id="status"
                name="status"
                value={fields.status}
                onChange={handleChange}
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              {errors.status && (
                <span className="field-error" role="alert">
                  {errors.status}
                </span>
              )}
            </div>

            {/* Applied Date */}
            <div className="form-field">
              <label htmlFor="appliedDate">Applied Date *</label>

              <input
                id="appliedDate"
                name="appliedDate"
                type="date"
                value={fields.appliedDate}
                onChange={handleChange}
                required
              />

              {errors.appliedDate && (
                <span className="field-error" role="alert">
                  {errors.appliedDate}
                </span>
              )}
            </div>

            {/* Job Link */}
            <div className="form-field">
              <label htmlFor="jobLink">Job Application Link</label>

              <input
                id="jobLink"
                name="jobLink"
                type="url"
                placeholder="https://company.com/careers"
                value={fields.jobLink}
                onChange={handleChange}
              />

              {errors.jobLink && (
                <span className="field-error" role="alert">
                  {errors.jobLink}
                </span>
              )}
            </div>

            {/* Notes */}
            <div className="form-field full-width">
              <label htmlFor="notes">Notes</label>

              <textarea
                id="notes"
                name="notes"
                rows={4}
                placeholder="Interview details, deadlines or other notes..."
                value={fields.notes}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Saving..."
                : initialJob
                  ? "Update Application"
                  : "Save Application"}
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  );
};

export default JobForm;
