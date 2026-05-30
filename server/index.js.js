const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://sobhangini1412:sobha14@ac-tgrxws0-shard-00-00.4pphwbj.mongodb.net:27017,ac-tgrxws0-shard-00-01.4pphwbj.mongodb.net:27017,ac-tgrxws0-shard-00-02.4pphwbj.mongodb.net:27017/smarthireDB?ssl=true&replicaSet=atlas-14awnn-shard-0&authSource=admin&retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// test route
app.get("/", (req, res) => {
    res.send("SmartHire Backend Running 🚀");
});

// start server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});