const express = require("express");

const router = express.Router();


const {

    getTasks,

    getTaskById,

    createTask,

    updateTask,

    deleteTask,

    getDashboard


}=require("../controllers/taskController");





// Get all tasks
router.get("/",getTasks);



// Get one task
router.get("/:id",getTaskById);



// Create task
router.post("/",createTask);



// Update task
router.put("/:id",updateTask);



// Delete task
router.delete("/:id",deleteTask);



// Dashboard
router.get("/dashboard",getDashboard);



module.exports=router;