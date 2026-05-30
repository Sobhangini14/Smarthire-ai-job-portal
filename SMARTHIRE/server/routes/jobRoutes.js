const express = require("express");
const router = express.Router();
const Job = require("../models/Job");

// create job
router.post("/create", async (req, res) => {
    try {
        const job = new Job(req.body);
        await job.save();
        res.json(job);
    } catch (err) {
        res.status(500).json(err);
    }
});

// get all jobs
router.get("/", async (req, res) => {
    const jobs = await Job.find();
    res.json(jobs);
});

module.exports = router;