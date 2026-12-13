
import {
  BriefcaseBusiness,
  MapPin,
  Send,
  ClipboardList,
  CalendarDays,
  Trophy,
  XCircle,
  ExternalLink,
  Clock,
  Pencil,
  Trash2,
} from "lucide-react";

import {
  formatDate,
  formatDateTime,
} from "../utils/dateUtils";

const JobCard = ({ job, onEdit, onDelete }) => {
  const {
    company = "",
    position = "",
    location = "",
    status = "Applied",
    appliedDate = "",
    jobLink = "",
    notes = "",
    createdAt = "",
    updatedAt = "",
  } = job;

  const statusIconMap = {
    Applied: <Send size={14} />,
    Assignment: <ClipboardList size={14} />,
    Interview: <CalendarDays size={14} />,
    Offer: <Trophy size={14} />,
    Rejected: <XCircle size={14} />,
  };

  const statusClassMap = {
    Applied: "status-badge applied",
    Assignment: "status-badge assignment",
    Interview: "status-badge interview",
    Offer: "status-badge offer",
    Rejected: "status-badge rejected",
  };

  // Validate external job application links
  const isValidUrl = (url) => {
    try {
      const parsedUrl = new URL(url);

      return ["http:", "https:"].includes(
        parsedUrl.protocol
      );
    } catch {
      return false;
    }
  };

  return (
    <article
      className="job-card"
      aria-label={`Job application at ${company || "Unknown Company"}`}
    >
      <header className="job-card-header">
        <div className="job-header-content">

          <div className="company-row">
            <BriefcaseBusiness size={20} />

            <h3 className="job-company">
              {company || "Unknown Company"}
            </h3>
          </div>

          <span
            className={
              statusClassMap[status] || "status-badge"
            }
          >
            {statusIconMap[status]}
            {status}
          </span>

        </div>

        <p className="job-position">
          {position || "Untitled Position"}
        </p>

        {location && (
          <div className="job-location">
            <MapPin size={16} />
            <span>{location}</span>
          </div>
        )}
      </header>

      {appliedDate && (
        <div className="job-meta">
          <span className="meta-item">
            <CalendarDays size={16} />
            <span>
              Applied: {formatDate(appliedDate)}
            </span>
          </span>
        </div>
      )}

      {jobLink && isValidUrl(jobLink) && (
        <a
          href={jobLink}
          target="_blank"
          rel="noopener noreferrer"
          className="job-link"
          aria-label={`Open job application link for ${company}`}
        >
          <ExternalLink size={16} />
          View Job Application
        </a>
      )}

      {notes && (
        <div className="job-notes">
          <span className="notes-label">Notes:</span>

          <p className="notes-text">
            {notes}
          </p>
        </div>
      )}

      <footer className="job-card-footer">

        <div className="timestamps">
          {createdAt && (
            <span className="timestamp-item">
              <Clock size={14} />

              <span>
                Created: {formatDateTime(createdAt)} IST
              </span>
            </span>
          )}

          {updatedAt && (
            <span className="timestamp-item">
              <Clock size={14} />

              <span>
                Updated: {formatDateTime(updatedAt)} IST
              </span>
            </span>
          )}
        </div>

        <div className="job-actions">
          <button
            type="button"
            onClick={() => onEdit(job)}
            className="btn btn-edit"
            aria-label={`Edit application at ${company}`}
          >
            <Pencil size={16} />
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(job)}
            className="btn btn-delete"
            aria-label={`Delete application at ${company}`}
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>

      </footer>
    </article>
  );
};

export default JobCard;
