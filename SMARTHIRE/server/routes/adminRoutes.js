const express = require("express");
const router = express.Router();

// simple admin test
router.get("/", (req, res) => {
    res.send("Admin route working");
});

module.exports = router;