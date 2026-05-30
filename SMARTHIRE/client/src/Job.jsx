import { useEffect, useState } from "react";

function Job() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/jobs")
      .then(res => res.json())
      .then(data => setJobs(data));
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Available Jobs</h2>

      {jobs.map(job => (
        <div key={job.id} style={{ border: "1px solid black", margin: 10, padding: 10 }}>
          <h3>{job.title}</h3>
          <button>Apply Now</button>
        </div>
      ))}
    </div>
  );
}

export default Job;