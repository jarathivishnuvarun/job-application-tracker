
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import JobForm from "./components/jobForm";
import JobList from "./components/JobList";
import SearchFilter from "./components/SearchFilter";
import ConfirmDialog from "./components/ConfirmDialog";

import {
  getJobs,
  createJob,
  updateJob,
  deleteJob,
} from "./services/jobService";

import "./App.css";

const App = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [formError, setFormError] = useState("");
  const [actionError, setActionError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [jobToDelete, setJobToDelete] = useState(null);

  // Fetch existing jobs from MongoDB
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await getJobs();
        setJobs(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to fetch job applications"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Open Add Job form
  const handleOpenForm = () => {
    if (isSubmitting || isDeleting) return;

    setEditingJob(null);
    setFormError("");
    setActionError("");
    setSuccessMessage("");
    setShowForm(true);
  };

  // Close form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingJob(null);
    setFormError("");
  };

  // Open Edit Job form
  const handleEditJob = (job) => {
    if (isSubmitting || isDeleting) return;

    setEditingJob(job);
    setFormError("");
    setActionError("");
    setSuccessMessage("");
    setShowForm(true);
  };

  // Create or update a job application
  const handleSaveJob = async (jobData) => {
    if (isSubmitting || isDeleting) return;

    setIsSubmitting(true);
    setFormError("");
    setActionError("");
    setSuccessMessage("");

    try {
      if (editingJob) {
        // Update existing job
        const response = await updateJob(
          editingJob._id,
          jobData
        );

        setJobs((prevJobs) =>
          prevJobs.map((job) =>
            job._id === editingJob._id
              ? response.data
              : job
          )
        );

        setSuccessMessage(
          "Job application updated successfully!"
        );
      } else {
        // Create new job
        const response = await createJob(jobData);

        setJobs((prevJobs) => [
          response.data,
          ...prevJobs,
        ]);

        setSuccessMessage(
          "Job application added successfully!"
        );
      }

      handleCloseForm();
    } catch (err) {
      setFormError(
        err.response?.data?.message ||
        "Failed to save job application"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open delete confirmation dialog
const handleDeleteJob = (job) => {
  if (isSubmitting || isDeleting) return;

  setActionError("");
  setSuccessMessage("");
  setJobToDelete(job);
};

// Close delete confirmation dialog
const handleCancelDelete = () => {
  if (isDeleting) return;

  setJobToDelete(null);
};

// Confirm and delete selected job
const handleConfirmDelete = async () => {
  if (!jobToDelete || isDeleting || isSubmitting) return;

  setIsDeleting(true);
  setActionError("");
  setSuccessMessage("");

  try {
    await deleteJob(jobToDelete._id);

    setJobs((prevJobs) =>
      prevJobs.filter(
        (job) => job._id !== jobToDelete._id
      )
    );

    if (editingJob?._id === jobToDelete._id) {
      handleCloseForm();
    }

    setSuccessMessage(
      "Job application deleted successfully!"
    );

    setJobToDelete(null);
  } catch (err) {
    setActionError(
      err.response?.data?.message ||
      "Failed to delete job application"
    );

    setJobToDelete(null);
  } finally {
    setIsDeleting(false);
  }
};


    // Filter jobs based on search text and status
const filteredJobs = jobs.filter((job) => {
  const search = searchTerm.trim().toLowerCase();

  const matchesSearch = [
    job.company,
    job.position,
    job.location,
  ].some((value) =>
    (value || "").toLowerCase().includes(search)
  );

  const matchesStatus =
    statusFilter === "All" ||
    job.status === statusFilter;

  return matchesSearch && matchesStatus;
});

  return (
    <>
      <Navbar />

      <main className="main-container">

        {loading && (
          <p className="loading-message">
            Loading applications...
          </p>
        )}

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <Dashboard jobs={jobs} />

            <section className="applications-section">

              <div className="section-header">
                <h2>Job Applications</h2>

                {!showForm && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleOpenForm}
                    disabled={isDeleting}
                  >
                    <Plus size={18} />
                    Add Job
                  </button>
                )}
              </div>

              {successMessage && (
                <p
                  className="success-message"
                  role="status"
                >
                  {successMessage}
                </p>
              )}

              {actionError && (
                <p
                  className="error-message"
                  role="alert"
                >
                  {actionError}
                </p>
              )}

              {showForm && (
                <>
                  {formError && (
                    <p
                      className="error-message"
                      role="alert"
                    >
                      {formError}
                    </p>
                  )}

                  <JobForm
                    key={editingJob?._id || "new"}
                    initialJob={editingJob}
                    onSubmit={handleSaveJob}
                    onCancel={handleCloseForm}
                    isSubmitting={
                      isSubmitting || isDeleting
                    }
                  />
                </>
              )}


              <SearchFilter
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                statusFilter={statusFilter}
                onStatusChange={setStatusFilter}
            />

              <p className="results-count">
                Showing {filteredJobs.length} of {jobs.length} applications
          </p>

              <JobList
                jobs={filteredJobs}
                onEdit={handleEditJob}
                onDelete={handleDeleteJob}
            />

            </section>
          </>
        )}

      </main>

      <ConfirmDialog
        isOpen={Boolean(jobToDelete)}
        job={jobToDelete}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        isDeleting={isDeleting}
      />

    </>
  );
};

export default App;
