const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("SmartHire Backend Working Successfully");
});

let jobs = [
    { id: 1, title: "Frontend Developer" },
    { id: 2, title: "Backend Developer" }
];

app.get("/jobs", (req, res) => {
    res.json(jobs);
});

app.post("/jobs", (req, res) => {
    const job = {
        id: jobs.length + 1,
        title: req.body.title
    };
    jobs.push(job);
    res.json({ message: "Job added", job });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});