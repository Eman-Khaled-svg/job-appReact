import { Routes, Route } from "react-router-dom";
import Jobs from "./componants/Job.jsx";
import JobDetails from "./componants/JobDetails.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Jobs />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
    </Routes>
  );
}

export default App;
