import { createContext, useEffect, useState } from "react";
import axios from "axios";

const JobsContext = createContext();

function JobsProvider({ children }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("https://remotive.com/api/remote-jobs")
      .then(res => {
        setJobs(res.data.jobs);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch jobs 😵");
        setLoading(false);
      });
  }, []);

  return (
    <JobsContext.Provider value={{ jobs, loading, error }}>
      {children}
    </JobsContext.Provider>
  );
}

export default JobsProvider;
export { JobsContext };
