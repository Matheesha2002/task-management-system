const db = require("../config/db");


const getDashboard = (req,res)=>{


    const sql = `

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



        res.json(result[0]);


    });



};


module.exports = {
    getDashboard
};