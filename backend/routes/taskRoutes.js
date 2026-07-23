const express = require("express");

const router = express.Router();


const {

    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    getDashboard

} = require("../controllers/taskController");



// =========================
// Dashboard
// =========================
router.get("/dashboard", getDashboard);



// =========================
// Get all tasks
// =========================
router.get("/", getTasks);



// =========================
// Get one task
// =========================
router.get("/:id", getTaskById);



// =========================
// Create task
// =========================
router.post("/", createTask);



// =========================
// Update task
// =========================
router.put("/:id", updateTask);



// =========================
// Delete task
// =========================
router.delete("/:id", deleteTask);



module.exports = router;