// frontend/src/services/jobService.js
import axios from "axios";

// Base URL with fallback to the local development server
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/jobs",
});

/**
 * Fetch all job applications (sorted newest first)
 */
export const getJobs = async () => {
  const { data } = await api.get("/");
  return data;               // { success, message, data: [...] }
};

/**
 * Fetch a single job by its MongoDB _id
 * @param {string} id - job _id
 */
export const getJobById = async (id) => {
  const { data } = await api.get(`/${id}`);
  return data;
};

/**
 * Create a new job application
 * @param {object} jobData - { company, position, location, status, appliedDate, jobLink, notes }
 */
export const createJob = async (jobData) => {
  const { data } = await api.post("/", jobData);
  return data;
};

/**
 * Update an existing job application
 * @param {string} id - job _id
 * @param {object} jobData - partial fields to update
 */
export const updateJob = async (id, jobData) => {
  const { data } = await api.put(`/${id}`, jobData);
  return data;
};

/**
 * Delete a job application
 * @param {string} id - job _id
 */
export const deleteJob = async (id) => {
  const { data } = await api.delete(`/${id}`);
  return data;
};