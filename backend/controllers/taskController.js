const db = require("../config/db");


// ======================
// GET ALL TASKS
// ======================



const getTasks = (req, res) => {

    const { status, priority, sort } = req.query;


    let sql = "SELECT * FROM tasks WHERE 1=1";


    let values = [];


    // Filter by Status

    if(status){

        sql += " AND status = ?";

        values.push(status);

    }



    // Filter by Priority

    if(priority){

        sql += " AND priority = ?";

        values.push(priority);

    }




    // Sorting

    if(sort === "newest"){

        sql += " ORDER BY created_at DESC";

    }


    else if(sort === "oldest"){

        sql += " ORDER BY created_at ASC";

    }


    else if(sort === "dueDate"){

        sql += " ORDER BY due_date ASC";

    }




    db.query(sql, values, (err, result)=>{


        if(err){

            return res.status(500).json({

                message: err.message

            });

        }


        res.json(result);


    });


};





// ======================
// GET SINGLE TASK
// ======================

const getTaskById = (req, res) => {


    const { id } = req.params;


    const sql = "SELECT * FROM tasks WHERE id=?";


    db.query(sql, [id], (err, result) => {


        if (err) {

            return res.status(500).json({
                message: err.message
            });

        }


        if(result.length === 0){

            return res.status(404).json({
                message:"Task not found"
            });

        }


        res.json(result[0]);


    });


};






// ======================
// CREATE TASK
// ======================

const createTask = (req, res) => {


    const {
        title,
        description,
        priority,
        due_date
    } = req.body;



    // Validation

    if(!title || !priority || !due_date){

        return res.status(400).json({

            message:"Title, Priority and Due Date are required"

        });

    }



    const validPriority = ["Low","Medium","High"];


    if(!validPriority.includes(priority)){


        return res.status(400).json({

            message:"Priority must be Low, Medium or High"

        });


    }




    const sql = `
    INSERT INTO tasks
    (title, description, priority, due_date)
    VALUES (?,?,?,?)
    `;



    db.query(

        sql,

        [
            title,
            description,
            priority,
            due_date
        ],


        (err,result)=>{


            if(err){

                return res.status(500).json({

                    message:err.message

                });

            }



            res.json({

                message:"Task Created",

                id:result.insertId

            });



        }



    );



};







// ======================
// UPDATE TASK
// ======================

const updateTask = (req,res)=>{


    const {id}=req.params;


    const {
        title,
        description,
        priority,
        status,
        due_date
    } = req.body;



    // Validation

    if(!title || !priority || !status || !due_date){


        return res.status(400).json({

            message:"All fields are required"

        });


    }



    const validPriority = ["Low","Medium","High"];


    const validStatus = [
        "Pending",
        "In Progress",
        "Completed"
    ];



    if(!validPriority.includes(priority)){


        return res.status(400).json({

            message:"Invalid Priority"

        });


    }



    if(!validStatus.includes(status)){


        return res.status(400).json({

            message:"Invalid Status"

        });


    }




    const sql = `

    UPDATE tasks SET

    title=?,
    description=?,
    priority=?,
    status=?,
    due_date=?

    WHERE id=?

    `;



    db.query(

        sql,

        [
            title,
            description,
            priority,
            status,
            due_date,
            id
        ],


        (err,result)=>{


            if(err){

                return res.status(500).json({

                    message:err.message

                });

            }



            res.json({

                message:"Task Updated"

            });



        }



    );


};







// ======================
// DELETE TASK
// ======================

const deleteTask=(req,res)=>{


    const {id}=req.params;


    const sql="DELETE FROM tasks WHERE id=?";



    db.query(sql,[id],(err,result)=>{


        if(err){

            return res.status(500).json({
                message:err.message
            });

        }


        res.json({

            message:"Task Deleted"

        });


    });



};









// ======================
// SEARCH TASK
// ======================

const searchTasks = (req,res)=>{


    const {title}=req.query;


    const sql =
    "SELECT * FROM tasks WHERE title LIKE ?";



    db.query(

        sql,

        [`%${title}%`],


        (err,result)=>{


            if(err){

                return res.status(500).json({
                    message:err.message
                });

            }


            res.json(result);


        }


    );


};








module.exports = {


    getTasks,

    getTaskById,

    createTask,

    updateTask,

    deleteTask,

    searchTasks


};