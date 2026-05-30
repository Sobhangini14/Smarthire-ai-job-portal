const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// REAL ATLAS CONNECTION
mongoose.connect("mongodb+srv://sobhangini1412_db_user:sreemaa1412@cluster0.4pphwbj.mongodb.net/smarthireDB?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("DB Error:", err));

app.get("/", (req, res) => {
    res.send("SmartHire Backend Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});