const db = require("../config/db");


// =========================
// CREATE TASK
// =========================
const createTask = (req, res) => {

    const {
        title,
        description,
        priority,
        due_date
    } = req.body;


    if (!title || !priority || !due_date) {

        return res.status(400).json({
            message: "Title, Priority and Due Date are required"
        });

    }


    const priorities = [
        "Low",
        "Medium",
        "High"
    ];


    if (!priorities.includes(priority)) {

        return res.status(400).json({
            message: "Invalid Priority"
        });

    }


    const sql = `
    INSERT INTO tasks
    (title, description, priority, due_date)
    VALUES (?, ?, ?, ?)
    `;


    db.query(
        sql,
        [
            title,
            description,
            priority,
            due_date
        ],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: err.message
                });

            }


            res.json({

                message:"Task Created",
                id: result.insertId

            });


        }
    );

};





// =========================
// GET ALL TASKS
// =========================
const getTasks = (req,res)=>{


    const sql="SELECT * FROM tasks";


    db.query(sql,(err,result)=>{


        if(err){

            return res.status(500).json({
                message:err.message
            });

        }


        res.json(result);


    });


};






// =========================
// GET SINGLE TASK
// =========================
const getTaskById = (req,res)=>{


    const id=req.params.id;


    const sql=
    "SELECT * FROM tasks WHERE id=?";


    db.query(
        sql,
        [id],
        (err,result)=>{


            if(err){

                return res.status(500).json({
                    message:err.message
                });

            }



            if(result.length===0){

                return res.status(404).json({
                    message:"Task Not Found"
                });

            }



            res.json(result[0]);

        }
    );


};







// =========================
// UPDATE TASK
// =========================
const updateTask = (req,res)=>{


    const id=req.params.id;


    const {
        title,
        description,
        priority,
        status,
        due_date

    }=req.body;




    if(!title || !priority || !status || !due_date){


        return res.status(400).json({

            message:"All fields are required"

        });


    }



    const sql=`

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







// =========================
// DELETE TASK
// =========================
const deleteTask=(req,res)=>{


    const id=req.params.id;


    const sql=
    "DELETE FROM tasks WHERE id=?";



    db.query(

        sql,

        [id],

        (err,result)=>{


            if(err){

                return res.status(500).json({
                    message:err.message
                });

            }



            res.json({

                message:"Task Deleted"

            });


        }

    );


};







// =========================
// DASHBOARD
// =========================
const getDashboard=(req,res)=>{


    const sql=`

    SELECT

    COUNT(*) AS total,

    SUM(status='Pending') AS pending,

    SUM(status='In Progress') AS inProgress,

    SUM(status='Completed') AS completed


    FROM tasks

    `;



    db.query(sql,(err,result)=>{


        if(err){

            return res.status(500).json({
                message:err.message
            });

        }



        res.json({

            total:result[0].total || 0,

            pending:result[0].pending || 0,

            inProgress:result[0].inProgress || 0,

            completed:result[0].completed || 0


        });


    });



};






module.exports={

    createTask,

    getTasks,

    getTaskById,

    updateTask,

    deleteTask,

    getDashboard

};