const express = require("express");

const router = express.Router();



const {

    getTasks,

    getTaskById,

    createTask,

    updateTask,

    deleteTask,

    searchTasks


} = require("../controllers/taskController");





// SEARCH TASK

router.get("/search", searchTasks);




// GET ALL TASKS

router.get("/", getTasks);




// GET SINGLE TASK

router.get("/:id", getTaskById);




// CREATE TASK

router.post("/", createTask);




// UPDATE TASK

router.put("/:id", updateTask);




// DELETE TASK

router.delete("/:id", deleteTask);





module.exports = router;