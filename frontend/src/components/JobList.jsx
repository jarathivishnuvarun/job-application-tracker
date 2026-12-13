import JobCard from "./jobCard.jsx";
import { BriefcaseBusiness } from "lucide-react";

export default function JobList({
  jobs = [],
  onEdit,
  onDelete,
}) {
  if (!jobs.length) {
    return (
      <div className="job-list">
        <div className="empty-state">
          <BriefcaseBusiness size={48} />
          <p>No job applications found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="job-list">
      <div className="job-grid">
        {jobs.map((job) => (
          <JobCard
            key={job._id}
            job={job}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}