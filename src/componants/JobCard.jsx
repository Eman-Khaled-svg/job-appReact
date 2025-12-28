import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  if (!job) return null;

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <div className="card-body">

          <img
            className="img-fluid mb-3 mx-auto d-block"
            style={{ maxHeight: "80px", objectFit: "contain" }}
            src={job.company_logo || "https://via.placeholder.com/150"}
            alt={job.company_name}
          />

          <h6 className="text-muted">{job.company_name}</h6>
          <h5>{job.title}</h5>

          <div
            className="text-muted"
            dangerouslySetInnerHTML={{
              __html: job.description
                ? job.description.slice(0, 200) + "..."
                : "No description available"
            }}
          />
          <Link to={`/jobs/${job.id}`} className="btn btn-primary mt-3">
  View Details
</Link>

        </div>
      </div>
    </div>
  );
}
