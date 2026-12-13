import {
  BriefcaseBusiness,
  Send,
  ClipboardList,
  CalendarDays,
  Trophy,
  XCircle,
} from "lucide-react";

const StatCard = ({ icon, title, count, type }) => {
  return (
    <div className={`stat-card ${type}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">{count}</div>
      <div className="stat-label">{title}</div>
    </div>
  );
};

const Dashboard = ({ jobs = [] }) => {
  const totalJobs = jobs.length;

  const appliedCount = jobs.filter(
    (job) => job.status === "Applied"
  ).length;

  const assignmentCount = jobs.filter(
    (job) => job.status === "Assignment"
  ).length;

  const interviewCount = jobs.filter(
    (job) => job.status === "Interview"
  ).length;

  const offerCount = jobs.filter(
    (job) => job.status === "Offer"
  ).length;

  const rejectedCount = jobs.filter(
    (job) => job.status === "Rejected"
  ).length;

  return (
    <section className="dashboard">
      <h2 className="dashboard-title">
        Application Overview
      </h2>

      <p className="dashboard-subtitle">
        Track your applications and manage your career journey.
      </p>

      <div className="stat-cards">
        <StatCard
          icon={<BriefcaseBusiness />}
          title="Total Jobs"
          count={totalJobs}
          type="total"
        />

        <StatCard
          icon={<Send />}
          title="Applied"
          count={appliedCount}
          type="applied"
        />

        <StatCard
          icon={<ClipboardList />}
          title="Assignments"
          count={assignmentCount}
          type="assignment"
        />

        <StatCard
          icon={<CalendarDays />}
          title="Interviews"
          count={interviewCount}
          type="interview"
        />

        <StatCard
          icon={<Trophy />}
          title="Offers"
          count={offerCount}
          type="offer"
        />

        <StatCard
          icon={<XCircle />}
          title="Rejected"
          count={rejectedCount}
          type="rejected"
        />
      </div>
    </section>
  );
};

export default Dashboard;