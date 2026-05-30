const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

// apply job
router.post("/apply", async (req, res) => {
    try {
        const app = new Application(req.body);
        await app.save();
        res.json({ message: "Applied successfully" });
    } catch (err) {
        res.status(500).json(err);
    }
});

// get applications
router.get("/", async (req, res) => {
    const apps = await Application.find();
    res.json(apps);
});

module.exports = router;