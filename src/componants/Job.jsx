import { useContext } from "react";
import { JobsContext } from "../context/ContextApi.jsx";
import JobCard from "./JobCard.jsx";

export default function Jobs() {
  const { jobs, loading, error } = useContext(JobsContext);

  if (loading) return <h3 className="text-center">Loading...</h3>;
  if (error) return <h3 className="text-center text-danger">{error}</h3>;

  return (
    <div className="container mt-4">
      <div className="row">
        {jobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
