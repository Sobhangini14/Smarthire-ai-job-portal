const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// SAMPLE JOB DATA
let jobs = [
  { id: 1, title: "Frontend Developer" },
  { id: 2, title: "Backend Developer" },
  { id: 3, title: "MERN Stack Developer" }
];

// GET JOBS
app.get("/jobs", (req, res) => {
  res.json(jobs);
});

// POST JOB (Recruiter)
app.post("/jobs", (req, res) => {
  const job = {
    id: jobs.length + 1,
    title: req.body.title
  };

  jobs.push(job);

  res.json({ message: "Job added successfully", job });
});

// SERVER START
app.listen(5000, () => {
  console.log("Server running on port 5000");
});