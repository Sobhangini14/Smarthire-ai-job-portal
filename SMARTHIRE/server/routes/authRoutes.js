const express = require("express");
const router = express.Router();

router.post("/register", (req, res) => {
    res.json({ message: "REGISTER WORKING" });
});

router.post("/login", (req, res) => {
    res.json({ message: "LOGIN WORKING" });
});

module.exports = router;