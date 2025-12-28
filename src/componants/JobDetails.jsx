import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import { JobsContext } from "../context/ContextApi";

export default function JobDetails() {
  const { id } = useParams();
  const { jobs } = useContext(JobsContext);

  const job = jobs.find(j => j.id.toString() === id);

  if (!job) return <h3 className="text-center mt-5">Job not found 👀</h3>;

  return (
    <div className="container my-5">
      {/* Header */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <img
          src={job.company_logo}
          alt={job.company_name}
          style={{ width: "70px", height: "70px", objectFit: "contain" }}
        />
        <div>
          <h2 className="mb-1">{job.title}</h2>
          <p className="text-muted mb-0">
            {job.company_name} • {job.location}
          </p>
        </div>
      </div>

      <div className="row">
        {/* Left side */}
        <div className="col-md-8">
          <div className="mb-4">
            <h4>Job Description</h4>
            <div
      className="text-secondary"
      dangerouslySetInnerHTML={{ __html: job.description }}
    />
          </div>

          <div className="mb-4">
            <h4>Responsibilities</h4>
            <ul>
              {job.responsibilities?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right side */}
        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h5 className="mb-3">Job Overview</h5>
            <p><strong>Type:</strong> {job.job_type}</p>
            <p><strong>Salary:</strong> {job.salary}</p>
            <p><strong>Experience:</strong> {job.experience}</p>

            <a
              href={job.url}
              target="_blank"
              className="btn btn-primary w-100 mt-3"
            >
              Apply Now 🚀
            </a>

            <Link to="/" className="btn btn-outline-secondary w-100 mt-2">
              Back to Jobs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
