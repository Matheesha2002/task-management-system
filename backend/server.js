const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");


const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Test API
app.get("/", (req, res) => {
    res.json({
        message: "Task Management API Running"
    });
});


// Auth Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/test", (req,res)=>{
    res.json({
        message:"Test route working"
    });
});


// Database Connection Test
db.connect((err) => {

    if (err) {
        console.log("Database connection failed", err);
    } else {
        console.log("MySQL Connected Successfully");
    }

});


// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});