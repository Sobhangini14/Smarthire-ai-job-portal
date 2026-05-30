const express = require("express");
const app = express();

app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
    res.send("SmartHireBackendWorkingSuccessfully");
});

// DIRECT REGISTER ROUTE (NO ROUTER, NO CONFUSION)
app.post("/auth/register", (req, res) => {
    res.json({
        message: "REGISTER WORKING",
        data: req.body
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});